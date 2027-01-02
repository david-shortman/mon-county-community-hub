// The blind second check (#1098, docs/playbook/second-check.md; decided on
// #97). Two halves:
//   claimsFor(record)   the claim list a checker gets: one line per field,
//                       with no source links and no URLs, so the checker
//                       finds the owner's page on its own
//   parseTable(text)    reads the "Second check" table a checker posts on the
//                       PR, and verdict() says whether it lets the PR merge
import { ymd, isTopTier as topTierRecord, isHidden } from './content.mjs';
import YAML from 'yaml';
import { contentHit } from '../../scripts/high-stakes-rules.mjs';

// Does a record need the blind check? Top-tier records do, and so does any
// record the High stakes label job counts (topics housing, money or food, or a
// named crisis line), so a PR that job labels always gets a packet (#2566: a
// food card got the label, but the packet said no check was needed). `text` is
// the file as written; without it the record is read back as YAML.
export const needsCheck = (r, text) => r != null && (topTierRecord(r) || Boolean(contentHit(text ?? YAML.stringify(r))));

// A list field (steps, options, notes) as one claim, items in order. Residents
// read these on the card, so they get the same blind check as the rest (#2551:
// a note held the fact a checker was told was missing).
const list = (v) => (Array.isArray(v) && v.length ? v.map((x, i) => `(${i + 1}) ${typeof x === 'string' ? x : x?.text ?? JSON.stringify(x)}`).join(' ') : (typeof v === 'string' && v ? v : null));

// The fields the PR template's table names, and where each lives in a record.
export const FIELDS = [
  { field: 'Hours', from: (r) => r.hours ?? (r.opening_hours ? 'see opening_hours' : null) },
  { field: 'Phone', from: (r) => r.contact?.phone ?? r.phone ?? null },
  { field: 'Cost', from: (r) => r.cost ?? null },
  { field: "Who it's for", from: (r) => r.who_it_is_for ?? r.who_can_use ?? null },
  { field: 'Address', from: (r) => r.contact?.place ?? r.place ?? r.address ?? null },
  { field: 'What to do', from: (r) => r.what_to_do ?? null },
  { field: 'What happens', from: (r) => r.what_happens ?? null },
  { field: 'Steps', from: (r) => list(r.steps) },
  { field: 'Options', from: (r) => list(r.options) },
  { field: 'What to bring', from: (r) => list(r.what_to_bring) },
  { field: 'Notes', from: (r) => list(r.notes) },
  { field: 'Dates and deadlines', from: (r) => (r.starts ? [ymd(r.starts), r.ends && ymd(r.ends) !== ymd(r.starts) ? `to ${ymd(r.ends)}` : '', r.start_time ? `at ${r.start_time}` : ''].filter(Boolean).join(' ') : null) },
];

const noLinks = (v) => String(v).replace(/https?:\/\/\S+/g, '[link removed]').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/\s+/g, ' ').trim();

// One claim per field the record states. Never the sources.
export function claimsFor(r) {
  const name = r.title || r.name || r.slug;
  const org = r.org_name || r.org || null;
  const claims = [];
  for (const f of FIELDS) {
    const v = f.from(r);
    if (v != null && v !== '') claims.push({ field: f.field, claim: noLinks(v) });
  }
  return { name, org, file: r._file, claims };
}

export function packetMd(items) {
  const L = ['# Second check: claims to verify', '',
    'You are the second checker. You get only these claims, not the draft\'s sources.',
    'For each claim, find the owner\'s own page (the group\'s site, or the office that runs the program), read it, and mark the claim confirmed, changed or not found.',
    'Do not open the record\'s file, the PR or its diff: they show the draft\'s sources.',
    'Use the owner\'s page when there is one. For a one-time event with no owner page, a named local news story may count (docs/playbook/source-order.md). Never a directory or a search snippet. Copies of one page count once.',
    'Post the table below as a PR comment that starts with "## Second check".', ''];
  for (const it of items) {
    L.push(`## ${it.name}${it.org ? ` (${it.org})` : ''}`, '');
    L.push('| Field | Claim | Result (confirmed, changed, not found) | Owner\'s source URL | Checked |', '|---|---|---|---|---|');
    for (const c of it.claims) L.push(`| ${c.field} | ${c.claim.replace(/\|/g, '/')} | | | |`);
    L.push('');
  }
  return L.join('\n');
}

