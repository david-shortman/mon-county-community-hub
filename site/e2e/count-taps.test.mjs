// Tap counts (src/lib/count-taps.mjs): what is sent, and what never is. The
// real counter is swapped for a stand-in with the same url() and filter(), so
// nothing leaves the test.
import { test, describe, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { setup, pages, html, PHONE } from './lib.mjs';

const FAKE = `window.goatcounter = {
  filter: function () { return false; },
  count: function () {},
  url: function (v) { return 'https://counter.test/count?p=' + encodeURIComponent(v.path) + '&t=' + encodeURIComponent(v.title) + '&r=' + encodeURIComponent(v.referrer) + '&e=' + v.event + '&q=' + encodeURIComponent(location.search); }
};
window.__sent = []; navigator.sendBeacon = function (u) { window.__sent.push(u); return true; };`;

describe('tap counts', () => {
  let s;
  before(async () => { s = await setup(); });
  after(async () => { await s?.close(); });

  // Taps every matching link without leaving the page; returns what was sent.
  async function tapAll(path, selector) {
    const ctx = await s.browser.newContext(PHONE);
    await ctx.route('**/count.js', (r) => r.fulfill({ contentType: 'text/javascript', body: FAKE }));
    const page = await ctx.newPage();
    await page.goto(s.origin + path);
    await page.waitForFunction(() => window.__sent);
    const n = await page.evaluate((sel) => {
      document.addEventListener('click', (e) => e.preventDefault());
      const els = [...document.querySelectorAll(sel)];
      els.forEach((el) => el.click());
      return els.length;
    }, selector);
    const sent = await page.evaluate(() => window.__sent);
    await ctx.close();
    return { n, sent };
  }
  const names = (r) => [...new Set(r.sent.map((u) => new URL(u).searchParams.get('p')))].sort();

  test('a call and a website tap are counted by kind and part of the site', async () => {
    const r = await tapAll('/utility-bills/', '#main a[href^="tel:"], #main .actions a[href^="http"]');
    assert.ok(names(r).includes('call-this-month'), names(r).join());
    assert.ok(names(r).includes('website-this-month'), names(r).join());
  });

  test('nothing sent names the page, the link, the number or a pick', async () => {
    const r = await tapAll('/money/?pick=rent', '#main a, #main button');
    assert.ok(r.sent.length > 0);
    for (const u of r.sent) {
      const q = new URL(u).searchParams;
      assert.match(q.get('p'), /^(call|text|directions|calendar|website|print|share)-[a-z-]+$/);
      assert.equal(q.get('r'), '');
      assert.deepEqual([...q.keys()].sort(), ['e', 'p', 'r', 't']);
      assert.doesNotMatch(u, /rent|pick|tel|\d{3}/);
    }
  });

  test('911, 988 and other links on this site are not counted', async () => {
    const r = await tapAll('/', '#main a[href="tel:911"], #main a[href="tel:988"], #main a[href="sms:988"], #main a[href^="/"]:not([href$=".ics"])');
    assert.ok(r.n > 3);
    assert.deepEqual(r.sent, []);
  });

  test('no page with the crisis strip has the script', () => {
    const crisis = pages().filter((p) => /class="crisis-strip"/.test(html(p)));
    assert.ok(crisis.length >= 7, `${crisis.length} crisis pages`);
    for (const p of crisis) assert.doesNotMatch(html(p), /goatcounter;|kindOf/, p);
    assert.match(html('/utility-bills/'), /kindOf/);
  });

  test('domestic and sexual violence services are never counted, on any page', async () => {
    const sel = 'a[href*="3042925100"], a[href*="rdvic.org"], a[href*="fris.org"], a[href*="thehotline.org"], #rdvic-hotline a, #rdvic-court-advocacy a, #wv-personal-safety-order a, #wv-domestic-violence-protective-order a';
    const where = pages().filter((p) => /3042925100|rdvic|fris\.org|thehotline|wv-personal-safety-order|wv-domestic-violence-protective/.test(html(p)) && /kindOf/.test(html(p)));
    let tapped = 0;
    // Six pages at a time, to keep the test quick.
    for (let i = 0; i < where.length; i += 6) {
      await Promise.all(where.slice(i, i + 6).map(async (p) => { const r = await tapAll(p, sel); tapped += r.n; assert.deepEqual(r.sent, [], p); }));
    }
    assert.ok(tapped > 0, 'found some to tap');
  });
});
