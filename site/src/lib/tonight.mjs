// Tonight's warming shelter status (#401): one file, content/tonight/
// warming-shelter.yaml, updated daily in winter. The rule that matters: never
// say "open" without a same-day check. `fresh` compares the check's date with
// today in Morgantown; the page repeats that test on the phone.
import fs from 'node:fs';
import path from 'node:path';
import YAML from 'yaml';
import { CONTENT_DIR, todayYmd, ymd } from './content.mjs';

// season-open: a dated report gives the shelter's nightly schedule for the
// whole season, but nobody posts a fresh report each day (#2380). The page says
// "Reported open every night", never "Open tonight", through `season_ends`, and
// only while the sources were re-read in the last SEASON_RECHECK_DAYS days.
export const SEASON_RECHECK_DAYS = 7;
const dayNumber = (ymdText) => Date.parse(`${ymdText}T12:00:00Z`) / 864e5;
export const seasonFresh = (t, today) => today <= ymd(t.season_ends) && dayNumber(today) - dayNumber(t.checkedDay) <= SEASON_RECHECK_DAYS;

export const STATUSES = ['not-announced', 'season-open', 'open', 'closed-tonight', 'season-over'];
const FILE = path.join(CONTENT_DIR, 'tonight', 'warming-shelter.yaml');

export function loadTonight(now = new Date()) {
  const t = YAML.parse(fs.readFileSync(FILE, 'utf8'));
  const checkedDay = String(t.checked ?? '').slice(0, 10);
  return { ...t, checkedDay, fresh: t.status === 'season-open' ? seasonFresh({ ...t, checkedDay }, todayYmd(now)) : checkedDay === todayYmd(now) };
}

// Problems for check-content. An open shelter needs where, hours and how to
// confirm, because those are what a person needs before they go.
export function tonightProblems(t, now = new Date()) {
  const p = [];
  if (!STATUSES.includes(t.status)) p.push(`status must be one of ${STATUSES.join(', ')}`);
  if (!/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}$/.test(String(t.checked ?? ''))) p.push('checked must be a quoted "YYYY-MM-DD HH:MM" in Morgantown time');
  else if (t.checkedDay > todayYmd(now)) p.push('checked is in the future');
  if (t.status === 'open') {
    for (const k of ['where', 'hours', 'confirm_phone']) if (!t[k]) p.push(`an open shelter needs ${k}`);
  }
  if (t.status === 'season-open') {
    for (const k of ['where', 'hours', 'confirm_phone', 'season_ends', 'reported_by']) if (!t[k]) p.push(`a season-open shelter needs ${k}`);
    if (t.season_ends && !/^\d{4}-\d{2}-\d{2}$/.test(ymd(t.season_ends))) p.push('season_ends must be a date like 2027-03-15');
    if (!(t.sources ?? []).some((s) => s.quote)) p.push('a season-open shelter needs a source with a quote of the nightly schedule');
  }
  // Open or not open tonight is a claim about one night, so it needs a source
  // read that same day (docs/COORDINATION.md, since 2026-12-10).
  if (['open', 'closed-tonight'].includes(t.status) && !(t.sources ?? []).some((s) => ymd(s.checked) === t.checkedDay)) {
    p.push(`status ${t.status} needs a source checked the same day as checked (${t.checkedDay})`);
  }
  if (!Array.isArray(t.sources) || !t.sources.length) p.push('needs at least one source');
  for (const s of t.sources ?? []) {
    if (!/^https?:\/\//.test(s.url ?? '')) p.push('each source needs a web link');
    if (!ymd(s.checked)) p.push('each source needs a checked date');
  }
  if (JSON.stringify(t).includes('—')) p.push('contains an em dash');
  return p;
}
