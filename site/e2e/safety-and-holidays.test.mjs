// Safety pages never offer to share themselves, and nothing says "Open now"
// or "Open today" on a holiday (lib/holidays.mjs).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { serve, launch, DIST } from './lib.mjs';

test('no page with Quick exit has a Share this box', () => {
  const pages = fs.readdirSync(DIST, { recursive: true }).filter((f) => path.basename(f) === 'index.html');
  const safety = pages.filter((f) => fs.readFileSync(path.join(DIST, f), 'utf8').includes('id="quick-exit"'));
  assert.ok(safety.some((f) => f.includes('leaving-an-unsafe-home')), 'found the safety pages');
  for (const f of safety) assert.ok(!/>\s*Share this\s*</.test(fs.readFileSync(path.join(DIST, f), 'utf8')), `${f} has a Share this box`);
});

test('on Christmas Day nothing says a place is open', async () => {
  const s = await serve();
  const b = await launch();
  try {
    const page = await (await b.newContext({ viewport: { width: 390, height: 844 } })).newPage();
    await page.clock.setFixedTime(new Date('2026-12-25T17:00:00Z'));
    for (const u of ['/vote/', '/drivers-license/', '/recycling/']) {
      await page.goto(s.origin + u);
      const badge = page.locator('.open-badge:not([hidden])').first();
      await badge.waitFor();
      assert.match(await badge.innerText(), /Christmas Day/, u);
    }
    await page.goto(`${s.origin}/help/food/by-day/`);
    await page.locator('#today:not([hidden])').waitFor();
    assert.match(await page.innerText('#today-h'), /Christmas Day\. Call before you go/);
    await page.goto(`${s.origin}/behind-on-rent/`);
    await page.locator('#after-hours:not([hidden])').waitFor();
    assert.match(await page.innerText('#after-hours-h'), /Christmas Day/);
  } finally { await b.close(); s.close?.(); s.server?.close(); }
});
