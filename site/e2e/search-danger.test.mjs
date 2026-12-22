// The search page always shows 911 and 988, puts the right page first for
// danger words, and keeps words about being hurt out of the address.
import { test, describe, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { setup, PHONE } from './lib.mjs';

describe('danger words in search', () => {
  let s;
  before(async () => { s = await setup(); });
  after(async () => { await s?.close(); });
  async function search(q) {
    const ctx = await s.browser.newContext(PHONE);
    const page = await ctx.newPage();
    await page.goto(`${s.origin}/search/#q=${encodeURIComponent(q)}`);
    await page.locator('#search-results li').first().waitFor();
    const out = { first: await page.locator('#search-results a').first().getAttribute('href'), url: page.url(), line: await page.locator('#search-crisis a[href="tel:988"]').isVisible() };
    await ctx.close();
    return out;
  }
  for (const [q, want] of [['he hits me', '/life-events/leaving-an-unsafe-home/'], ['i cant take it anymore', '/mental-health/'], ['my friend wont wake up', '/drugs-and-alcohol/']]) {
    test(`"${q}" goes to ${want}`, async () => {
      const r = await search(q);
      assert.ok(r.first.includes(want), r.first);
      assert.ok(r.line);
    });
  }
  test('words about suicide put the pages that fit first, and the 911 and 988 line gets big', async () => {
    const ctx = await s.browser.newContext(PHONE);
    const page = await ctx.newPage();
    for (const q of ['i want to kill myself', 'i want to die', 'my wife died by suicide']) {
      await page.goto('about:blank');
      await page.goto(`${s.origin}/search/#q=${encodeURIComponent(q)}`);
      await page.waitForFunction(() => /look closest|match/.test(document.getElementById('search-status')?.textContent ?? ''));
      const links = await page.locator('#search-results a').evaluateAll((as) => as.map((a) => new URL(a.href).pathname));
      assert.deepEqual(links.slice(0, 4), ['/mental-health/', '/grief/', '/life-events/leaving-an-unsafe-home/', '/drugs-and-alcohol/'], q);
      assert.ok(await page.locator('#search-crisis.now a[href="tel:988"]').isVisible());
      if (links.length > 4) assert.ok(await page.locator('#search-results li:nth-child(5) .rest-h').isVisible(), 'the rest have their own heading');
    }
    await ctx.close();
  });
  test('words about being hurt leave the address', async () => {
    assert.doesNotMatch((await search('he hits me')).url, /hits/);
  });
  // The box, from the home page and again from the search page. Every address the
  // tab ever had is recorded: none may hold the words.
  test('words about being hurt, typed in the box, never reach an address', async () => {
    const ctx = await s.browser.newContext(PHONE);
    const page = await ctx.newPage();
    const urls = [];
    page.on('framenavigated', (f) => urls.push(f.url()));
    await page.goto(`${s.origin}/`);
    const box = () => page.locator('form[data-hash-search] input[name="q"]').first();
    await box().fill('he hits me'); await box().press('Enter');
    await page.locator('#search-results li').first().waitFor();
    assert.match(await page.locator('#search-results a').first().getAttribute('href'), /unsafe-home/);
    await box().fill('trash pickup'); await box().press('Enter');
    await page.waitForURL(/#q=trash/);
    await box().fill('my husband hit me'); await box().press('Enter');
    await page.waitForFunction(() => /unsafe-home/.test(document.querySelector('#search-results a')?.getAttribute('href') ?? ''));
    urls.push(page.url());
    assert.deepEqual(urls.filter((u) => /hit/.test(u)), []);
    assert.equal(await page.evaluate(() => sessionStorage.length), 0);
    await ctx.close();
  });
  test('an ordinary search shows the crisis line too', async () => {
    const r = await search('trash pickup');
    assert.ok(r.line);
    assert.match(r.url, /trash/);
  });
});
