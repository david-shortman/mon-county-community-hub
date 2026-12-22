// The public data API, v1 (#72, ADR 0003). The build writes static JSON next
// to the site under /api/v1/, from the same files the pages use, so the API
// can never disagree with the site.
//
// TYPES below is the v1 shape: every record type and every field it may
// carry. Records are trimmed to these fields, the OpenAPI file is made from
// them, and scripts/check-api.mjs compares them with the saved copy in
// api-contract-v1.json. Within v1 we only ADD fields. Removing or renaming
// one is a breaking change and needs /api/v2/ (see docs/architecture/adr/0003).
import fs from 'node:fs';
import path from 'node:path';
import { CONTENT_DIR, loadCalendarWithFeeds, loadDir, todayYmd, ymd } from './content.mjs';
import { loadMeetings } from './meetings/index.mjs';
import { loadAgendas, loadDecided, loadMatters, stepsForMatter, BODIES, KINDS, TOPICS, MINUTES_STATUS } from './agendas.mjs';
import { savedCopy } from './saved-copies.mjs';

export const API_VERSION = 'v1';
export const SITE_URL = 'https://everythingmorgantown.org';
export const API_BASE = `${SITE_URL}/api/v1/`;
export const REPO_URL = 'https://github.com/david-shortman/mon-county-community-hub';

const str = (description, extra = {}) => ({ type: 'string', description, ...extra });
const date = (description) => ({ type: 'string', format: 'date', description });
const list = (description) => ({ type: 'array', items: { type: 'string' }, description });

// Where a fact came from (ADR 0002). Every record has at least one.
const SOURCES = {
  type: 'array',
  description: 'Public pages that back up this record. Check them before you act.',
  items: {
    type: 'object',
    required: ['url', 'checked'],
    properties: {
      url: str('A public page a person can open to check the facts', { format: 'uri' }),
      checked: date('Date (YYYY-MM-DD, Morgantown time) the facts were last checked against this page'),
      name: str('Who published the page, when it is not clear from the address'),
      method: str('How the facts were read: hand (a person or agent read the page), feed (from the publisher\'s own feed) or watched-page (read from the page by a program)', { enum: ['hand', 'feed', 'watched-page'] }),
      fetched: str('When a program read the feed (UTC); only for feed records', { format: 'date-time' }),
      feed: str('Which feed, by id; only for feed records'),
      quote: str('A few words copied from the page at the last re-read, showing it was read again'),
      saved_copy: str('A copy of this page or file kept by the Internet Archive, checked to match the file we read (#1906, #2079). For an address that is replaced with each new version, the list of saved versions', { format: 'uri' }),
    },
  },
};
// Records written by hand carry no method; the API says so (ADR 0002, #70).
const DEFAULT_METHOD = { meetings: 'watched-page' };
const withMethod = (type, r) => (Array.isArray(r.sources) ? { ...r, sources: r.sources.map((x) => ({ method: DEFAULT_METHOD[type] ?? 'hand', ...x, ...(savedCopy(x.url) ? { saved_copy: savedCopy(x.url).saved_copy } : {}) })) } : r);

// The needs register's shape comes straight from its JSON Schema (#74).
const NEED = JSON.parse(fs.readFileSync(path.join(CONTENT_DIR, 'schemas/need.schema.json'), 'utf8'));
// Gathering places use their own JSON Schema too (#455, #399).
const PLACE = JSON.parse(fs.readFileSync(path.join(CONTENT_DIR, 'schemas/place.schema.json'), 'utf8'));

