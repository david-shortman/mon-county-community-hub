// content/explore-chips.yaml (#2026): every chip points at real, tagged pages,
// never at Help now or a page that names a crisis line. Reads the page source
// files, since the page tags come from Astro frontmatter.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { loadChips, chipProblems } from '../src/lib/explore.mjs';
import { mentionsCrisis } from '../scripts/high-stakes-rules.mjs';

const PAGES = path.join(path.dirname(new URL(import.meta.url).pathname), '../src/pages');
function scanPages() {
  const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
  const map = new Map();
  for (const f of walk(PAGES).filter((f) => f.endsWith('.astro') && !/\[|\/_/.test(f))) {
    const r = f.slice(PAGES.length).replace(/\.astro$/, '').replace(/(^|\/)index$/, '');
    const route = r.endsWith('/') ? r : `${r}/`;
    const src = fs.readFileSync(f, 'utf8');
    const tag = src.match(/export const page\s*=\s*\{([^}]*)\}/);
    map.set(route, { tagged: Boolean(tag), door: tag?.[1].match(/door:\s*['"]([^'"]+)/)?.[1], crisis: mentionsCrisis(src) });
  }
  return map;
}

test('the real chips file has no problems', () => {
  assert.deepEqual(chipProblems(loadChips(), scanPages()), []);
});

test('the real file has 20 chips and a starter list', () => {
  const { chips, starter } = loadChips();
  assert.equal(chips.length, 20);
  assert.ok(starter.length >= 4);
});

test('chipProblems catches each rule', () => {
  const pages = new Map([
    ['/a/', { tagged: true, door: 'living-here' }], ['/b/', { tagged: true, door: 'care' }], ['/c/', { tagged: true, door: 'family' }],
    ['/d/', { tagged: true, door: 'community' }], ['/untagged/', { tagged: false }], ['/now/', { tagged: true, door: 'help-now' }],
    ['/crisis/', { tagged: true, door: 'care', crisis: true }],
  ]);
  const ok = { id: 'ok', name: 'Get outside', pages: ['/a/', '/b/', '/c/', '/d/'] };
  const doc = (chips, starter = ['/a/', '/b/', '/c/', '/d/']) => ({ chips, starter });
  assert.deepEqual(chipProblems(doc([ok]), pages), []);
  const has = (chips, re, starter) => assert.ok(chipProblems(doc(chips, starter), pages).some((p) => re.test(p)), String(re));
  has([ok, ok], /used twice/);
  has([{ ...ok, pages: ['/a/', '/b/', '/c/'] }], /needs 4 to 12/);
  has([{ ...ok, pages: [...ok.pages, '/nope/'] }], /not a page/);
  has([{ ...ok, pages: [...ok.pages, '/untagged/'] }], /no page tag/);
  has([{ ...ok, pages: [...ok.pages, '/now/'] }], /Help now/);
  has([{ ...ok, pages: [...ok.pages, '/crisis/'] }], /crisis line/);
  has([{ ...ok, name: 'A name that is too long' }], /more than 3 words/);
  has([ok], /crisis line/, ['/a/', '/b/', '/c/', '/crisis/']);
});

// The source scan above misses crisis text that comes from components or data,
// like the "Can't wait" box DoorPage puts on /care/ (#2307). So also read each
// chip page as built. Shared furniture is left out first: the crisis strip on
// every page, the "listings may be out of date" notice, and a door page's
// "Rather talk to a person? Call 211" and no-match notes. What is left is the
// page's own text, and it must name no crisis line. The word "crisis" alone
// does not count here ("a home for boys in crisis" names no line).
const LINE = /\b(988|211|911)\b|crisis (line|text|center|hotline|clinic)|898-211|838255|304-292-5100|877-424-3838/i;
const DIST = new URL('../dist/', import.meta.url);
export function ownText(html) {
  const main = html.match(/<main[^>]*>([\s\S]*)<\/main>/)?.[1] ?? html;
  return main
    .replace(/<template[\s\S]*?<\/template>/g, ' ')
    .replace(/<script[\s\S]*?<\/script>/g, ' ')
    .replace(/<p class="crisis-line">[\s\S]*?<\/p>/g, ' ')
    .replace(/<section class="note" aria-labelledby="person-h">[\s\S]*?<\/section>/g, ' ')
    .replace(/<p class="note" id="door-nomatch"[\s\S]*?<\/p>/g, ' ')
    .replace(/<[^>]+>/g, ' ');
}
test('no chip page names a crisis line in its own built text', { skip: !fs.existsSync(DIST) && 'no build yet' }, () => {
  const { chips, starter } = loadChips();
  const paths = [...new Set([...chips.flatMap((c) => c.pages), ...starter])];
  const bad = paths.filter((p) => {
    const f = new URL(`.${p}index.html`, DIST);
    return fs.existsSync(f) && LINE.test(ownText(fs.readFileSync(f, 'utf8')));
  });
  assert.deepEqual(bad, []);
});

test('ownText drops shared furniture but keeps a page\'s own crisis box', () => {
  const strip = '<main><p class="crisis-line">Danger? Call 911.</p><section class="note" aria-labelledby="person-h"><p>Call 211.</p></section><p>Parks and trails.</p></main>';
  assert.equal(LINE.test(ownText(strip)), false);
  assert.equal(LINE.test('A home for boys in crisis.'), false);
  const own = '<main><section class="right-now cant-wait"><p>Call or text 988, any hour.</p></section></main>';
  assert.equal(LINE.test(ownText(own)), true);
});
