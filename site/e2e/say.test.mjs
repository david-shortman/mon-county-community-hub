// Sentence search on the real search page, on a phone made 6 times slower.
import { test, describe, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { setup, PHONE } from './lib.mjs';

describe('sentence search', () => {
  let s;
  before(async () => { s = await setup(); });
  after(async () => { await s?.close(); });
  async function search(q, { block = false } = {}) {
    const ctx = await s.browser.newContext(PHONE);
    if (block) await ctx.route('**/search-sentences.json', (r) => r.abort());
    const page = await ctx.newPage();
    const cdp = await ctx.newCDPSession(page);
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 6 });
    const asked = [];
    page.on('request', (r) => { if (/search-sentences/.test(r.url())) asked.push(r.url()); });
    await page.goto(`${s.origin}/search/`);
    const early = asked.length;
    await page.fill('#search-q', q);
    const t = Date.now();
    await page.press('#search-q', 'Enter');
    await page.locator('#search-results li').first().waitFor();
    const first = Date.now() - t;
    const work = await page.evaluate(async (words) => {
      const d = await fetch('/search-sentences.json').then((r) => r.json()).catch(() => null);
      if (!d) return null;
      const a = performance.now(); const say = Say.make(d); const b = performance.now(); say.find(words); return { setup: b - a, search: performance.now() - b };
    }, q);
    const links = await page.locator('#search-results a').evaluateAll((as) => as.map((a) => a.getAttribute('href')));
    await ctx.close();
    return { links, first, work, early };
  }
  test('messy sentences find the right page', async () => {
    for (const [q, want] of [['we dont have enough to eat til payday', '/help/food/'], ['landlord wont fix the furnace', '/renting/'], ['my dad died what do i do', '/when-someone-dies/']]) {
      const r = await search(q);
      assert.ok(r.links.slice(0, 3).some((u) => u.includes(want)), `${q}: ${r.links.slice(0, 3)}`);
    }
  });
  test('it is quick on a slow phone, and loads only when someone searches', async (t) => {
    const r = await search('i got a shutoff notice');
    t.diagnostic(`first results ${r.first} ms, setup ${r.work.setup.toFixed(0)} ms, each search ${r.work.search.toFixed(0)} ms`);
    assert.equal(r.early, 0, 'nothing loads before a search');
    assert.ok(r.work.setup < 1000 && r.work.search < 300, JSON.stringify(r.work));
  });
  test('a clear answer does not wait for the word search, and does not move when it arrives', async () => {
    const ctx = await s.browser.newContext({ ...PHONE, serviceWorkers: 'block' });
    let release;
    const held = new Promise((ok) => { release = ok; });
    await ctx.route('**/pagefind/pagefind.js', async (r) => { await held; await r.continue(); });
    const page = await ctx.newPage();
    await page.goto(`${s.origin}/search/#q=${encodeURIComponent('i got a shutoff notice from mon power')}`);
    const links = () => page.locator('#search-results a').evaluateAll((as) => as.map((a) => a.getAttribute('href')));
    await page.locator('#search-results li').first().waitFor();
    const early = await links();
    assert.match(early[0], /utility-bills/);
    release();
    await page.waitForFunction((n) => document.querySelectorAll('#search-results li').length > n, early.length);
    assert.deepEqual((await links()).slice(0, early.length), early);
    assert.equal(new Set(await links()).size, (await links()).length);
    await ctx.close();
  });
  test('indirect words about being hurt stay out of the address too', async () => {
    const ctx = await s.browser.newContext(PHONE);
    const page = await ctx.newPage();
    const urls = [];
    page.on('framenavigated', (f) => urls.push(f.url()));
    await page.goto(`${s.origin}/`);
    const box = page.locator('form[data-hash-search] input[name="q"]').first();
    await box.fill('how do i get out safely with my kids before he gets home'); await box.press('Enter');
    await page.locator('#search-results li').first().waitFor();
    await page.waitForTimeout(500);
    assert.match(await page.locator('#search-results a').first().getAttribute('href'), /unsafe-home|protective-orders/);
    assert.deepEqual([...urls, page.url()].filter((u) => /safely/.test(u)), []);
    await ctx.close();
  });
  test('clearing the box stops an older search', async () => {
    const ctx = await s.browser.newContext({ ...PHONE, serviceWorkers: 'block' });
    let release;
    const held = new Promise((ok) => { release = ok; });
    await ctx.route('**/pagefind/pagefind.js', async (r) => { await held; await r.continue(); });
    const page = await ctx.newPage();
    await page.goto(`${s.origin}/search/`);
    const box = page.locator('#search-q');
    await box.fill('he hits me'); await box.press('Enter');
    await page.locator('#search-results li').first().waitFor();
    await box.fill(''); await box.press('Enter');
    release();
    await page.waitForTimeout(1500);
    assert.equal(await page.locator('#search-results li').count(), 0);
    assert.equal((await page.locator('#search-status').innerText()).trim(), '');
    await ctx.close();
  });
  test('Show more adds results below, moves nothing, and lands on the first new one', async () => {
    const ctx = await s.browser.newContext(PHONE);
    const page = await ctx.newPage();
    await page.goto(`${s.origin}/search/#q=food`);
    const more = page.locator('#search-more');
    await more.waitFor();
    const links = () => page.locator('#search-results a').evaluateAll((as) => as.map((a) => a.getAttribute('href')));
    const before = await links();
    assert.equal(before.length, 10);
    await more.click();
    const after = await links();
    assert.ok(after.length > 10);
    assert.deepEqual(after.slice(0, 10), before);
    assert.equal(new Set(after).size, after.length);
    assert.equal(await page.evaluate(() => document.activeElement.getAttribute('href')), after[10]);
    // A new search starts over.
    await page.fill('#search-q', 'xqzvv'); await page.press('#search-q', 'Enter');
    await page.waitForFunction(() => /No pages match/.test(document.querySelector('#search-status').textContent));
    assert.equal(await more.isVisible(), false);
    assert.equal(await page.locator('#search-results li').count(), 0);
    assert.ok(await page.locator('#search-crisis a[href="tel:988"]').isVisible());
    await ctx.close();
  });
  test('without the sentences, the word search still works', async () => {
    assert.ok((await search('food pantry', { block: true })).links.length > 0);
  });
});
