// Holidays (lib/holidays.mjs): on these days nothing says a place is open.
import test from 'node:test';
import assert from 'node:assert/strict';
import { holidayOn, holidayLine, morgantownDate } from '../src/lib/holidays.mjs';
const on = (s) => holidayOn(new Date(`${s}T00:00:00Z`));

test('holidays land on the right days', () => {
  for (const [d, name] of [['2026-12-24', 'Christmas Eve'], ['2026-12-25', 'Christmas Day'], ['2026-12-31', "New Year's Eve"], ['2027-01-01', "New Year's Day"], ['2027-01-18', 'Martin Luther King Jr. Day'], ['2027-02-15', "Presidents' Day"], ['2027-05-31', 'Memorial Day'], ['2027-09-06', 'Labor Day'], ['2027-10-11', 'Columbus Day'], ['2027-11-25', 'Thanksgiving Day'], ['2027-11-26', 'the day after Thanksgiving']]) assert.deepEqual(on(d), { name, observed: false }, d);
});

test('a weekend holiday marks the weekday next to it, and plain days are plain', () => {
  assert.deepEqual(on('2027-07-05'), { name: 'Independence Day', observed: true }); // July 4 is a Sunday
  assert.deepEqual(on('2026-07-03'), { name: 'Independence Day', observed: true }); // July 4 is a Saturday
  for (const d of ['2026-12-22', '2026-12-26', '2026-12-28', '2027-01-04', '2027-03-15']) assert.equal(on(d), null, d);
});

test('the date is Morgantown\'s, not the phone\'s', () => {
  assert.equal(holidayOn(morgantownDate(new Date('2026-12-26T03:00:00Z'))).name, 'Christmas Day');
  assert.equal(holidayOn(morgantownDate(new Date('2026-12-26T06:00:00Z'))), null);
  assert.equal(holidayLine(on('2027-07-05')), 'Some offices are off today for Independence Day');
});
