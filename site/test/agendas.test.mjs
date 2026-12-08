// Checks for the agenda guide rules (#529): the word check catches judging
// words and em dashes, and the real guide files pass.
import test from 'node:test';
import assert from 'node:assert/strict';
import { agendaProblems, decidedProblems, matterProblems, stepsForMatter, wordProblems, clock, itemsForTopic, actionsForTopic } from '../src/lib/agendas.mjs';

const guide = (items, extra = {}) => ({
  _file: 'agendas/x.yaml', slug: 'x', body: 'city-council', meeting: 'Regular meeting', date: '2026-11-10', time: '19:00',
  place: 'Council Chambers', watch: 'YouTube', agenda_url: 'https://example.gov/a', read: '2026-11-06',
  sources: [{ url: 'https://example.gov/a', checked: '2026-11-06' }], items, ...extra,
});
const item = (line, kind = 'vote') => ({ number: '1', title: 'An Ordinance', kind, line });

test('the real guide files pass', () => assert.deepEqual(agendaProblems(), []));
test('a plain line passes', () => assert.deepEqual(agendaProblems([guide([item('A vote on a contract for paving.')])]), []));
test('judging words fail', () => {
  for (const line of ['A controversial vote on paving.', 'This should pass.', 'A costly contract.', 'Supporters want this.', 'It will pass.']) {
    assert.ok(agendaProblems([guide([item(line)])]).some((p) => /judging word/.test(p)), line);
  }
});
test('em dashes fail', () => assert.ok(wordProblems('A vote — on paving').length));
test('unknown kinds and missing agenda source fail', () => {
  assert.ok(agendaProblems([guide([item('A vote.', 'hot-topic')])]).some((p) => /kind must be/.test(p)));
  assert.ok(agendaProblems([guide([item('A vote.')], { sources: [{ url: 'https://example.gov/other', checked: '2026-11-06' }] })]).some((p) => /agenda_url/.test(p)));
});
test('clock reads like the rest of the site', () => {
  assert.equal(clock('19:00'), '7 p.m.');
  assert.equal(clock('10:00'), '10 a.m.');
  assert.equal(clock('17:30'), '5:30 p.m.');
});

// Topic tags (#2084): only ids from the fixed list, no repeats, never empty.
test('topics on the list pass', () => assert.deepEqual(agendaProblems([guide([{ ...item('A vote on a sewer bid.'), topics: ['utilities', 'contracts'] }])]), []));
test('a topic off the list fails', () => assert.match(agendaProblems([guide([{ ...item('A vote.'), topics: ['wasteful-spending'] }])]).join(), /not on the list/));
test('an empty or repeated topic list fails', () => {
  assert.match(agendaProblems([guide([{ ...item('A vote.'), topics: [] }])]).join(), /topics must be a list/);
  assert.match(agendaProblems([guide([{ ...item('A vote.'), topics: ['parks', 'parks'] }])]).join(), /listed twice/);
});
test('itemsForTopic lists newest meeting first, agenda order within one', () => {
  const a = guide([{ ...item('A.'), number: '1', topics: ['parks'] }, { ...item('B.'), number: '2' }, { ...item('C.'), number: '3', topics: ['parks'] }], { slug: 'a', date: '2026-11-01' });
  const b = guide([{ ...item('D.'), number: '1', topics: ['parks'] }], { slug: 'b', date: '2026-12-01' });
  assert.deepEqual(itemsForTopic('parks', [a, b]).map((r) => `${r.g.slug}${r.it.number}`), ['b1', 'a1', 'a3']);
  assert.deepEqual(itemsForTopic('health', [a, b]), []);
});

// Topics on minutes actions (#2084).
test('the real minutes files pass', () => assert.deepEqual(decidedProblems(), []));
test('a minutes action topic off the list fails', () => {
  const r = { _file: 'minutes/mub-2026-11-01.yaml', slug: 'mub-2026-11-01', body: 'mub', meeting: 'Regular meeting', date: '2026-11-01', minutes_url: 'https://example.gov/m', minutes_status: 'Approved', read: '2026-11-20', sources: [{ url: 'https://example.gov/m', checked: '2026-11-20' }], actions: [{ motion: 'to approve', topics: ['sewer'] }] };
  assert.match(decidedProblems([r]).join(), /not on the list/);
  assert.deepEqual(decidedProblems([{ ...r, actions: [{ motion: 'to approve', topics: ['utilities'] }] }]), []);
});
test('actionsForTopic keeps record order, actions in minutes order', () => {
  const a = { slug: 'a', actions: [{ motion: '1', topics: ['parks'] }, { motion: '2' }, { motion: '3', topics: ['parks'] }] };
  const b = { slug: 'b', actions: [{ motion: '4', topics: ['parks'] }] };
  assert.deepEqual(actionsForTopic('parks', [b, a]).map((x) => x.a.motion), ['4', '1', '3']);
});

// Matters followed across meetings (#2084, step 3).
test('the real matter files and links pass', () => assert.deepEqual(matterProblems(), []));
test('a matter link fails unless the record uses a match word, and needs two records', () => {
  const m = { _file: 'matters/oak.yaml', slug: 'oak', name: 'Oak Street paving', line: 'A paving project.', match: ['Oak Street'] };
  const g1 = guide([{ ...item('A vote on paving Oak Street.'), matters: ['oak'] }], { _file: 'agendas/a.yaml' });
  const g2 = guide([{ ...item('A vote on a contract.'), matters: ['oak'] }], { _file: 'agendas/b.yaml' });
  assert.match(matterProblems([m], [g1, g2], []).join(), /none of its match words/);
  assert.match(matterProblems([m], [g1], []).join(), /at least two linked records/);
  const g3 = guide([{ ...item('Oak Street bids are opened.'), matters: ['oak'] }], { _file: 'agendas/c.yaml' });
  assert.deepEqual(matterProblems([m], [g1, g3], []), []);
  assert.match(matterProblems([m], [guide([{ ...item('Oak Street.'), matters: ['elm'] }]), g1, g3], []).join(), /no matter file/);
});
test('stepsForMatter is oldest first, agenda before minutes on the same day', () => {
  const g = guide([{ ...item('Oak Street.'), matters: ['oak'] }], { slug: 'g', date: '2026-11-04' });
  const r1 = { slug: 'r1', body: 'mub', date: '2026-11-04', actions: [{ motion: 'Oak Street', matters: ['oak'] }] };
  const r0 = { slug: 'r0', body: 'mub', date: '2026-10-01', actions: [{ motion: 'Oak Street', matters: ['oak'] }] };
  assert.deepEqual(stepsForMatter('oak', [g], [r1, r0]).map((s) => `${s.date}${s.type[0]}`), ['2026-10-01d', '2026-11-04a', '2026-11-04d']);
});
