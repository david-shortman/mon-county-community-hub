// Days when local buses do not follow the posted hours (content/bus-notices.yaml).
// Used by the build, the tests and the script on the phone, so no file reading here.
import { holidayOn } from './holidays.mjs';

// Closed every year, by Mountain Line's Days of Operation page
// (https://www.busride.org/days-of-operation, read 2026-12-22).
export const CLOSED = ["New Year's Day", 'Memorial Day', 'Independence Day', 'Labor Day', 'Thanksgiving Day', 'Christmas Day'];
const days = (n) => (Date.parse(n.to) - Date.parse(n.from)) / 864e5;

// The one line for a day (YYYY-MM-DD), or null when posted hours hold.
export function busNoticeOn(ymd, notices) {
  const on = notices.filter((n) => n.from <= ymd && ymd <= n.to).sort((a, b) => days(a) - days(b));
  if (on.length && days(on[0]) === 0) return on[0].today;
  const h = holidayOn(new Date(`${ymd}T00:00:00Z`));
  if (h && !h.observed && CLOSED.includes(h.name)) return `No local buses run today, ${h.name}. The Grey Line runs as usual.`;
  return on[0]?.today ?? null;
}

// Problems with the file, for npm test.
export function busNoticeProblems(list) {
  const errors = [];
  for (const [i, n] of list.entries()) {
    const at = `bus-notices.yaml[${i}]`;
    if (![n.from, n.to].every((d) => /^\d{4}-\d\d-\d\d$/.test(d)) || n.from > n.to) errors.push(`${at}: from and to must be dates, in order`);
    for (const f of ['title', 'text', 'today']) if (typeof n[f] !== 'string' || !n[f].trim() || /—/.test(n[f])) errors.push(`${at}: ${f} must be text with no em dashes`);
    if (n.last_runs != null && (!Array.isArray(n.last_runs) || n.last_runs.some((l) => typeof l !== 'string'))) errors.push(`${at}: last_runs must be a list of lines`);
    if (!/^https:\/\//.test(n.source?.url ?? '') || !/^\d{4}-\d\d-\d\d$/.test(n.source?.checked ?? '')) errors.push(`${at}: source needs a url and a checked date`);
  }
  return errors;
}
