// Bus holiday and break notices: the right line on the right day.
import test from 'node:test';
import assert from 'node:assert/strict';
import { busNoticeOn, busNoticeProblems } from '../src/lib/bus-notices.mjs';
import { loadBusNotices } from '../src/lib/bus-notices-file.mjs';
const list = loadBusNotices();

test('content/bus-notices.yaml has no problems', () => assert.deepEqual(busNoticeProblems(list), []));

test('the shortest notice wins, and plain days have none', () => {
  const break_ = [{ from: '2026-12-10', to: '2027-01-10', today: 'break' }, { from: '2026-12-24', to: '2026-12-24', today: 'eve' }];
  assert.equal(busNoticeOn('2026-12-09', break_), null);
  assert.equal(busNoticeOn('2026-12-10', break_), 'break');
  assert.equal(busNoticeOn('2026-12-24', break_), 'eve');
  assert.match(busNoticeOn('2026-12-25', break_), /^No local buses run today, Christmas Day/);
  assert.equal(busNoticeOn('2027-01-10', break_), 'break');
  assert.equal(busNoticeOn('2027-01-11', break_), null);
});

test('the yearly closed days need no entry', () => {
  for (const d of ['2027-05-31', '2027-07-04', '2027-09-06', '2027-11-25', '2027-12-25']) assert.match(busNoticeOn(d, []), /^No local buses/, d);
  for (const d of ['2027-07-05', '2027-11-26', '2027-10-11']) assert.equal(busNoticeOn(d, []), null, d);
});
