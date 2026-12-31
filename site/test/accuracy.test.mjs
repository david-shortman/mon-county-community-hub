import test from 'node:test';
import assert from 'node:assert/strict';
import { fullClaims, pool, draw, range, listingResult, summarize, drawProblems, PUBLISH_AT } from '../src/lib/accuracy.mjs';

const items = Array.from({ length: 200 }, (_, i) => ({ file: `resources/r${i}.yaml`, claims: [{ field: 'Phone', claim: '1' }] }));
const L = (...r) => ({ file: 'x', claims: r.map((result) => ({ field: 'Phone', claim: '1', result })) });

test('the pool covers every kind of listing, and claims carry no links', () => {
  const p = pool();
  for (const d of ['orgs', 'resources', 'calendar', 'places', 'secondhand']) assert.ok(p.some((r) => r.file.startsWith(`${d}/`)), d);
  assert.ok(p.every((r) => r.claims.length && !JSON.stringify(r.claims).includes('http')));
});

test('options, notes and what to bring are checked too', () => {
  const c = fullClaims({ _file: 'resources/x.yaml', title: 'X', cost: 'free', options: ['Call first.', 'See https://a.org now'], notes: ['Closed Fridays.'] }).claims;
  assert.deepEqual(c.map((x) => x.field), ['Cost', 'Options', 'Notes']);
  assert.equal(c[1].claim, '(1) Call first. (2) See [link removed] now');
});

test('the date alone decides the sample', () => {
  assert.deepEqual(draw(items, '2027-01-04'), draw([...items].reverse(), '2027-01-04'));
  assert.notDeepEqual(draw(items, '2027-01-04'), draw(items, '2027-01-11'));
});

test('every listing has about the same chance', () => {
  const n = new Map();
  for (let d = 0; d < 2000; d++) for (const r of draw(items, `d${d}`, 20)) n.set(r.file, (n.get(r.file) ?? 0) + 1);
  const c = [...n.values()];
  assert.equal(c.length, 200);
  assert.ok(Math.min(...c) > 140 && Math.max(...c) < 260, `${Math.min(...c)} to ${Math.max(...c)}, expected about 200`);
});

test('the likely range matches known values', () => {
  assert.deepEqual(range(3, 60), { low: 2, high: 14 });
  assert.deepEqual(range(0, 60), { low: 0, high: 6 });
  assert.equal(range(0, 0), null);
});

test('one bad fact makes a listing a miss; an unread one is never counted as right', () => {
  assert.equal(listingResult(L('matches', 'wrong')), 'miss');
  assert.equal(listingResult(L('could-not-check', 'not-backed-up')), 'miss');
  assert.equal(listingResult(L('matches', 'could-not-check')), 'could-not-check');
  assert.equal(listingResult(L('matches', null)), 'open');
  const s = summarize([{ listings: [L('matches'), L('wrong'), L('could-not-check'), L(null)] }]);
  assert.deepEqual([s.checked, s.misses, s.couldNotCheck, s.open, s.ready], [2, 1, 1, 1, false]);
  assert.equal(summarize([{ practice: true, listings: [L('wrong')] }]).checked, 0, 'practice never counts');
  assert.ok(summarize([{ listings: Array.from({ length: PUBLISH_AT }, () => L('matches')) }]).ready);
});

test('a match that could mislead is counted on its own, not as a miss', () => {
  const l = L('matches', 'matches'); l.claims[0].could_mislead = true;
  const s = summarize([{ listings: [l, L('matches')] }]);
  assert.deepEqual([s.misses, s.couldMislead, s.checked], [0, 1, 2]);
});

test('a miss needs a second look, a note and a date', () => {
  const d = { _file: 'accuracy/x.yaml', date: '2027-01-04', pool_size: 9, listings: [{ file: 'x', claims: [{ field: 'Phone', claim: '1', result: 'wrong', url: 'https://a.org', checked: '2027-01-04' }] }] };
  assert.match(drawProblems(d).join(), /needs a note/);
  assert.match(drawProblems(d).join(), /second_look/);
  Object.assign(d.listings[0].claims[0], { note: 'New number.', second_look: 'agrees' });
  assert.deepEqual(drawProblems(d), []);
});
