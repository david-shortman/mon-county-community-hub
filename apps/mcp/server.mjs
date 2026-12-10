#!/usr/bin/env node
// Everything Morgantown MCP server (#75, ADR 0003). Read-only.
//
// It answers only from the project's public data files (/api/v1/ on the
// site) and returns every record with its sources and checked dates, so the
// AI tool using it can cite them. It has no writes, no secrets, no user data,
// and no outside dependencies. It talks MCP over stdio: one JSON-RPC message
// per line on stdin and stdout.
//
// Data location: EM_API_BASE, or --base <url-or-folder>. Defaults to the live
// site. A folder (like site/dist/api/v1) reads a local build.
import fs from 'node:fs/promises';
import path from 'node:path';
import readline from 'node:readline';
import { fileURLToPath } from 'node:url';

const argBase = process.argv.indexOf('--base');
const BASE = (argBase > 0 ? process.argv[argBase + 1] : process.env.EM_API_BASE) || 'https://everythingmorgantown.org/api/v1/';
const SERVER = { name: 'everything-morgantown', version: '1.0.0' };
const PROTOCOLS = ['2025-06-18', '2025-03-26', '2024-11-05'];
const STALE_DAYS = 183;
const SITE = 'https://everythingmorgantown.org';
// Our private fix form (site/src/lib/group-requests.mjs FIX_FORM, #522).
const REPORT_FORM = 'https://tally.so/r/rD5adv';
// MCP Apps (#1371): one interactive view, for upcoming_dates. A chat app that
// supports MCP Apps shows it in a sandbox; others get the plain text answer.
const UI_EXT = 'io.modelcontextprotocol/ui';
const UI_MIME = 'text/html;profile=mcp-app';
const DATES_VIEW = 'ui://everything-morgantown/upcoming-dates.html';
const VIEWS = {
  [DATES_VIEW]: {
    name: 'Upcoming dates',
    description: 'A list of upcoming dates with topic filters, Add to calendar and source buttons.',
    file: path.join(path.dirname(fileURLToPath(import.meta.url)), 'views', 'upcoming-dates.html'),
  },
};
let clientShowsViews = false;
const NOTE = 'Data from public sources, gathered by Everything Morgantown (CC BY 4.0). Details change: check the source before acting, and send people to the group itself. This tool describes programs; it never decides who qualifies.';

// ---------- data ----------
const cache = new Map();
async function getJson(file) {
  if (cache.has(file)) return cache.get(file);
  const p = (async () => {
    if (/^https?:\/\//.test(BASE)) {
      const res = await fetch(new URL(file, BASE.endsWith('/') ? BASE : `${BASE}/`), { signal: AbortSignal.timeout(20_000) });
      if (res.status === 404) return null;
      if (!res.ok) throw new Error(`could not load ${file}: HTTP ${res.status}`);
      return res.json();
    }
    try {
      return JSON.parse(await fs.readFile(path.join(BASE, file), 'utf8'));
    } catch (err) {
      if (err.code === 'ENOENT') return null;
      throw err;
    }
  })();
  cache.set(file, p);
  p.catch(() => cache.delete(file));
  return p;
}

const todayYmd = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York' }).format(new Date());
const days = (a, b) => Math.round((Date.parse(`${b}T12:00:00Z`) - Date.parse(`${a}T12:00:00Z`)) / 86400000);

// Freshness, the same rule the site uses: a record is as old as its oldest source.
function freshness(sources = []) {
  const dates = sources.map((s) => s.checked).filter(Boolean).sort();
  const oldest = dates[0];
  const stale = oldest ? days(oldest, todayYmd()) > STALE_DAYS : true;
  return {
    sources,
    oldest_checked: oldest ?? null,
    newest_checked: dates.at(-1) ?? null,
    stale,
    ...(stale ? { stale_note: 'Stale: a source was last checked over 6 months ago. Treat these details as possibly out of date and check the source.' } : {}),
  };
}

