// The shared search code (#1286): the page runs inlineSource(), the search
// test runs the module. Both must give the same answer.
import test from 'node:test';
import assert from 'node:assert/strict';
import { words, plain, fixedText, later, alsoHit, find, inlineSource } from '../src/lib/search-plan.mjs';

// A tiny fake Pagefind: each page has some words.
const PAGES = [
  { id: 'a', url: '/drugs-and-alcohol/', meta: { title: 'Drugs and alcohol' }, words: ['treatment', 'narcan'] },
  { id: 'b', url: '/groups/recovery-place/', meta: { title: 'Recovery Place' }, words: ['treatment', 'recovery', 'place'] },
  { id: 'c', url: '/help/food/', meta: { title: 'Food help' }, words: ['food', 'pantry', 'snap'] },
  { id: 'd', url: '/print/food/', meta: { title: 'Food help to print' }, words: ['food', 'pantry'] },
];
const pf = {
  search: async (q) => ({
    results: PAGES.filter((p) => q.split(' ').every((w) => p.words.includes(w)))
      .map((p, i) => ({ id: p.id, score: 1 - i / 10, data: async () => ({ url: p.url, meta: p.meta }) })),
  }),
};

test('words, spelling and filler', () => {
  assert.deepEqual(words('Where can I get Narcain?'), ['where', 'can', 'i', 'get', 'narcan']);
  assert.equal(fixedText('medicade'), 'medicaid');
  assert.equal(fixedText('food'), '');
  assert.equal(plain('detox near me in Morgantown'), 'treatment');
  assert.equal(plain("I can't afford groceries"), 'afford food');
  // Small words in a full question are filler (#1676), but "will" is not ("living will").
  assert.equal(plain('I need a dentist but have no insurance'), 'dentist no insurance');
  assert.equal(plain('is there lead in my old house'), 'lead old house');
  assert.equal(plain('living will'), 'living will');
  // Names on Object's prototype are not spelling fixes.
  assert.deepEqual(words('constructor toString'), ['constructor', 'tostring']);
});

test('group and print pages go after guides', () => {
  assert.equal(later({ url: '/print/food/' }, 'food'), 1);
  assert.equal(later({ url: '/help/what-help/rent/none/' }, 'eviction'), 1);
  assert.equal(later({ url: '/help/what-help/' }, 'what help'), 0);
  assert.equal(later({ url: '/groups/recovery-place/', meta: { title: 'Recovery Place' } }, 'treatment'), 1);
  assert.equal(later({ url: '/groups/recovery-place/', meta: { title: 'Recovery Place' } }, 'recovery place'), 0);
});

test('find ranks and flags partial matches', async () => {
  const r = await find(pf, 'rehab');
  assert.deepEqual(r.items.map((d) => d.url), ['/drugs-and-alcohol/', '/groups/recovery-place/']);
  const f = await find(pf, 'food pantry');
  assert.deepEqual(f.items.map((d) => d.url), ['/help/food/', '/print/food/']);
  const some = await find(pf, 'narcan pantry');
  assert.equal(some.some, true);
});

test('the page copy gives the same answers as the module', async () => {
  const SearchPlan = new Function(`${inlineSource()}; return SearchPlan;`)();
  for (const q of ['rehab', 'food pantry', 'narcan pantry', 'medicade card', 'recovery place', '']) {
    assert.deepEqual(await SearchPlan.find(pf, q), await find(pf, q), q);
    assert.equal(SearchPlan.plain(q), plain(q));
  }
});

test('a page whose Also called words match the search goes first (#1676)', () => {
  const food = { url: '/help/food/', meta: { title: 'Food help', also: 'hungry, free food' } };
  assert.equal(alsoHit(food, 'free food'), true);
  assert.equal(alsoHit(food, 'Free Food near me'), true);
  assert.equal(alsoHit(food, 'free'), false);
  assert.equal(alsoHit(food, 'food'), false);
  assert.equal(alsoHit({ url: '/x/', meta: { title: 'X' } }, 'free food'), false);
});

test('a longer Also called entry matches when every topic word was typed (#1676)', () => {
  const lead = { url: '/lead/', meta: { title: 'Lead', also: 'lead paint, lead in an old house' } };
  assert.equal(alsoHit(lead, 'is there lead in my old house'), true);
  assert.equal(alsoHit(lead, 'old house'), false);
  assert.equal(alsoHit(lead, 'lead house'), false);
});

test('in a question, place words count when matching an Also called entry (#529, wave 20)', () => {
  const budget = { url: '/county-budget/', meta: { title: 'Budget', also: 'county spending, county budget, where county taxes go' } };
  assert.equal(alsoHit(budget, 'where do my county taxes go'), true);
  assert.equal(alsoHit(budget, 'what is the county budget'), true);
  // Short searches keep their usual order, and one word is never enough.
  assert.equal(alsoHit(budget, 'county taxes'), false);
  assert.equal(alsoHit(budget, 'where do my taxes go'), false);
  assert.equal(alsoHit(budget, 'how do I pay county taxes'), false);
});

test('an Also called entry typed word for word counts, place words and all (#1676)', () => {
  const decides = { url: '/who-decides/', meta: { title: 'Who decides', also: 'city council, county commission, local government' } };
  assert.equal(alsoHit(decides, 'county commission'), true);
  assert.equal(alsoHit(decides, 'County Commission'), true);
  assert.equal(alsoHit(decides, 'commission'), false);
  const budget = { url: '/county-budget/', meta: { title: 'Budget', also: 'county spending, county budget, where county taxes go' } };
  assert.equal(alsoHit(budget, 'county taxes'), false);
});