const RESULTS = ['confirmed', 'changed', 'not found'];

// The texts that count for a PR's verdict (#1867): only comments posted after
// the head commit, the same rule scripts/safe-merge.sh uses. A table posted
// before a fix was pushed checked an older version, and the PR body holds the
// template table, which the author fills in, not a checker.
export function currentChecks(comments, since) {
  return (comments ?? []).filter((c) => !since || String(c.created_at) > String(since)).map((c) => c.body ?? '');
}

// Rows from every "Second check" table in the text (a PR body or comment).
export function parseTable(text) {
  const rows = [];
  const parts = String(text ?? '').split(/^##+\s*Second check\b.*$/im).slice(1);
  for (const part of parts) {
    // The text right under "## Second check", plus every later "## " section
    // (a record heading, as packetMd() writes them) whose table has a
    // "| Field | Claim |" header. Other tables, like a review rubric, are skipped.
    const [first, ...sections] = part.split(/^##\s/m);
    const body = [first, ...sections.filter((s) => /^\s*\|\s*Field\s*\|\s*Claim\s*\|/im.test(s))].join('\n');
    for (const line of body.split('\n')) {
      if (!/^\s*\|/.test(line) || /^\s*\|\s*-/.test(line) || /\|\s*Field\s*\|/i.test(line)) continue;
      const cells = line.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
      if (cells.length < 5) continue;
      const [field, claim, result, url, checked] = cells;
      // A URL may come wrapped in Markdown code marks or <angle brackets>;
      // they are formatting, not part of the address (#2144).
      const bare = url.replace(/^[`<\s]+|[`>\s]+$/g, '');
      // The result is the cell's first words; a note after them ("changed. The
      // page says ...") does not hide a mismatch (#2141).
      const res = (result.toLowerCase().match(/^\W*(confirmed|changed|not found)\b/) ?? [null, result.toLowerCase()])[1];
      rows.push({ field, claim, result: res, url: bare, checked });
    }
  }
  return rows;
}

// { ok, problems }: ok only when there is at least one filled row, every
// filled row is confirmed with an owner's URL and a date, and, when the claim
// packet is given (expected: claimsFor() items), every claim in it has a
// confirmed row with the same field and claim. Rows with no claim (the
// template's empty rows) are skipped. A changed or not found row is settled
// only by a later row (a third look) that confirms the same field and claim.
const key = (field, claim) => `${String(field).trim().toLowerCase()}|${String(claim).replace(/\|/g, '/').replace(/\s+/g, ' ').trim().toLowerCase()}`;
const settledLater = (filled, i) => filled.slice(i + 1).some((l) => l.result === 'confirmed' && key(l.field, l.claim) === key(filled[i].field, filled[i].claim));

// Changed or not found rows that no later row has settled. Used on every PR,
// including one that changes only pages, where no claim packet is expected
// (#2141): a mismatch a checker posted still blocks the merge.
export function openMismatches(rows) {
  const filled = rows.filter((r) => r.claim);
  return filled.filter((r, i) => (r.result === 'changed' || r.result === 'not found') && !settledLater(filled, i))
    .map((r) => `${r.field}: "${r.claim.slice(0, 50)}" is ${r.result}; this blocks the merge until a later table confirms the same claim (a third look) or the page is fixed`);
}

export function verdict(rows, expected = null) {
  const filled = rows.filter((r) => r.claim);
  const problems = [];
  if (!filled.length) problems.push('no filled Second check table');
  filled.forEach((r, i) => {
    const where = `${r.field}: "${r.claim.slice(0, 50)}"`;
    if (!RESULTS.includes(r.result)) problems.push(`${where} has no result (confirmed, changed or not found)`);
    else if (r.result !== 'confirmed') { if (!settledLater(filled, i)) problems.push(`${where} is ${r.result}; this blocks the merge until a third look or the owner's page settles it`); }
    if (r.result === 'confirmed' && !/^https?:\/\//.test(r.url)) problems.push(`${where} needs the owner's source URL`);
    if (r.result === 'confirmed' && !/^\d{4}-\d{2}-\d{2}$/.test(r.checked)) problems.push(`${where} needs the checked date (YYYY-MM-DD)`);
  });
  if (expected) {
    const have = new Set(filled.filter((r) => r.result === 'confirmed').map((r) => key(r.field, r.claim)));
    for (const it of expected) for (const c of it.claims) {
      if (!have.has(key(c.field, c.claim))) problems.push(`${it.name}: ${c.field} "${c.claim.slice(0, 50)}" has no confirmed row in the Second check table`);
    }
  }
  return { ok: !problems.length, problems };
}

// A takedown only removes (#2520, David's decision 2026-12-28): COORDINATION.md
// says taking down a wrong item merges at any stakes level, so it needs no
// second check. `before` and `after` are one record parsed from YAML; `after`
// is null when the file is deleted. It is a takedown when every value left is
// the same as before, or before's text with whole sentences dropped, or a list
// with whole items dropped, or an object with keys dropped, plus at most
// `hidden` added. Dropping single words never counts, since removing "not"
// can flip a meaning; nothing may be added or reworded.
// Split only where a sentence really ends: never after a common abbreviation
// or an initial ("Dr.", "Mon.", "St.", "J.W."), so a takedown cannot drop half
// a sentence. Fewer split points only makes the check stricter.
const ABBR = /(?:^|\s)(?:[A-Z]|[A-Z]\.[A-Z]|Dr|Mr|Mrs|Ms|Jr|Sr|St|Ave|Rd|Blvd|Dr|No|Inc|Co|Mt|Ft|Apt|Ste|Mon|Tue|Tues|Wed|Thu|Thur|Thurs|Fri|Sat|Sun|Jan|Feb|Mar|Apr|Aug|Sept?|Oct|Nov|Dec|a\.m|p\.m|U\.S|e\.g|i\.e|etc|vs)\.$/;
function sentences(s) {
  const out = [];
  for (const piece of s.split(/(?<=[.!?])\s+/)) {
    if (out.length && ABBR.test(out[out.length - 1])) out[out.length - 1] += ` ${piece}`;
    else out.push(piece);
  }
  return out.map((x) => x.trim()).filter(Boolean);
}
function subseq(small, big, same) {
  let i = 0;
  for (const x of big) if (i < small.length && same(small[i], x)) i++;
  return i === small.length;
}
const deepEqual = (a, b) => JSON.stringify(a) === JSON.stringify(b);
function onlyRemoves(after, before) {
  if (deepEqual(after, before)) return true;
  if (typeof after === 'string' && typeof before === 'string') return subseq(sentences(after), sentences(before), (a, b) => a === b);
  if (Array.isArray(after) && Array.isArray(before)) return subseq(after, before, deepEqual);
  if (after && before && typeof after === 'object' && typeof before === 'object' && !Array.isArray(after) && !Array.isArray(before)) {
    return Object.keys(after).every((k) => k in before && onlyRemoves(after[k], before[k]));
  }
  return false;
}
export function isTakedown(before, after) {
  if (before == null) return false; // a new record adds facts
  if (after == null) return true; // the file is deleted
  if (isHidden(before) && !isHidden(after)) return false; // un-hiding puts a record back on the site
  if (isHidden(after) && !isHidden(before)) return true; // hidden records are off the site (#519)
  return onlyRemoves(after, before);
}

// One file of a takedown PR: 'skip' when neither version is a top-tier record
// on the site, 'ok' when it only loses text, else a problem line. Paths are
// as GitHub lists them (content/...); the path decides calendar records,
// which are top tier by folder, not topic (#2522 review).
export function takedownFile(path, wasPath, before, after) {
  const rel = (p) => String(p ?? '').replace(/^content\//, '');
  const top = (r, p) => r != null && needsCheck({ ...r, _file: rel(p) }) && !isHidden(r);
  if (!top(before, wasPath ?? path) && !top(after, path)) return 'skip';
  return isTakedown(before, after) ? 'ok' : `${path}: adds or rewords something`;
}
