// Danger phrases in the site search: people rarely type "suicide" or
// "domestic violence". They say what is happening. A miss here fails the build.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { crisis, hush, find, inlineSource } from '../src/lib/search-plan.mjs';

const cases = JSON.parse(readFileSync(new URL('./fixtures/search-danger.json', import.meta.url), 'utf8'));
const PAGE = { suicide: '/mental-health/', violence: '/life-events/leaving-an-unsafe-home/', overdose: '/drugs-and-alcohol/' };
const WORDS = { '/mental-health/': 'mental health', '/life-events/leaving-an-unsafe-home/': 'unsafe home', '/drugs-and-alcohol/': 'narcan' };
const pf = { search: async (q) => ({ results: Object.entries(WORDS).filter(([, w]) => w === q).map(([url]) => ({ id: url, data: async () => ({ url, meta: {} }) })) }) };

test('every danger phrase shows the crisis box and puts the right page first', async () => {
  const bad = [];
  for (const c of cases.filter((x) => x.kind !== 'none')) {
    if (!crisis(c.q)) { bad.push(`no crisis box: ${c.q}`); continue; }
    const first = (await find(pf, c.q)).items[0]?.url;
    if (first !== PAGE[c.kind]) bad.push(`${c.kind} got ${first}: ${c.q}`);
  }
  assert.deepEqual(bad, []);
});

test('look-alikes do not set it off', () => {
  assert.deepEqual(cases.filter((x) => x.kind === 'none' && crisis(x.q)).map((x) => x.q), []);
});

test('words about being hurt by someone are taken out of the address', () => {
  assert.equal(hush('he hits me'), true);
  assert.equal(hush('my heat got shut off'), false);
});

test('the copy in the page has the same phrases', () => {
  const SearchPlan = new Function(`${inlineSource()}; return SearchPlan;`)();
  for (const c of cases) assert.equal(SearchPlan.crisis(c.q), crisis(c.q), c.q);
});
