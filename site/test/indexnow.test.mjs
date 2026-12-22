import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { parseSitemap, parseSitemapIndex, changedUrls, payload, INDEXNOW_KEY } from '../src/lib/indexnow.mjs';

const xml = (urls) => `<urlset>${urls.map(([l, m]) => `<url><loc>${l}</loc>${m ? `<lastmod>${m}</lastmod>` : ''}</url>`).join('')}</urlset>`;
const H = 'https://everythingmorgantown.org';

test('parses url entries with and without lastmod', () => {
  assert.deepEqual(parseSitemap(xml([[`${H}/`, '2026-11-20T00:00:00.000Z'], [`${H}/about/`]])), [
    { loc: `${H}/`, lastmod: '2026-11-20T00:00:00.000Z' },
    { loc: `${H}/about/`, lastmod: null },
  ]);
});

test('parses a sitemap index', () => {
  assert.deepEqual(parseSitemapIndex(`<sitemapindex><sitemap><loc>${H}/sitemap-0.xml</loc><lastmod>x</lastmod></sitemap></sitemapindex>`), [`${H}/sitemap-0.xml`]);
});

test('sends new pages and pages whose date moved, nothing else', () => {
  const live = [{ loc: `${H}/a/`, lastmod: '1' }, { loc: `${H}/b/`, lastmod: '1' }, { loc: `${H}/c/`, lastmod: null }];
  const next = [{ loc: `${H}/a/`, lastmod: '1' }, { loc: `${H}/b/`, lastmod: '2' }, { loc: `${H}/c/`, lastmod: null }, { loc: `${H}/d/`, lastmod: null }];
  assert.deepEqual(changedUrls(next, live), [`${H}/b/`, `${H}/d/`]);
});

test('never sends another host', () => {
  assert.deepEqual(changedUrls([{ loc: 'https://example.com/x/', lastmod: null }], []), []);
});

test('the key file in public/ matches the key', () => {
  assert.equal(fs.readFileSync(new URL(`../public/${INDEXNOW_KEY}.txt`, import.meta.url), 'utf8'), INDEXNOW_KEY);
  assert.equal(payload([]).keyLocation, `https://everythingmorgantown.org/${INDEXNOW_KEY}.txt`);
});
