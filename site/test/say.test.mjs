// Sentence search (src/lib/say.mjs, content/say/).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import YAML from 'yaml';
import { makeSay, blendSay, earlySay, addUnder, restOf, countLine, inlineSay } from '../src/lib/say.mjs';

const read = (f) => YAML.parse(fs.readFileSync(new URL(`../../content/say/${f}`, import.meta.url), 'utf8'));
const { pages: ex } = read('sentences.yaml');
const exam = read('exam.yaml');
const say = makeSay({ ex, names: Object.fromEntries(Object.keys(ex).map((p) => [p, p.replace(/\W+/g, ' ')])) });

test('sentences are unique and every page has enough', () => {
  const seen = new Map();
  for (const [p, list] of Object.entries(ex)) {
    assert.ok(list.length >= 15, `${p} has ${list.length}`);
    for (const s of list) { const k = s.toLowerCase(); assert.ok(!seen.has(k), `"${s}" is on ${p} and ${seen.get(k)}`); seen.set(k, p); }
  }
});

test('no exam question was copied into the sentences', () => {
  const plain = (s) => (s.toLowerCase().replace(/[’']/g, '').match(/[a-z0-9]+/g) ?? []).join(' ');
  const known = new Set(Object.values(ex).flat().map(plain));
  assert.deepEqual([...exam.practice, ...exam.final].filter((e) => known.has(plain(e.q))).map((e) => e.q), []);
});

test('the practice half still scores well on sentences alone', () => {
  const list = exam.practice.filter((e) => e.pages.length);
  const hits = list.filter((e) => say.find(e.q).slice(0, 3).some((h) => e.pages.includes(h.page))).length;
  assert.ok(hits / list.length >= 0.8, `${hits} of ${list.length}`);
});

const item = (url) => ({ url, meta: {}, excerpt: '' });
test('a crisis search keeps its order, and the first word result stays in the top 3', () => {
  const found = { crisis: true, some: true, items: [item('/mental-health/'), item('/parks/')] };
  assert.equal(blendSay('i cant take it anymore', found, say.find('i cant take it anymore'))[0].url, '/mental-health/');
  const r = blendSay('how much does the dump cost to use', { some: true, items: [item('/transfer-station-fees/')] }, say.find('how much does the dump cost to use'));
  assert.ok(r.slice(0, 3).some((d) => d.url === '/transfer-station-fees/'));
});

test('no sentences, no change', () => {
  const items = [item('/a/'), item('/b/')];
  assert.deepEqual(blendSay('food pantry', { items }, []), items);
});

test('the copy in the page works on its own', () => {
  const Say = new Function(`${inlineSay()}; return Say;`)();
  assert.equal(Say.make({ ex, names: { '/moving-here/': 'Moving here', '/recycling/': 'Trash' } }).find('we just moved here')[0].page, '/moving-here/');
});

test('a clear sentence shows early, a vague one waits, and a crisis page is always first', () => {
  const go = (q, pin, late) => earlySay(q, say.find(q), pin, say.page, late).map((d) => d.page);
  assert.equal(go('i got a shutoff notice from mon power', null, false)[0], '/utility-bills/');
  assert.deepEqual(go('bus', null, false), []);
  // Even after a long wait, one word or a weak match never shows a guess.
  assert.deepEqual(go('overdose', null, true), []);
  assert.deepEqual(go('purple elephant convention rules', null, true), []);
  assert.equal(go('i smell gas', null, true)[0], '/home-safety/');
  assert.equal(go('he hits me', '/life-events/leaving-an-unsafe-home/', false)[0], '/life-events/leaving-an-unsafe-home/');
});

test('later results go underneath and never repeat', () => {
  assert.deepEqual(addUnder([item('/a/')], [item('/b/'), item('/a/index.html'), item('/c/')]).map((d) => d.url), ['/b/', '/c/']);
});

test('only the first 10 word results mix with the sentences, and the rest wait for Show more', () => {
  const items = Array.from({ length: 15 }, (_, i) => item(`/p${i}/`));
  assert.equal(blendSay('food', { items }, []).length, 10);
  assert.equal(blendSay('suicide', { items, crisis: true }, []).length, 10);
  assert.deepEqual(restOf(items.slice(0, 10), items).map((d) => d.url), ['/p10/', '/p11/', '/p12/', '/p13/', '/p14/']);
});

test('the count is only given when it is true', () => {
  const items = Array.from({ length: 12 }, (_, i) => item(`/p${i}/`));
  const ten = items.slice(0, 10);
  assert.equal(countLine('food', ten, { items, total: 173 }, false), 'Showing 10 of 173 pages that match "food".');
  assert.equal(countLine('wic', ten.slice(0, 1), { items: ten.slice(0, 1), total: 1 }, false), '1 page matches "wic".');
  assert.equal(countLine('bus map', ten, { items, total: 3 }, false), '3 pages match "bus map". The rest have some of your words.');
  // Early answers, partial matches and pages found by sentence get no number.
  for (const [shown, found, early] of [[ten, { items, total: 173 }, true], [ten, { items, total: 12, some: true }, false], [[item('/other/')], { items, total: 12 }, false]]) {
    assert.equal(countLine('x', shown, found, early), 'These pages look closest to "x".');
  }
});
