// Sorting open issues and PRs into the 8 initiatives (switch-over step 4).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { INITIATIVES, NAMED, classify } from '../src/lib/initiatives.mjs';

test('there are 8 initiatives with unique titles', () => {
  assert.equal(INITIATIVES.length, 8);
  assert.equal(new Set(INITIATIVES.map((i) => i.title)).size, 8);
  for (const key of Object.values(NAMED)) assert.ok(INITIATIVES.some((i) => i.key === key), key);
});

test('items the decision names go where it says', () => {
  assert.equal(classify({ number: 89, title: 'anything' }), 'found');
  assert.equal(classify({ number: 2041, title: 'Topics explorer checks' }), 'explore');
  assert.equal(classify({ number: 2084, title: 'Turn meeting records into derived information' }), 'gov');
});

test('legal holds are paused, not filed', () => {
  assert.equal(classify({ number: 400, title: 'I got a notice pages: eviction', labels: ['hold: legal'] }), null);
});

test('rules sort by label first, then title', () => {
  assert.equal(classify({ number: 1, title: 'Shelter hours', labels: ['needs-verification'] }), 'facts');
  assert.equal(classify({ number: 2, title: 'Agenda guide: County Commission December 9' }), 'gov');
  assert.equal(classify({ number: 3, title: 'Chronicle: week three dispatch' }), 'voice');
  assert.equal(classify({ number: 4, title: 'Shorten long page titles and descriptions for search results' }), 'found');
  assert.equal(classify({ number: 5, title: 'Help paying for child care: CCRC and the state subsidy' }), 'month');
  assert.equal(classify({ number: 6, title: 'Area printouts made from the data' }), 'explore');
  assert.equal(classify({ number: 7, title: 'Week 4 retro', labels: ['type:process'] }), 'upkeep');
  assert.equal(classify({ number: 8, title: 'Something nobody planned' }), null);
});

test('common unsorted kinds have a home', () => {
  assert.equal(classify({ number: 9, title: 'After you apply: name the manual before quoting it' }), 'month');
  assert.equal(classify({ number: 10, title: 'Interest chips on /topics/' }), 'explore');
  assert.equal(classify({ number: 11, title: 'Weekly checklist, community centers (week of November 23)' }), 'upkeep');
  assert.equal(classify({ number: 12, title: 'VA org: re-read with proof' }), 'facts');
});

test('word parts do not match by accident', () => {
  assert.notEqual(classify({ number: 13, title: 'Small business: loans and hiring' }), 'explore');
  assert.notEqual(classify({ number: 14, title: 'One npm workspace at the root' }), 'month');
  assert.notEqual(classify({ number: 15, title: 'Plain language pass on the guides' }), 'explore');
});
