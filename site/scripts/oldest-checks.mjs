// Rolling re-check list (#2303). Lists high-stakes records on the site,
// oldest "last read" first, so a daily build can re-read the oldest few
// against their sources (same method as the weekly spot check, #1055).
//
//   node scripts/oldest-checks.mjs [N]        (run from site/; N defaults to 10)
//   node scripts/oldest-checks.mjs --summary  (counts only)
//
// High stakes means a top-tier record (isTopTier: health, money, housing,
// family, taxes, voting topics, or any calendar entry) or a record that names
// a crisis line (988, 211, 911). Hidden and past records are left out, since
// they are off the site. A record's "last read" date is its newest source
// `checked` date: the last day anyone read any of its sources.
import fs from 'node:fs';
import { loadDir, isTopTier, todayYmd } from '../src/lib/content.mjs';
import { mentionsCrisis } from './high-stakes-rules.mjs';

const DIRS = ['resources', 'orgs', 'calendar', 'places'];
const ymd = (d) => (d instanceof Date ? d.toISOString().slice(0, 10) : String(d ?? '').slice(0, 10));
const daysBetween = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 86400000);

export function lastRead(r) {
  const dates = (r.sources ?? []).map((s) => ymd(s.checked)).filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(d));
  return dates.length ? dates.sort().at(-1) : null;
}

export function highStakes(today = todayYmd()) {
  const out = [];
  for (const dir of DIRS) {
    for (const r of loadDir(dir)) {
      // A calendar entry whose day has passed is off the upcoming lists.
      if (dir === 'calendar' && ymd(r.ends ?? r.starts) < today) continue;
      if (!isTopTier(r) && !mentionsCrisis(JSON.stringify(r))) continue;
      const read = lastRead(r);
      out.push({ file: r._file, name: r.title ?? r.name ?? r.slug, read, age: read ? daysBetween(read, today) : null });
    }
  }
  // No date sorts first: it has never been read.
  return out.sort((a, b) => (a.read ?? '').localeCompare(b.read ?? '') || a.file.localeCompare(b.file));
}

if (process.argv[1] && fs.realpathSync(process.argv[1]) === fs.realpathSync(new URL(import.meta.url).pathname)) {
  const today = todayYmd();
  const all = highStakes(today);
  const within = (d) => all.filter((r) => r.age != null && r.age <= d).length;
  const pct = (n) => (all.length ? Math.round((100 * n) / all.length) : 0);
  console.log(`${all.length} high-stakes records on the site (${today}). Last read within 30 days: ${within(30)} (${pct(within(30))}%). Within 60: ${within(60)} (${pct(within(60))}%).`);
  if (!process.argv.includes('--summary')) {
    const n = Number(process.argv.slice(2).find((a) => /^\d+$/.test(a)) ?? 10);
    console.log(`\nOldest ${n}, re-read these first:`);
    for (const r of all.slice(0, n)) console.log(`- ${r.read ?? 'never'} (${r.age ?? '?'} days)  content/${r.file}  ${r.name}`);
  }
}
