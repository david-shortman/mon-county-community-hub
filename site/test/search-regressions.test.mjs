// Site search regressions from the December 7 design review (#2225), run on
// the real Pagefind index in dist/ with the same `find` the search page uses.
// Skipped before the first build.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { find } from '../src/lib/search-plan.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const pagefindDir = path.join(here, '..', 'dist', 'pagefind');
const built = fs.existsSync(path.join(pagefindDir, 'pagefind.js'));
const route = (d) => String(d.url).replace(/index\.html$/, '');

let pf;
async function load() {
  if (pf) return pf;
  const realFetch = globalThis.fetch;
  globalThis.fetch = async (url, opts) => (String(url).startsWith('file:') ? new Response(fs.readFileSync(fileURLToPath(String(url)))) : realFetch(url, opts));
  pf = await import(pathToFileURL(path.join(pagefindDir, 'pagefind.js')).href);
  await pf.options({ basePath: pathToFileURL(pagefindDir + '/').href, baseUrl: '/' });
  await pf.init();
  return pf;
}
const opts = { skip: !built && 'no build yet' };

test('a nonsense word finds nothing, so the no-results help shows', opts, async () => {
  const found = await find(await load(), 'xqzvv');
  assert.equal(found.items.length, 0);
  assert.equal(found.total, 0);
});

test('a broad word reports every page that matched, not the 10 shown', opts, async () => {
  const found = await find(await load(), 'food');
  assert.ok(found.total > 10, `total was ${found.total}`);
  assert.ok(found.items.length > 10, 'more than 10 results are returned for "Show more"');
});

test('snap and food stamps put the SNAP page first', opts, async () => {
  for (const q of ['snap', 'food stamps']) {
    const found = await find(await load(), q);
    assert.equal(route(found.items[0]), '/snap/', q);
  }
});

test('snippets keep a space between a choice and its hint', opts, async () => {
  const found = await find(await load(), 'free food dates');
  const food = found.items.find((d) => route(d) === '/help/food/');
  assert.ok(food, '/help/food/ is found');
  assert.ok(!/Today or this weekFree/.test(food.content), 'label and hint run together');
});
