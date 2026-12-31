// How often is the site wrong? (docs/measurement-plans/2026-12-22-how-often-wrong.md)
// A fair random sample of every live listing, checked against the owner's own
// page by an AI that sees only our claims. One file per draw in content/accuracy/.
//   pool()       every live listing with at least one fact to check
//   draw()       the sample: the date alone decides it, so nobody can pick
//   summarize()  the share of listings with a miss, with its likely range
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import YAML from 'yaml';
import { CONTENT_DIR, loadDir, ymd } from './content.mjs';
import { claimsFor } from './second-check.mjs';

export const SAMPLE = 15;      // listings per weekly draw
export const PUBLISH_AT = 60;  // checked listings before the site shows a rate
export const FOLDERS = ['orgs', 'resources', 'calendar', 'places', 'secondhand'];
// matches: the owner's page says it. wrong: it says something else.
// not-backed-up: no owner or official page says it. could-not-check: the page
// would not open, or asks programs to stay out.
export const RESULTS = ['matches', 'wrong', 'not-backed-up', 'could-not-check'];
const MISS = new Set(['wrong', 'not-backed-up']);

// The rest of what a resource card tells people. The practice draw showed why
// they matter: a checker called a listing incomplete when its options said the
// missing part. Since 2026-12-31 claimsFor() includes them too (#2551), so
// this adds only what it has not.
const MORE = [['Options', 'options'], ['What to bring', 'what_to_bring'], ['What happens', 'what_happens'], ['Notes', 'notes']];
const plain = (v) => [v].flat().filter((x) => typeof x === 'string').join(' ').replace(/https?:\/\/\S+/g, '[link removed]').replace(/\s+/g, ' ').trim();
export function fullClaims(r) {
  const c = claimsFor(r);
  const have = new Set(c.claims.map((x) => x.field));
  if (r._file?.startsWith('resources/')) for (const [field, key] of MORE) if (!have.has(field) && plain(r[key])) c.claims.push({ field, claim: plain(r[key]) });
  return c;
}

export function pool(load = loadDir) {
  return FOLDERS.flatMap((d) => load(d)).map(fullClaims).filter((r) => r.claims.length);
}

// Sorts the pool by a hash of the date and the file name, and takes the first n.
// Same date and same files give the same sample; no listing is favored or skipped.
export function draw(items, date, n = SAMPLE) {
  const h = (f) => crypto.createHash('sha256').update(`${date}|${f}`).digest('hex');
  return items.map((r) => [h(r.file), r]).sort((a, b) => (a[0] < b[0] ? -1 : 1)).slice(0, n).map(([, r]) => r);
}

// 95% Wilson interval, in percent: the range the true share likely falls in.
export function range(misses, n) {
  if (!n) return null;
  const z = 1.96, p = misses / n, d = 1 + (z * z) / n;
  const mid = (p + (z * z) / (2 * n)) / d, half = (z * Math.sqrt((p * (1 - p)) / n + (z * z) / (4 * n * n))) / d;
  return { low: Math.max(0, Math.round((mid - half) * 100)), high: Math.min(100, Math.round((mid + half) * 100)) };
}

// A listing is a miss when any fact is wrong or not backed up. It counts as
// checked when it is a miss, or when every fact matched. A listing with no miss
// and a fact nobody could check is left out of the rate and counted on its own.
export function listingResult(l) {
  const got = l.claims.map((c) => c.result);
  if (got.some((r) => MISS.has(r))) return 'miss';
  if (got.every((r) => r === 'matches')) return 'match';
  return got.some((r) => !r) ? 'open' : 'could-not-check';
}

// A draw marked `practice: true` tried out the method and never counts.
export function summarize(everyDraw) {
  const draws = everyDraw.filter((d) => !d.practice);
  const all = draws.flatMap((d) => d.listings).map(listingResult);
  const count = (k) => all.filter((r) => r === k).length;
  const misses = count('miss'), checked = misses + count('match');
  // Right, but could trip someone up: official pages disagree, or we leave out
  // something they need. Counted on its own, never as a miss.
  const couldMislead = draws.flatMap((d) => d.listings).filter((l) => listingResult(l) === 'match' && l.claims.some((c) => c.could_mislead)).length;
  return { couldMislead, draws: draws.length, drawn: all.length, checked, misses, couldNotCheck: count('could-not-check'), open: count('open'),
    percent: checked ? Math.round((misses / checked) * 100) : null, range: range(misses, checked), ready: checked >= PUBLISH_AT };
}

export function loadDraws(dir = path.join(CONTENT_DIR, 'accuracy')) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((f) => f.endsWith('.yaml')).sort().map((f) => ({ ...YAML.parse(fs.readFileSync(path.join(dir, f), 'utf8')), _file: `accuracy/${f}` }));
}

// Problems with a draw file. A miss needs a second look, a page and a note, so
// a checker's slip is not counted as the site's mistake.
export function drawProblems(d) {
  const out = [];
  const say = (m) => out.push(`${d._file}: ${m}`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(ymd(d.date) ?? '')) say('needs a date');
  if (!d.pool_size) say('needs pool_size');
  if (!d.listings?.length) say('has no listings');
  for (const l of d.listings ?? []) for (const c of l.claims ?? []) {
    const at = `${l.file}, ${c.field}`;
    if (c.result == null) continue;
    if (!RESULTS.includes(c.result)) { say(`${at}: result must be one of ${RESULTS.join(', ')}`); continue; }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(ymd(c.checked) ?? '')) say(`${at}: needs the date it was checked`);
    if (c.result !== 'not-backed-up' && c.result !== 'could-not-check' && !/^https?:\/\//.test(c.url ?? '')) say(`${at}: needs the page that was read`);
    if (c.could_mislead && !c.note) say(`${at}: could_mislead needs a note`);
    if (c.result !== 'matches' && !c.note) say(`${at}: ${c.result} needs a note`);
    if (MISS.has(c.result) && c.second_look !== 'agrees') say(`${at}: a miss needs second_look: agrees, from a different session`);
  }
  return out;
}
