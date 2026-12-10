// IndexNow (#2230): after a deploy, tell Bing and other IndexNow search
// engines which pages are new or changed, so they crawl them soon.
// Free and needs no account: the key below is public by design, and the
// same key sits in public/<key>.txt so the engines can check we own the site.
export const INDEXNOW_KEY = 'b78c09cfadf03dbed21091e2616e3c69';
export const HOST = 'everythingmorgantown.org';
export const ENDPOINT = 'https://api.indexnow.org/indexnow';
export const MAX_URLS = 10000; // the protocol's limit per request

// [{ loc, lastmod }] from one sitemap file (urlset), or the child sitemap
// addresses from a sitemap index.
export function parseSitemap(xml) {
  const urls = [];
  for (const m of String(xml).matchAll(/<url>([\s\S]*?)<\/url>/g)) {
    const loc = m[1].match(/<loc>([^<]+)<\/loc>/)?.[1]?.trim();
    const lastmod = m[1].match(/<lastmod>([^<]+)<\/lastmod>/)?.[1]?.trim() ?? null;
    if (loc) urls.push({ loc, lastmod });
  }
  return urls;
}

export function parseSitemapIndex(xml) {
  return [...String(xml).matchAll(/<sitemap>[\s\S]*?<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
}

// Pages in the new sitemap that the live one lacks, or whose last-changed
// date moved. A page's last-changed date is the newest "Checked" date it
// shows, so a re-checked or corrected page counts as changed.
export function changedUrls(next, live) {
  const before = new Map(live.map((u) => [u.loc, u.lastmod]));
  return next
    .filter((u) => !before.has(u.loc) || before.get(u.loc) !== u.lastmod)
    .map((u) => u.loc)
    .filter((loc) => new URL(loc).hostname === HOST)
    .slice(0, MAX_URLS);
}

export function payload(urlList) {
  return { host: HOST, key: INDEXNOW_KEY, keyLocation: `https://${HOST}/${INDEXNOW_KEY}.txt`, urlList };
}
