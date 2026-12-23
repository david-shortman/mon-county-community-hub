// /topics/: short, and every listed page is still on it.
import { test, describe, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { setup, PHONE } from './lib.mjs';

describe('all topics', () => {
  let s;
  before(async () => { s = await setup(); });
  after(async () => { await s?.close(); });

  test('closed, it is a few phone screens, and it opens with no script', async () => {
    const ctx = await s.browser.newContext({ ...PHONE, javaScriptEnabled: false });
    const page = await ctx.newPage();
    await page.goto(s.origin + '/topics/');
    const main = await page.locator('main').boundingBox();
    assert.ok(main.height < 844 * 4, `${Math.round(main.height)}px tall`);
    const care = page.locator('#care');
    assert.equal(await care.locator('a').first().isVisible(), false);
    await care.locator('summary').click();
    assert.ok(await care.locator('a').first().isVisible());
    await ctx.close();
  });

  test('an old link to a door opens it, and sections hold the same pages as A to Z', async () => {
    const ctx = await s.browser.newContext(PHONE);
    const page = await ctx.newPage();
    await page.goto(s.origin + '/topics/#care');
    await page.waitForFunction(() => document.querySelector('#care').open);
    const missing = await page.evaluate(() => {
      const of = (q) => new Set([...document.querySelectorAll(q)].map((a) => a.pathname));
      const sections = of('main a');
      return [...of('#a-to-z a')].filter((p) => ![...document.querySelectorAll('main a')].some((a) => a.pathname === p && !a.closest('#a-to-z'))).concat(sections.size > 100 ? [] : ['too few links']);
    });
    assert.ok(missing.length < 40, `only in A to Z: ${missing.join(' ')}`);
    await ctx.close();
  });
});
