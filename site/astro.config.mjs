import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { astroI18n, sitemapI18n, inUnpublishedLocale } from './src/lib/i18n.mjs';
import { isMoved } from './src/lib/moved.mjs';
import { pruneCssIntegration } from './src/lib/prune-css.mjs';
import { inlineCssIntegration } from './src/lib/inline-css.mjs';
import { isUrgentFile } from './src/lib/urgent-pages.mjs';
import { loadDoors } from './src/lib/content.mjs';
import { keepPhonesIntegration } from './src/lib/keep-phones.mjs';
import { newestChecked } from './src/lib/site-meta.mjs';
import fs from 'node:fs';

const DIST = new URL('./dist/', import.meta.url);
// A sitemap entry's last-changed date is the newest "Checked" date its page
// shows (#1044). Pages with no checked date get none, never a made-up one.
function withLastmod(item) {
  const file = new URL(`.${new URL(item.url).pathname.replace(/\/?$/, '/')}index.html`, DIST);
  if (!fs.existsSync(file)) return item;
  const html = fs.readFileSync(file, 'utf8');
  // A blog post's date is the day it went up or its newest correction (#1702).
  const post = html.match(/<time data-lastmod datetime="(\d{4}-\d{2}-\d{2})"/)?.[1];
  const date = post ?? newestChecked(html);
  return date ? { ...item, lastmod: date } : item;
}

// Pages that keep their CSS inline (#2228): urgent pages and pages with the
// crisis strip, the pages the service worker saves in the background (home,
// door pages, Dates), and embeds.
// Every other page shares the cached /_astro/*.css files.
const doors = loadDoors();
const savedPages = new Set(['index.html', ...[...doors.doors.map((d) => d.page), doors.bySlug.dates?.page, doors.bySlug['help-now']?.page]
  .filter(Boolean).map((p) => `${p.replace(/^\/+|\/+$/g, '')}/index.html`.replace(/^\/index\.html$/, 'index.html'))]);
// A page with the crisis strip counts as urgent too (scripts/check-weight.mjs).
const keepCssInline = (where, html) => isUrgentFile(where) || savedPages.has(where) || where.startsWith('embed/') || html.includes('class="crisis-strip"');

// Served from GitHub Pages at the custom domain everythingmorgantown.org (#89).
export default defineConfig({
  site: 'https://everythingmorgantown.org',
  trailingSlash: 'ignore',
  // Shared CSS ships as cached files; a few pages keep it inline (#2228,
  // inlineCssIntegration below). It was 'always', which sent the same 70 KB
  // with every page.
  build: { inlineStylesheets: 'never' },
  // One shared CSS file for the whole site, not one per component.
  vite: { build: { cssCodeSplit: false } },
  // Other languages (#1067, #1083): English stays at the root and never gets
  // a prefix. A language gets /<lang>/ pages only once it is in PUBLISHED in
  // src/lib/i18n.mjs. Until then this is English only and nothing changes.
  i18n: astroI18n(),
  // Printable center flyers (#465) are print copies of a center's page, so
  // they stay out of the sitemap. So are embeds (/embed/<widget>/, small pages
  // other sites show in a frame), pages in a language that is off,
  // and old addresses that only send people on (src/lib/moved.mjs).
  integrations: [sitemap({
    filter: (page) => !page.endsWith('/flyer/') && !/\/embed\/.+/.test(page) && !inUnpublishedLocale(page) && !isMoved(new URL(page).pathname),
    ...(sitemapI18n() ? { i18n: sitemapI18n() } : {}),
    serialize: withLastmod,
  }),
  // Put the CSS back inline on the pages that need it, then drop inlined
  // CSS a page cannot use (slow phones, wave 8). See the files.
  inlineCssIntegration(keepCssInline),
  pruneCssIntegration(),
  // Keep phone numbers in sentences on one line on phones. See the file.
  keepPhonesIntegration()],
});