export const TYPES = {
  orgs: {
    description: 'Organizations: nonprofits, government offices, schools, community groups and others.',
    id: 'slug',
    required: ['name', 'slug', 'kind', 'summary', 'topics', 'area', 'sources'],
    properties: {
      name: str('Name of the organization'),
      slug: str('Stable id, used in the record URL'),
      kind: str('What kind of group it is', { enum: ['nonprofit', 'government', 'community-group', 'business', 'school', 'faith'] }),
      website: str('Its own website', { format: 'uri' }),
      phone: str('Public main phone number, as the source gives it'),
      summary: str('One or two plain sentences on what it does'),
      topics: list('Topic tags (see content/doors.yaml)'),
      area: str('Where it works', { enum: ['morgantown', 'monongalia-county', 'statewide', 'national'] }),
      sources: SOURCES,
    },
  },
  resources: {
    description: 'Things a person can use or do: programs, services, offices and lines.',
    id: 'slug',
    required: ['title', 'slug', 'org', 'topics', 'who_it_is_for', 'what_to_do', 'contact', 'sources'],
    properties: {
      title: str('Short name of the program or service'),
      slug: str('Stable id, used in the record URL'),
      org: str('Slug of the organization that runs it (see orgs)'),
      topics: list('Topic tags (see content/doors.yaml)'),
      who_it_is_for: str('Who it is for, in the source\'s terms. It does not decide who qualifies.'),
      hours: str('Hours in words, as the source gives them'),
      what_to_do: str('How to use it'),
      steps: list('Optional. What to do, in order, as short sentences'),
      options: list('Optional. Choices where order does not matter, like the kinds of ID that count'),
      notes: list('Optional. Exceptions and special cases, as short paragraphs'),
      contact: {
        type: 'object',
        description: 'Public contact details for the program. Never a private person.',
        properties: {
          phone: str('Public phone number'),
          text: str('Public text line'),
          url: str('Web page to act on', { format: 'uri' }),
          url_label: str('Short label for the web link, like "Apply online"'),
          place: str('Street address the source publishes'),
          email: str('Public email address'),
        },
      },
      cost: str('What it costs, as the source says'),
      sources: SOURCES,
    },
  },
  calendar: {
    description: 'Deadlines and dates that have not ended yet: hand-checked entries plus entries pulled from public calendar feeds each day.',
    id: 'slug',
    required: ['title', 'slug', 'starts', 'ends', 'org_name', 'who_it_is_for', 'what_to_do', 'url', 'sources'],
    properties: {
      title: str('What is happening'),
      slug: str('Stable id, used in the record URL'),
      starts: date('First day (YYYY-MM-DD)'),
      ends: date('Last day (YYYY-MM-DD); same as starts for a single day'),
      start_time: str('Start time, 24-hour HH:MM Eastern, only when the source states it'),
      end_time: str('End time, 24-hour HH:MM Eastern'),
      org_name: str('Who runs it, or whose calendar listed it'),
      who_it_is_for: str('Who it is for'),
      what_to_do: str('What to do'),
      url: str('Where a person should go to act', { format: 'uri' }),
      topics: list('Topic tags (see content/doors.yaml)'),
      place: str('Street address the source publishes'),
      phone: str('Public office or program phone number'),
      phone_label: str('Who answers the phone'),
      sources: SOURCES,
      feed: {
        type: 'object',
        description: 'Only on entries pulled from a live calendar feed: which feed and when it was read.',
        properties: {
          id: str('Feed id'),
          name: str('Feed name'),
          url: str('Feed address', { format: 'uri' }),
          page_url: str('The human page for the same calendar', { format: 'uri' }),
          fetched: str('When the feed was read (UTC)', { format: 'date-time' }),
        },
      },
    },
  },
  needs: {
    description: 'The needs register: ranked problems people in Mon County face, each with public, aggregate evidence and its sources. Describes problems; takes no policy side.',
    id: 'slug',
    required: NEED.required,
    properties: NEED.properties,
  },
  meetings: {
    description: 'Public meetings of City of Morgantown boards (and the bodies on its AgendaCenter) and the Monongalia County Commission, from the last 120 days and ahead: meeting date, agenda link, and minutes link once posted. Read from the official pages each day.',
    id: 'slug',
    required: ['slug', 'body', 'date', 'title', 'agenda_url', 'publisher', 'sources', 'first_seen', 'last_changed'],
    properties: {
      slug: str('Stable id, used in the record URL'),
      body: str('The board, commission or council, as the publisher names it'),
      date: date('Meeting date (YYYY-MM-DD), as the publisher lists it'),
      title: str('Agenda title, as posted'),
      agenda_url: str('The posted agenda (usually a PDF)', { format: 'uri' }),
      minutes_url: str('The posted minutes; left out until they are posted', { format: 'uri' }),
      publisher: str('Who posts the agenda'),
      sources: SOURCES,
      first_seen: date('Date we first saw this agenda'),
      last_changed: date('Date we last saw the agenda or minutes change'),
      agenda_first_seen: date('Date we first saw the posted agenda at this link'),
      minutes_first_seen: date('Date we first saw the posted minutes at this link; left out until they are posted'),
    },
  },
  agenda_guides: {
    description: 'Plain-language agenda guides for public meetings of City of Morgantown boards, the County Commission, regional boards and towns (#529, #2084). Each item keeps the agenda title word for word, with its kind and one neutral line on what kind of item it is, never whether it is good or bad. Private people\'s names are written as [name]. Kept after the meeting, so past guides stay here too.',
    id: 'slug',
    required: ['slug', 'body', 'body_name', 'meeting', 'date', 'agenda_url', 'items', 'read', 'sources', 'page_url'],
    properties: {
      slug: str('Stable id, <body>-<date>, used in the record URL'),
      body: str('Body id (see body_name)'),
      body_name: str('The board, commission or council'),
      meeting: str('The meeting, as the agenda names it'),
      date: date('Meeting date (YYYY-MM-DD)'),
      time: str('Start time, 24-hour HH:MM Eastern, as the agenda gives it'),
      place: str('Where, as the agenda gives it'),
      watch: str('How to watch, as the agenda or body says, or that no stream is named'),
      agenda_url: str('The official agenda', { format: 'uri' }),
      agenda_saved_copy: str('A copy of the agenda kept by the Internet Archive, checked to match the file we read', { format: 'uri' }),
      packet_url: str('The full packet, when posted', { format: 'uri' }),
      read: date('Date we read the agenda'),
      items: {
        type: 'array',
        description: 'Every agenda item, in agenda order',
        items: {
          type: 'object',
          required: ['number', 'title', 'kind', 'kind_label', 'line'],
          properties: {
            number: str('Item number, as on the agenda'),
            title: str('The agenda\'s own words, exactly'),
            kind: str('What kind of item it is', { enum: Object.keys(KINDS) }),
            kind_label: str('The kind in words'),
            line: str('One to three plain sentences on what kind of item it is, from facts in the agenda or packet only'),
            parts: list('Short routine sub-items, as the agenda lists them'),
            topics: { type: 'array', description: 'Neutral topics from a fixed list, tagged only from the item\'s own words (#2084). Procedural items and items the agenda gives no detail on have none.', items: { type: 'string', enum: Object.keys(TOPICS) } },
            matters: list('Matters this item belongs to, followed across meetings (#2084): slugs of /meetings/matters/<slug>/ pages'),
          },
        },
      },
      note: str('Anything else a reader should know, from the agenda'),
      page_url: str('Where the guide shows on the site', { format: 'uri' }),
      sources: SOURCES,
    },
  },
  meeting_decisions: {
    description: 'What public meetings decided, from their official minutes (#529, #2084): every motion the minutes record, in order, with the result and vote count as written. No debate, reasons, speakers or public comment. Who moved and seconded is left out, and private people\'s names are written as [name]. Check minutes_status: draft minutes can change.',
    id: 'slug',
    required: ['slug', 'body', 'body_name', 'meeting', 'date', 'minutes_url', 'minutes_status', 'read', 'actions', 'sources', 'page_url'],
    properties: {
      slug: str('Stable id, <body>-<date>, used in the record URL'),
      body: str('Body id (see body_name)'),
      body_name: str('The board, commission or council'),
      meeting: str('The meeting, as the minutes name it'),
      date: date('Meeting date (YYYY-MM-DD)'),
      minutes_url: str('The official minutes, or the page that posts them', { format: 'uri' }),
      minutes_status: str('How final the minutes are, as they say', { enum: Object.keys(MINUTES_STATUS) }),
      minutes_status_note: str('What the status means, in words'),
      read: date('Date we read the minutes'),
      actions: {
        type: 'array',
        description: 'Every motion the minutes record a result for, in the minutes\' order',
        items: {
          type: 'object',
          required: ['motion'],
          properties: {
            item: str('The agenda number or title, as the minutes give it'),
            motion: str('The motion\'s words, as written'),
            result: str('The result, as written. Left out when the minutes record none'),
            vote: str('The vote count, as written or counted from a roll call'),
            topics: { type: 'array', description: 'Neutral topics from a fixed list, tagged only from the action\'s own words (#2084). Procedural actions have none.', items: { type: 'string', enum: Object.keys(TOPICS) } },
            matters: list('Matters this item belongs to, followed across meetings (#2084): slugs of /meetings/matters/<slug>/ pages'),
          },
        },
      },
      note: str('Anything else a reader should know, such as where an approved copy is'),
      page_url: str('Where the record shows on the site', { format: 'uri' }),
      sources: SOURCES,
    },
  },
  meeting_matters: {
    description: 'Matters followed across public meetings (#2084): an ordinance, request or project, with every agenda item and recorded decision that uses its own name or number, oldest first. A step is linked only when the record uses the same words, so a matter can be missing steps. Shows what was scheduled and what the minutes record, not what will happen next.',
    id: 'slug',
    required: ['slug', 'name', 'line', 'match', 'steps', 'page_url'],
    properties: {
      slug: str('Stable id, used in the record URL and the page URL'),
      name: str('The matter, named as the records name it'),
      line: str('One plain sentence on what kind of matter it is'),
      match: list('The words every linked record uses, word for word'),
      steps: {
        type: 'array',
        description: 'Every linked agenda item and recorded decision, oldest first',
        items: {
          type: 'object',
          required: ['type', 'date', 'body', 'record', 'official_url'],
          properties: {
            type: str('Where the step comes from', { enum: ['agenda', 'decision'] }),
            date: date('Meeting date (YYYY-MM-DD)'),
            body: str('Body id (see body_name)'),
            body_name: str('The board, commission or council'),
            number: str('Agenda item number, as the agenda gives it (agenda steps)'),
            title: str('The agenda item\'s own words, exactly (agenda steps)'),
            kind: str('What kind of agenda item it is (agenda steps)', { enum: Object.keys(KINDS) }),
            kind_label: str('The kind in words (agenda steps)'),
            item: str('The agenda number or title, as the minutes give it (decision steps)'),
            motion: str('The motion\'s words, as written (decision steps)'),
            result: str('The result, as written (decision steps)'),
            vote: str('The vote count, as written (decision steps)'),
            minutes_status: str('How final the minutes are, as they say (decision steps)', { enum: Object.keys(MINUTES_STATUS) }),
            official_url: str('The official agenda or minutes', { format: 'uri' }),
            record: str('The whole meeting record in this API', { format: 'uri' }),
            page_url: str('Where the meeting shows on the site', { format: 'uri' }),
          },
        },
      },
      page_url: str('The matter\'s page on the site', { format: 'uri' }),
    },
  },
  places: {
    description: 'Gathering places: community centers, senior centers, neighborhood houses, rec buildings and fire halls that rent a hall, with what they have and how to use them.',
    id: 'slug',
    required: PLACE.required,
    properties: PLACE.properties,
  },
  corrections: {
    description: 'Every fix we made to a fact, link or out-of-date detail.',
    id: 'id',
    required: ['id', 'date', 'item', 'kind', 'what'],
    properties: {
      id: str('Stable id, from the file name'),
      date: date('Morgantown date the fix went live'),
      item: str('What was fixed'),
      page: str('Site path where the item shows'),
      kind: str('Kind of fix', { enum: ['fact', 'link', 'outdated', 'wording'] }),
      found_by: str('How the problem was found', { enum: ['our-check', 'works-there', 'helper', 'used-it', 'other'] }),
      what: str('What was wrong and what it says now'),
      link: str('The public change that made the fix', { format: 'uri' }),
    },
  },
};