// A date that starts soon must have been read recently (#1371): the same
// rule as upcoming_event in content/recheck-windows.yaml (#1093), which the
// smoke test checks these numbers against. Starting in the next 14 days with
// a source last read over 30 days ago means "check the source first".
const UPCOMING = { within_days: 14, checked_within_days: 30 };
function dateFreshness(e, today) {
  const f = freshness(e.sources);
  const method = e.sources?.[0]?.method;
  const age = f.oldest_checked ? days(f.oldest_checked, today) : null;
  const soon = e.starts >= today && days(today, e.starts) <= UPCOMING.within_days;
  const checkFirst = soon && (age === null || age > UPCOMING.checked_within_days);
  return {
    ...f,
    // How the date was read: from the publisher's own feed, by a program
    // watching the page, or by a person or agent (ADR 0002).
    read_how: method === 'feed' || method === 'watched-page' ? method : 'hand',
    ...(e.feed?.name ? { read_from: e.feed.name } : {}),
    days_since_checked: age,
    ...(checkFirst ? { check_first: true, check_first_note: `This date is soon, and its source was last read ${age ?? 'an unknown number of'} days ago. Check the source before you go.` } : {}),
  };
}

const words = (s) => String(s ?? '').toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length > 1);
function score(text, query) {
  const hay = String(text).toLowerCase();
  return words(query).reduce((n, w) => n + (hay.includes(w) ? 1 : 0), 0);
}

