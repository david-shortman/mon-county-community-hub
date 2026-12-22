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
  test('words about being hurt leave the address', async () => {
    assert.doesNotMatch((await search('he hits me')).url, /hits/);
  });
  test('an ordinary search shows the crisis line too', async () => {
    const r = await search('trash pickup');
    assert.ok(r.line);
    assert.match(r.url, /trash/);
  });
});