// Dates in YAML parse as Date objects; the API always writes YYYY-MM-DD.
function plainValue(v) {
  if (v instanceof Date) return ymd(v);
  if (Array.isArray(v)) return v.map(plainValue);
  if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, plainValue(x)]));
  return v;
}

// Keep only the fields the v1 shape names, in its order. Nothing internal
// (like `_file`) leaks out.
function trim(value, schema) {
  if (value == null) return undefined;
  if (schema.type === 'object' && schema.properties) {
    const out = {};
    for (const [k, s] of Object.entries(schema.properties)) {
      const v = trim(value[k], s);
      if (v !== undefined) out[k] = v;
    }
    return out;
  }
  if (schema.type === 'array' && schema.items?.type === 'object') return value.map((x) => trim(x, schema.items));
  if (schema.type === 'string' && typeof value !== 'string') return String(value);
  return value;
}

export function shape(type, record) {
  return trim(plainValue(record), { type: 'object', properties: TYPES[type].properties });
}

// A coming meeting's guide shows on its body's page; anything past is on the
// body's past meetings page, which keeps every record (#2084).
// Past agenda guides share that page with minutes cards of the same slug, so
// their ids start with "agenda-".
export const meetingPageUrl = (body, slug, coming, prefix = '') => `${SITE_URL}/meetings/agendas/${body}/${coming ? '' : 'past/'}#${coming ? '' : prefix}${slug}`;