// ---------- tools ----------
const TOOLS = [
  {
    name: 'search_services',
    description: 'Search programs and services in Morgantown and Monongalia County, WV (food, bills, health care, housing, recycling and more). Returns matching listings with phone, link, who it is for, and the sources and checked dates to cite. Data comes from public sources and should be checked before acting. It describes programs and never decides who qualifies.',
    inputSchema: {
      type: 'object',
      properties: {
        query: { type: 'string', description: 'Plain words, like "help paying electric bill" or "free dental"' },
        topic: { type: 'string', description: 'Optional topic tag, like money, food, health, housing, recycling' },
        limit: { type: 'integer', minimum: 1, maximum: 25, description: 'Most results to return (default 8)' },
      },
    },
    async run({ query = '', topic, limit = 8 }) {
      const [resources, orgs] = await Promise.all([getJson('resources.json'), getJson('orgs.json')]);
      const orgBySlug = new Map((orgs ?? []).map((o) => [o.slug, o]));
      let hits = (resources ?? []).filter((r) => !topic || (r.topics ?? []).includes(topic));
      if (query.trim()) {
        hits = hits
          .map((r) => ({ r, n: score([r.title, r.who_it_is_for, r.what_to_do, ...(r.options ?? []), ...(r.notes ?? []), (r.topics ?? []).join(' '), orgBySlug.get(r.org)?.name].join(' '), query) }))
          .filter((x) => x.n > 0)
          .sort((a, b) => b.n - a.n || a.r.title.localeCompare(b.r.title))
          .map((x) => x.r);
      }
      const results = hits.slice(0, Math.min(Math.max(Number(limit) || 8, 1), 25)).map((r) => ({
        title: r.title,
        id: r.slug,
        organization: orgBySlug.get(r.org)?.name ?? r.org,
        organization_id: r.org,
        who_it_is_for: r.who_it_is_for,
        what_to_do: r.what_to_do,
        steps: r.steps,
        options: r.options,
        notes: r.notes,
        hours: r.hours,
        cost: r.cost,
        contact: r.contact,
        topics: r.topics,
        record: `${SITE}/api/v1/resources/${r.slug}.json`,
        ...freshness(r.sources),
      }));
      return { note: NOTE, count: results.length, results, ...(results.length ? {} : { hint: 'No listing matched. Suggest calling 211 (or texting your ZIP code to 898-211), which covers all of West Virginia.' }) };
    },
  },
  {
    name: 'get_organization',
    description: 'Get one organization in Morgantown or Monongalia County, WV, by its id (slug) or name, with its programs listed on Everything Morgantown. Every result includes sources and checked dates. Data comes from public sources and should be checked before acting.',
    inputSchema: {
      type: 'object',
      properties: { id_or_name: { type: 'string', description: 'An id like "west-virginia-211", or part of a name like "Health Right"' } },
      required: ['id_or_name'],
    },
    async run({ id_or_name }) {
      const [orgs, resources] = await Promise.all([getJson('orgs.json'), getJson('resources.json')]);
      const q = String(id_or_name ?? '').trim().toLowerCase();
      const o = (orgs ?? []).find((x) => x.slug === q)
        ?? (orgs ?? []).find((x) => x.name.toLowerCase() === q)
        ?? (orgs ?? []).map((x) => ({ x, n: score(x.name, q) })).filter((y) => y.n > 0).sort((a, b) => b.n - a.n)[0]?.x;
      if (!o) return { note: NOTE, found: false, message: `No organization matched "${id_or_name}". Try search_services with plain words.` };
      const programs = (resources ?? []).filter((r) => r.org === o.slug).map((r) => ({ title: r.title, id: r.slug, what_to_do: r.what_to_do, contact: r.contact, ...freshness(r.sources) }));
      return { note: NOTE, found: true, organization: { ...o, record: `${SITE}/api/v1/orgs/${o.slug}.json`, ...freshness(o.sources) }, programs };
    },
  },
  {
    name: 'upcoming_dates',
    view: DATES_VIEW,
    // Plain text for chat apps that do not show views.
    text: (r) => [`${r.count} upcoming ${r.count === 1 ? 'date' : 'dates'}, soonest first. ${r.note}`, ...r.results.map((e) => `- ${e.starts}${e.ends && e.ends !== e.starts ? ` to ${e.ends}` : ''}${e.start_time ? ` ${e.start_time}` : ''}: ${e.title}${e.org_name ? ` (${e.org_name})` : ''}. Add to calendar: ${e.add_to_calendar}. Source: ${e.sources?.[0]?.url ?? 'none'}, ${e.read_how === 'feed' ? `pulled from ${e.read_from ?? 'its feed'} on` : 'checked'} ${e.oldest_checked ?? 'unknown'}.${e.check_first ? ` ${e.check_first_note}` : ''}${e.stale ? ` ${e.stale_note}` : ''}`)].join('\n'),
    description: 'List upcoming deadlines and community dates in Morgantown and Monongalia County, WV (application windows, tax dates, public meetings, mobile pantries, collection days), soonest first, with sources. Each date says how it was read (read_how: feed or hand) and when. A date marked check_first starts within 14 days and its source was last read over 30 days ago: tell the person to check the source before going. Dates can change; check the source before acting.',
    inputSchema: {
      type: 'object',
      properties: {
        topic: { type: 'string', description: 'Optional topic tag, like money, food, government, recycling, voting' },
        days: { type: 'integer', minimum: 1, maximum: 365, description: 'How many days ahead to look (default 60)' },
        limit: { type: 'integer', minimum: 1, maximum: 50, description: 'Most results to return (default 15)' },
      },
    },
    async run({ topic, days: ahead = 60, limit = 15 }) {
      const all = (await getJson('calendar.json')) ?? [];
      const today = todayYmd();
      const until = new Date(`${today}T12:00:00Z`);
      until.setUTCDate(until.getUTCDate() + Math.min(Math.max(Number(ahead) || 60, 1), 365));
      const untilYmd = until.toISOString().slice(0, 10);
      const hits = all
        .filter((e) => e.ends >= today && e.starts <= untilYmd && (!topic || (e.topics ?? []).includes(topic)))
        .sort((a, b) => a.starts.localeCompare(b.starts) || a.title.localeCompare(b.title))
        .slice(0, Math.min(Math.max(Number(limit) || 15, 1), 50))
        .map((e) => ({
          title: e.title, id: e.slug, starts: e.starts, ends: e.ends, start_time: e.start_time, end_time: e.end_time,
          org_name: e.org_name, who_it_is_for: e.who_it_is_for, what_to_do: e.what_to_do, url: e.url, place: e.place, phone: e.phone,
          topics: e.topics, from_feed: e.feed ? e.feed.name : undefined,
          add_to_calendar: `${SITE}/calendar/${e.slug}.ics`, page: `${SITE}/calendar/#${e.slug}`,
          ...dateFreshness(e, today),
        }));
      return { note: `${NOTE} Times are Eastern. Today in Morgantown is ${today}.`, count: hits.length, results: hits };
    },
  },
  {
    name: 'list_needs',
    description: 'List the needs register: ranked, sourced problems people in Mon County face, with public, aggregate evidence. Describes problems; takes no policy side.',
    inputSchema: { type: 'object', properties: {} },
    async run() {
      const needs = await getJson('needs.json');
      if (!needs?.length) return { note: NOTE, count: 0, results: [], message: 'No needs have been published yet. The register is being researched.' };
      return { note: NOTE, count: needs.length, results: [...needs].sort((a, b) => a.rank - b.rank).map((n) => ({ ...n, ...freshness(n.evidence) })) };
    },
  },
  {
    name: 'meeting_records',
    description: 'Look up what is on public meeting agendas and what meetings decided in Morgantown and Monongalia County, WV: City Council and city boards, the County Commission, the MPO and towns. Agenda guides keep each item title word for word with one neutral line on what kind of item it is. Decisions are every motion the official minutes record, with the result and vote as written. Draft minutes can change (see minutes_status). Neither says whether anything is good or bad. Every record has its sources, checked dates and a saved copy link when we have one: cite them and send people to the official record.',
    inputSchema: {
      type: 'object',
      properties: {
        body: { type: 'string', description: 'Optional. A body id like "city-council" or "county-commission", or part of a name like "Planning"' },
        query: { type: 'string', description: 'Optional plain words to find in item titles, lines and motions, like "sidewalk" or "budget revision". Only matching items are returned' },
        topic: { type: 'string', enum: ['budget-and-taxes', 'roads-and-transit', 'housing-and-land', 'zoning-and-planning', 'utilities', 'parks', 'public-safety', 'health', 'appointments', 'staff', 'contracts'], description: 'Optional. Only items and actions tagged with this neutral topic (tagged from the record\'s own words)' },
        matter: { type: 'string', description: 'Optional. A matter slug from https://everythingmorgantown.org/api/v1/meeting_matters.json, to see only the items and actions on that one ordinance, request or project' },
        what: { type: 'string', enum: ['agendas', 'decisions', 'both'], description: 'Agenda guides, decisions from minutes, or both (default both)' },
        from: { type: 'string', description: 'Optional earliest meeting date, YYYY-MM-DD' },
        to: { type: 'string', description: 'Optional latest meeting date, YYYY-MM-DD' },
        limit: { type: 'integer', minimum: 1, maximum: 30, description: 'Most meetings to return (default 10), newest first' },
      },
    },
    async run({ body, query = '', topic, matter, what = 'both', from, to, limit = 10 }) {
      const [guides, decided] = await Promise.all([
        what === 'decisions' ? [] : getJson('agenda_guides.json'),
        what === 'agendas' ? [] : getJson('meeting_decisions.json'),
      ]);
      const b = String(body ?? '').trim().toLowerCase();
      const bodyOk = (r) => !b || r.body === b || String(r.body_name).toLowerCase().includes(b);
      const dateOk = (r) => (!from || r.date >= from) && (!to || r.date <= to);
      const q = String(query).trim();
      const filtered = Boolean(q || topic || matter);
      const pick = (list, text) => (filtered ? list.filter((x) => (!q || score(text(x), q) === words(q).length) && (!topic || (x.topics ?? []).includes(topic)) && (!matter || (x.matters ?? []).includes(matter))) : list);
      const out = [
        ...(guides ?? []).filter((r) => bodyOk(r) && dateOk(r)).map((r) => ({ type: 'agenda', r, hits: pick(r.items ?? [], (it) => [it.title, it.line, ...(it.parts ?? [])].join(' ')) })),
        ...(decided ?? []).filter((r) => bodyOk(r) && dateOk(r)).map((r) => ({ type: 'decisions', r, hits: pick(r.actions ?? [], (a) => [a.item, a.motion, a.result].join(' ')) })),
      ].filter((x) => !filtered || x.hits.length)
        .sort((x, y) => y.r.date.localeCompare(x.r.date) || x.r.body.localeCompare(y.r.body))
        .slice(0, Math.min(Math.max(Number(limit) || 10, 1), 30))
        .map(({ type, r, hits }) => ({
          type, id: r.slug, body: r.body, body_name: r.body_name, meeting: r.meeting, date: r.date,
          ...(type === 'agenda'
            ? { time: r.time, place: r.place, agenda_url: r.agenda_url, agenda_saved_copy: r.agenda_saved_copy, items: hits, ...(filtered ? { items_total: r.items.length } : {}) }
            : { minutes_url: r.minutes_url, minutes_status: r.minutes_status, minutes_status_note: r.minutes_status_note, actions: hits, ...(filtered ? { actions_total: r.actions.length } : {}) }),
          note: r.note, read: r.read, page: r.page_url,
          record: `${SITE}/api/v1/${type === 'agenda' ? 'agenda_guides' : 'meeting_decisions'}/${r.slug}.json`,
          ...freshness(r.sources),
        }));
      return {
        note: `${NOTE} Meeting records are copied from official agendas and minutes. Describe them as they are written; do not say whether an item or vote was good or bad. "[name]" marks a private person's name we left out.`,
        count: out.length,
        results: out,
        ...(matter ? { matter_page: `${SITE}/meetings/matters/${encodeURIComponent(matter)}/` } : {}),
        ...(out.length ? {} : { hint: 'Nothing matched. We cover the meetings listed at https://everythingmorgantown.org/meetings/agendas/. The official record is on each body\'s own page.' }),
      };
    },
  },
  {
    name: 'how_to_report_a_problem',
    description: 'How to tell Everything Morgantown that a listing is wrong, out of date or missing, and where fixes are published. Optionally for one listing id.',
    inputSchema: { type: 'object', properties: { id: { type: 'string', description: 'Optional listing id (slug) the problem is about' } } },
    async run({ id }) {
      return {
        note: NOTE,
        report_form: id ? `${REPORT_FORM}?${new URLSearchParams({ listing: id })}` : REPORT_FORM,
        how: `Open the form, name the page or listing${id ? ` (${id})` : ''}, say what is wrong and link a public page that shows the right information. It needs no account, and what is sent is not posted. Do not include anyone's private details.`,
        corrections_page: `${SITE}/corrections/`,
        groups_page: `${SITE}/partners/`,
        urgent: 'For help right now, call or text 211. In a mental health crisis, call or text 988. In an emergency, call 911.',
      };
    },
  },
];

