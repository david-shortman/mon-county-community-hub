// IndexNow (#2230). Two steps, run by .github/workflows/site.yml:
//   node scripts/indexnow.mjs changed   (before deploy) prints a JSON list of
//     pages that are new or changed compared with the live sitemap.
//   URLS='[...]' node scripts/indexnow.mjs submit   (after deploy) sends them.
//   node scripts/indexnow.mjs live   prints every page in the live sitemap, for a
//     one-time full send: URLS="$(node scripts/indexnow.mjs live)" node scripts/indexnow.mjs submit
// Neither step ever fails the build: a missed ping only means a slower crawl.
import fs from 'node:fs';
import path from 'node:path';
import { parseSitemap, parseSitemapIndex, changedUrls, payload, ENDPOINT, HOST } from '../src/lib/indexnow.mjs';

const here = path.dirname(new URL(import.meta.url).pathname);
const dist = path.join(here, '../dist');

async function liveEntries() {
  const res = await fetch(`https://${HOST}/sitemap-index.xml`);
  if (!res.ok) throw new Error(`live sitemap index: HTTP ${res.status}`);
  const out = [];
  for (const loc of parseSitemapIndex(await res.text())) {
    const r = await fetch(loc);
    if (!r.ok) throw new Error(`${loc}: HTTP ${r.status}`);
    out.push(...parseSitemap(await r.text()));
  }
  return out;
}

function builtEntries() {
  return fs.readdirSync(dist)
    .filter((f) => /^sitemap-\d+\.xml$/.test(f))
    .flatMap((f) => parseSitemap(fs.readFileSync(path.join(dist, f), 'utf8')));
}

const step = process.argv[2];
try {
  if (step === 'changed') {
    let list = [];
    try {
      list = changedUrls(builtEntries(), await liveEntries());
    } catch (e) {
      console.error(`indexnow: could not compare sitemaps, sending nothing: ${e.message}`);
    }
    console.log(JSON.stringify(list));
  } else if (step === 'live') {
    console.log(JSON.stringify(changedUrls(await liveEntries(), [])));
  } else if (step === 'submit') {
    const list = JSON.parse(process.env.URLS || '[]');
    if (!list.length) {
      console.log('indexnow: no new or changed pages');
    } else {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
        body: JSON.stringify(payload(list)),
      });
      const msg = `indexnow: sent ${list.length} pages, HTTP ${res.status}`;
      // 200 and 202 mean accepted. 403 usually means the key file is not live yet.
      if (res.ok) console.log(msg);
      else console.warn(`::warning::${msg} ${(await res.text()).slice(0, 200)}`);
    }
  } else {
    console.error('usage: node scripts/indexnow.mjs changed|live|submit');
    process.exitCode = 2;
  }
} catch (e) {
  console.error(`indexnow: ${e.message}`);
}