// All records of one type, shaped, sorted by id.
export async function records(type) {
  let raw;
  if (type === 'calendar') {
    const today = todayYmd();
    raw = (await loadCalendarWithFeeds()).filter((e) => e.ends >= today);
  } else if (type === 'meetings') {
    raw = await loadMeetings();
  } else if (type === 'agenda_guides') {
    const today = todayYmd();
    raw = loadAgendas().map((g) => ({
      ...g,
      body_name: BODIES[g.body]?.name,
      agenda_saved_copy: savedCopy(g.agenda_url)?.saved_copy,
      items: (g.items ?? []).map((it) => ({ ...it, kind_label: KINDS[it.kind] })),
      page_url: meetingPageUrl(g.body, g.slug, ymd(g.date) >= today, 'agenda-'),
    }));
  } else if (type === 'meeting_decisions') {
    raw = loadDecided().map((r) => ({
      ...r,
      body_name: BODIES[r.body]?.name,
      minutes_status_note: MINUTES_STATUS[r.minutes_status],
      page_url: meetingPageUrl(r.body, r.slug, false),
    }));
  } else if (type === 'meeting_matters') {
    const today = todayYmd();
    const guides = loadAgendas();
    const decided = loadDecided();
    raw = loadMatters().map((m) => ({
      ...m,
      steps: stepsForMatter(m.slug, guides, decided).map((s) => (s.type === 'agenda'
        ? { type: 'agenda', date: s.date, body: s.body, body_name: BODIES[s.body]?.name, number: s.x.number, title: s.x.title, kind: s.x.kind, kind_label: KINDS[s.x.kind], official_url: s.rec.agenda_url, record: `${API_BASE}agenda_guides/${s.rec.slug}.json`, page_url: meetingPageUrl(s.body, s.rec.slug, s.date >= today, 'agenda-') }
        : { type: 'decision', date: s.date, body: s.body, body_name: BODIES[s.body]?.name, item: s.x.item, motion: s.x.motion, result: s.x.result, vote: s.x.vote, minutes_status: s.rec.minutes_status, official_url: s.rec.minutes_url, record: `${API_BASE}meeting_decisions/${s.rec.slug}.json`, page_url: meetingPageUrl(s.body, s.rec.slug, false) })),
      page_url: `${SITE_URL}/meetings/matters/${m.slug}/`,
    }));
  } else if (type === 'corrections') {
    raw = loadDir('corrections').map((c) => ({ ...c, id: path.basename(c._file).replace(/\.ya?ml$/, '') }));
  } else {
    raw = loadDir(type);
  }
  const id = TYPES[type].id;
  const usesSources = TYPES[type].properties.sources === SOURCES;
  return raw.map((r) => shape(type, usesSources ? withMethod(type, r) : r)).sort((a, b) => (a[id] < b[id] ? -1 : a[id] > b[id] ? 1 : 0));
}