// ---------- MCP over stdio ----------
const send = (msg) => process.stdout.write(`${JSON.stringify(msg)}\n`);
const reply = (id, result) => send({ jsonrpc: '2.0', id, result });
const fail = (id, code, message) => send({ jsonrpc: '2.0', id, error: { code, message } });

async function handle(msg) {
  const { id, method, params = {} } = msg;
  const isRequest = id !== undefined && id !== null;
  switch (method) {
    case 'initialize': {
      const asked = params.protocolVersion;
      clientShowsViews = Boolean(params.capabilities?.extensions?.[UI_EXT]?.mimeTypes?.includes(UI_MIME));
      return reply(id, {
        protocolVersion: PROTOCOLS.includes(asked) ? asked : PROTOCOLS[0],
        capabilities: { tools: { listChanged: false }, resources: { listChanged: false } },
        serverInfo: SERVER,
        instructions: `${NOTE} Cite each record's sources and checked date. If a result says it is stale, say so. Point people to the group and to 211 for anything not listed.`,
      });
    }
    case 'ping':
      return reply(id, {});
    case 'tools/list':
      return reply(id, { tools: TOOLS.map(({ name, description, inputSchema, view }) => ({
        name, description, inputSchema, annotations: { readOnlyHint: true, openWorldHint: true },
        // Only offer the view to chat apps that say they can show one.
        ...(view && clientShowsViews ? { _meta: { ui: { resourceUri: view } } } : {}),
      })) });
    case 'resources/list':
      return reply(id, { resources: Object.entries(VIEWS).map(([uri, v]) => ({ uri, name: v.name, description: v.description, mimeType: UI_MIME })) });
    case 'resources/read': {
      const v = VIEWS[params.uri];
      if (!v) return fail(id, -32602, `Unknown resource: ${params.uri}`);
      // No csp domains: the view loads nothing from outside and opens links through the chat app.
      return reply(id, { contents: [{ uri: params.uri, mimeType: UI_MIME, text: await fs.readFile(v.file, 'utf8'), _meta: { ui: { prefersBorder: true } } }] });
    }
    case 'tools/call': {
      const tool = TOOLS.find((t) => t.name === params.name);
      if (!tool) return fail(id, -32602, `Unknown tool: ${params.name}`);
      try {
        const result = await tool.run(params.arguments ?? {});
        const text = tool.text ? tool.text(result) : JSON.stringify(result, null, 2);
        return reply(id, { content: [{ type: 'text', text }], structuredContent: result, isError: false });
      } catch (err) {
        return reply(id, { content: [{ type: 'text', text: `Could not load the data: ${err.message}` }], isError: true });
      }
    }
    default:
      if (method?.startsWith('notifications/')) return undefined; // nothing to answer
      if (isRequest) return fail(id, -32601, `Method not found: ${method}`);
  }
}

const rl = readline.createInterface({ input: process.stdin });
rl.on('line', (line) => {
  if (!line.trim()) return;
  let msg;
  try { msg = JSON.parse(line); } catch { return fail(null, -32700, 'Parse error'); }
  handle(msg).catch((err) => fail(msg.id ?? null, -32603, err.message));
});
