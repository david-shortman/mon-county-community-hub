// Public holidays, for anything that says "open now" or "open today". Most
// listings do not say what a place does on a holiday, so on these days the
// site says hours may differ and to call first. It never guesses that a place
// is closed: only `closed_on` in a record (#726) says that.
// The list is the federal holidays, West Virginia Day, the day after
// Thanksgiving, Christmas Eve and New Year's Eve. Shared by the build, the
// tests and the scripts on the phone. All day math is in UTC, so it never shifts.
const day = 864e5;
const nth = (y, m, wd, n) => 1 + ((wd - new Date(Date.UTC(y, m - 1, 1)).getUTCDay() + 7) % 7) + (n - 1) * 7;
const last = (y, m, wd) => { const d = new Date(Date.UTC(y, m, 0)); return d.getUTCDate() - ((d.getUTCDay() - wd + 7) % 7); };

// [name, month, day, moves]: `moves` is a fixed date that offices may take on
// the Friday before or the Monday after when it lands on a weekend.
const list = (y) => [
  ["New Year's Day", 1, 1, true],
  ['Martin Luther King Jr. Day', 1, nth(y, 1, 1, 3)],
  ["Presidents' Day", 2, nth(y, 2, 1, 3)],
  ['Memorial Day', 5, last(y, 5, 1)],
  ['Juneteenth', 6, 19, true],
  ['West Virginia Day', 6, 20, true],
  ['Independence Day', 7, 4, true],
  ['Labor Day', 9, nth(y, 9, 1, 1)],
  ['Columbus Day', 10, nth(y, 10, 1, 2)],
  ['Veterans Day', 11, 11, true],
  ['Thanksgiving Day', 11, nth(y, 11, 4, 4)],
  ['the day after Thanksgiving', 11, nth(y, 11, 4, 4) + 1],
  ['Christmas Eve', 12, 24],
  ['Christmas Day', 12, 25, true],
  ["New Year's Eve", 12, 31],
];

// { name, observed } for a date, or null. `observed` means the holiday itself
// is on the weekend next to this weekday, so some offices may be off.
export function holidayOn(date) {
  const at = (d) => list(d.getUTCFullYear()).filter(([, m, n]) => d.getUTCMonth() + 1 === m && d.getUTCDate() === n);
  const [on] = at(date);
  if (on) return { name: on[0], observed: false };
  const wd = date.getUTCDay();
  const next = wd === 5 ? 1 : wd === 1 ? -1 : 0;
  const near = next ? at(new Date(date.getTime() + next * day)).find((h) => h[3]) : null;
  return near ? { name: near[0], observed: true } : null;
}

// Today in Morgantown, as a UTC date at midnight.
export function morgantownDate(now = new Date()) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', year: 'numeric', month: 'numeric', day: 'numeric' }).formatToParts(now).map((x) => [x.type, x.value]));
  return new Date(Date.UTC(Number(p.year), Number(p.month) - 1, Number(p.day)));
}

// "It is Christmas Day" or "Some offices are off today for Juneteenth".
export const holidayLine = (h) => (h.observed ? `Some offices are off today for ${h.name}` : `It is ${h.name}`);