// The credit line, read from content/LICENSE.md so the API says exactly what
// the license says.
export function license() {
  const text = fs.readFileSync(path.join(CONTENT_DIR, 'LICENSE.md'), 'utf8');
  const m = text.match(/credit to "([^"]+)" and link to (\S+?)\.?\s/);
  return {
    name: 'CC BY 4.0',
    url: 'https://creativecommons.org/licenses/by/4.0/',
    credit: m?.[1] ?? 'Everything Morgantown',
    credit_url: m?.[2] ?? SITE_URL,
    code_license: 'MIT',
  };
}

export async function catalog() {
  const types = [];
  for (const [name, t] of Object.entries(TYPES)) {
    types.push({
      name,
      description: t.description,
      count: (await records(name)).length,
      list_url: `${API_BASE}${name}.json`,
      record_url_template: `${API_BASE}${name}/{${t.id}}.json`,
    });
  }
  return {
    name: 'Everything Morgantown open data',
    description: 'Plain-language listings for Morgantown and Monongalia County, WV. Every record lists its sources and the date each was checked. Details change, so check the source before you act.',
    api_version: API_VERSION,
    schema_version: '1.0.0',
    generated: new Date().toISOString(),
    base_url: API_BASE,
    site_url: SITE_URL,
    openapi_url: `${API_BASE}openapi.yaml`,
    docs_url: `${SITE_URL}/data/`,
    feed_health_url: `${API_BASE}feed-health.json`,
    source_code: REPO_URL,
    license: license(),
    versioning: 'Within v1, fields are only added, never removed or renamed. A breaking change would get a new /api/v2/, and v1 would stay up for at least 6 months.',
    stale_after_days: 183,
    types,
    exports: [
      { name: 'hsds', description: 'Organizations and services in Open Referral HSDS 3.1 JSON, the format 211 and referral tools read', url: `${API_BASE}hsds/services.json` },
      { name: 'hsds-tabular', description: 'The same in CSV tables, with a Tabular Data Package description', url: `${API_BASE}hsds/datapackage.json` },
      { name: 'calendar-ics', description: 'Every upcoming date as an iCalendar feed for calendar apps', url: `${SITE_URL}/calendar.ics` },
      { name: 'home-ics', description: 'Yearly home dates for Monongalia County, WV (tax and Assessor deadlines, forest fire seasons, frost dates, upkeep tips) as an iCalendar feed. Each event lists its source and checked date', url: `${SITE_URL}/home.ics` },
      { name: 'blog-rss', description: 'Every blog post with its full text, newest first, as RSS 2.0', url: `${SITE_URL}/blog/feed.xml` },
      { name: 'blog-json-feed', description: 'Every blog post with its full text, newest first, as JSON Feed 1.1', url: `${SITE_URL}/blog/feed.json` },
    ],
  };
}

