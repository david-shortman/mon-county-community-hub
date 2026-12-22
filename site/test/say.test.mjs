// Sentence search (src/lib/say.mjs, content/say/).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import YAML from 'yaml';
import { makeSay, blendSay, inlineSay } from '../src/lib/say.mjs';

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
