// Smoke test for the MCP server (#75). Starts the server against a built API
// folder (default ../../site/dist/api/v1), speaks MCP over stdio, lists the
// tools and calls each one. Exits 1 on any problem.
// Usage: node test/smoke.mjs [api-folder-or-url]
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import readline from 'node:readline';

const here = path.dirname(new URL(import.meta.url).pathname);
const arg = process.argv[2];
const base = arg ? (/^https?:\/\//.test(arg) ? arg : path.resolve(arg)) : path.resolve(here, '../../../site/dist/api/v1');
const server = spawn(process.execPath, [path.join(here, '../server.mjs'), '--base', base], { stdio: ['pipe', 'pipe', 'inherit'] });
const pending = new Map();
readline.createInterface({ input: server.stdout }).on('line', (line) => {
  const msg = JSON.parse(line);
  pending.get(msg.id)?.(msg);
  pending.delete(msg.id);
});
let next = 1;
const call = (method, params) => new Promise((resolve, reject) => {
  const id = next++;
  const timer = setTimeout(() => reject(new Error(`${method} timed out`)), 10_000);
  pending.set(id, (m) => { clearTimeout(timer); resolve(m); });
  server.stdin.write(`${JSON.stringify({ jsonrpc: '2.0', id, method, params })}\n`);
});

// The server's upcoming-event rule must match content/recheck-windows.yaml (#1093).
const windowsFile = path.resolve(here, '../../../content/recheck-windows.yaml');
const upcoming = { within_days: 14, checked_within_days: 30 };
const problems = [];
if (fs.existsSync(windowsFile)) {
  const y = fs.readFileSync(windowsFile, 'utf8');
  const num = (k) => Number(y.match(new RegExp(`^upcoming_event:[\\s\\S]*?^\\s+${k}:\\s*(\\d+)`, 'm'))?.[1]);
  if (num('within_days') !== upcoming.within_days || num('checked_within_days') !== upcoming.checked_within_days) problems.push('content/recheck-windows.yaml upcoming_event changed: update UPCOMING in server.mjs and this test');
}
const expect = (ok, msg) => { if (!ok) problems.push(msg); };
try {
  // Say we can show MCP Apps views, so the dates view is offered (#1371).
  const init = await call('initialize', { protocolVersion: '2025-06-18', capabilities: { extensions: { 'io.modelcontextprotocol/ui': { mimeTypes: ['text/html;profile=mcp-app'] } } }, clientInfo: { name: 'smoke', version: '1' } });
  expect(init.result?.serverInfo?.name === 'everything-morgantown', 'initialize: wrong serverInfo');
  server.stdin.write(`${JSON.stringify({ jsonrpc: '2.0', method: 'notifications/initialized' })}\n`);
  const list = await call('tools/list', {});
  const names = list.result?.tools?.map((t) => t.name) ?? [];
  for (const n of ['search_services', 'get_organization', 'upcoming_dates', 'list_needs', 'meeting_records', 'how_to_report_a_problem']) expect(names.includes(n), `tools/list: missing ${n}`);
  for (const t of list.result?.tools ?? []) expect(/check|source/i.test(t.description) || t.name === 'how_to_report_a_problem' || t.name === 'list_needs', `${t.name}: description should say to check sources`);

  const run = async (name, args) => {
    const r = await call('tools/call', { name, arguments: args });
    expect(r.result && !r.result.isError, `${name}: returned an error ${JSON.stringify(r.error ?? r.result?.content)}`);
    return r.result?.structuredContent ?? {};
  };
  const s = await run('search_services', { query: 'help paying electric bill' });
  expect(s.count > 0, 'search_services: no results for "help paying electric bill"');
  for (const r of s.results ?? []) expect(r.sources?.length && r.oldest_checked && typeof r.stale === 'boolean', `search_services: ${r.id} has no sources or checked date`);
  const o = await run('get_organization', { id_or_name: 'west-virginia-211' });
  expect(o.found && o.organization?.sources?.length, 'get_organization: west-virginia-211 not found with sources');
  const d = await run('upcoming_dates', { days: 365 });
  for (const e of d.results ?? []) expect(e.sources?.length, `upcoming_dates: ${e.id} has no sources`);
  for (const e of d.results ?? []) expect(/\/calendar\/[a-z0-9-]+\.ics$/.test(e.add_to_calendar ?? ''), `upcoming_dates: ${e.id} has no add_to_calendar link`);
  // Freshness on each date (#1371): how it was read, how long ago, and check_first
  // only for a date starting within the window whose source is older than allowed.
  for (const e of d.results ?? []) {
    expect(['feed', 'hand', 'watched-page'].includes(e.read_how) && Number.isInteger(e.days_since_checked), `upcoming_dates: ${e.id} has no read_how or days_since_checked`);
    const soon = (Date.parse(`${e.starts}T12:00:00Z`) - Date.now()) / 86400000 <= upcoming.within_days + 1;
    if (e.check_first) expect(soon && e.days_since_checked > upcoming.checked_within_days, `upcoming_dates: ${e.id} says check_first but is not soon and old`);
  }
  // Meeting records (#2084): agendas and decisions, with sources, newest first.
  const m = await run('meeting_records', {});
  expect(m.count > 0, 'meeting_records: no meetings');
  for (const r of m.results ?? []) expect(r.sources?.length && r.oldest_checked && (r.items ?? r.actions)?.length && r.page?.startsWith('https://'), `meeting_records: ${r.id} is missing sources, items or its page`);
  expect((m.results ?? []).every((r, i, a) => i === 0 || a[i - 1].date >= r.date), 'meeting_records: not newest first');
  const cc = await run('meeting_records', { body: 'county-commission', what: 'decisions' });
  expect(cc.count > 0 && cc.results.every((r) => r.body === 'county-commission' && r.type === 'decisions' && r.minutes_status), 'meeting_records: body and what filters');
  const adj = await run('meeting_records', { query: 'adjourn', what: 'decisions' });
  expect(adj.count > 0 && adj.results.every((r) => r.actions.length <= r.actions_total && r.actions.every((x) => /adjourn/i.test(`${x.item} ${x.motion}`))), 'meeting_records: query returns only matching actions');
  // Topic and matter filters (#2084). The tool's topic list must cover every
  // topic the records use (the list lives in site/src/lib/agendas.mjs).
  const enumTopics = list.result?.tools?.find((t) => t.name === 'meeting_records')?.inputSchema?.properties?.topic?.enum ?? [];
  const all = await run('meeting_records', { limit: 30 });
  const rows = (all.results ?? []).flatMap((r) => r.items ?? r.actions ?? []);
  const used = [...new Set(rows.flatMap((x) => x.topics ?? []))];
  expect(used.length && used.every((t) => enumTopics.includes(t)), `meeting_records: topic list is missing ${used.filter((t) => !enumTopics.includes(t)).join(', ')}`);
  const tp = await run('meeting_records', { topic: used[0], limit: 30 });
  expect(tp.count > 0 && tp.results.every((r) => (r.items ?? r.actions).every((x) => x.topics?.includes(used[0]))), 'meeting_records: topic filter returns untagged items');
  const slug = rows.flatMap((x) => x.matters ?? [])[0];
  const mt = await run('meeting_records', { matter: slug, limit: 30 });
  expect(slug && mt.count > 0 && mt.matter_page?.endsWith(`/meetings/matters/${slug}/`) && mt.results.every((r) => (r.items ?? r.actions).every((x) => x.matters?.includes(slug))), 'meeting_records: matter filter');
  // MCP Apps view: linked from the tool, readable as a resource, plain text fallback.
  const view = list.result?.tools?.find((t) => t.name === 'upcoming_dates')?._meta?.ui?.resourceUri;
  expect(view?.startsWith('ui://'), 'upcoming_dates: no MCP Apps view linked');
  const res = await call('resources/read', { uri: view });
  const page = res.result?.contents?.[0];
  expect(page?.mimeType === 'text/html;profile=mcp-app' && /ui\/initialize/.test(page?.text ?? '') && !/<script[^>]+src=|<link[^>]+href=/i.test(page?.text ?? ''), 'resources/read: the view is missing, has the wrong type, or loads outside files');
  const plain = await call('tools/call', { name: 'upcoming_dates', arguments: { days: 30 } });
  expect(/^\d+ upcoming date/.test(plain.result?.content?.[0]?.text ?? ''), 'upcoming_dates: no plain text fallback');
  const n = await run('list_needs', {});
  expect(Array.isArray(n.results), 'list_needs: no results list');
  const h = await run('how_to_report_a_problem', { id: 'wv-211' });
  expect(h.report_form?.startsWith('https://tally.so/'), 'how_to_report_a_problem: no form link');
  const bad = await call('tools/call', { name: 'nope', arguments: {} });
  expect(bad.error, 'unknown tool should return an error');
  console.log(`MCP smoke test: ${names.length} tools; search found ${s.count}, ${d.count} dates in the next year, ${n.count} needs.`);
} catch (err) {
  problems.push(err.message);
} finally {
  server.kill();
}
if (problems.length) {
  console.error(`MCP smoke test failed:\n- ${problems.join('\n- ')}`);
  process.exit(1);
}