// OpenAPI 3.1 description of the files, made from TYPES.
export function openapi() {
  const schemas = Object.fromEntries(
    Object.entries(TYPES).map(([name, t]) => [name, { type: 'object', description: t.description, required: t.required, properties: t.properties }]),
  );
  const paths = { '/index.json': { get: { summary: 'Catalog: types, counts, license and build time', responses: { 200: { description: 'The catalog' } } } } };
  for (const [name, t] of Object.entries(TYPES)) {
    paths[`/${name}.json`] = {
      get: {
        summary: `All ${name} records`,
        description: t.description,
        responses: { 200: { description: 'A list of records', content: { 'application/json': { schema: { type: 'array', items: { $ref: `#/components/schemas/${name}` } } } } } },
      },
    };
    paths[`/${name}/{${t.id}}.json`] = {
      get: {
        summary: `One ${name} record`,
        parameters: [{ name: t.id, in: 'path', required: true, schema: { type: 'string' } }],
        responses: {
          200: { description: 'The record', content: { 'application/json': { schema: { $ref: `#/components/schemas/${name}` } } } },
          404: { description: 'No record with that id' },
        },
      },
    };
  }
  const lic = license();
  return {
    openapi: '3.1.0',
    info: {
      title: 'Everything Morgantown open data',
      version: '1.0.0',
      description: 'Static JSON files, rebuilt every morning. No key, no sign-up. Every record lists its sources and checked dates. Check the source before you act.',
      license: { name: lic.name, url: lic.url },
    },
    servers: [{ url: API_BASE.replace(/\/$/, '') }],
    paths,
    components: { schemas },
  };
}

// The v1 shape as a flat list of field paths, for the contract check.
export function fieldPaths() {
  const out = {};
  const walk = (schema, prefix, acc) => {
    for (const [k, s] of Object.entries(schema.properties ?? {})) {
      const p = prefix ? `${prefix}.${k}` : k;
      acc.push(p);
      if (s.type === 'object') walk(s, p, acc);
      if (s.type === 'array' && s.items?.type === 'object') walk(s.items, `${p}[]`, acc);
    }
    return acc;
  };
  for (const [name, t] of Object.entries(TYPES)) out[name] = walk(t, '', []);
  return out;
}
