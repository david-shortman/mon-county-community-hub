// Tonight's shelter needs a same-day source before it says open or not open
// tonight (docs/COORDINATION.md, since 2026-12-10).
import test from 'node:test';
import assert from 'node:assert/strict';
import { tonightProblems } from '../src/lib/tonight.mjs';

const now = new Date('2026-12-16T03:00:00Z');
const base = { checked: '2026-12-15 20:30', checkedDay: '2026-12-15', where: '20 Scott Ave', hours: '8 p.m. to 8 a.m.', confirm_phone: '211' };
const sameDay = (problems) => problems.some((p) => p.includes('same day'));

test('open with a same-day source passes', () => {
  assert.ok(!sameDay(tonightProblems({ ...base, status: 'open', sources: [{ url: 'https://example.org', checked: '2026-12-15' }] }, now)));
});
test('open with only an older source fails', () => {
  assert.ok(sameDay(tonightProblems({ ...base, status: 'open', sources: [{ url: 'https://example.org', checked: '2026-12-14' }] }, now)));
});
test('closed tonight needs a same-day source too', () => {
  assert.ok(sameDay(tonightProblems({ ...base, status: 'closed-tonight', sources: [{ url: 'https://example.org', checked: '2026-12-14' }] }, now)));
});
test('not announced does not need one', () => {
  assert.ok(!sameDay(tonightProblems({ ...base, status: 'not-announced', sources: [{ url: 'https://example.org', checked: '2026-12-01' }] }, now)));
});
