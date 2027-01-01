import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { astroI18n, sitemapI18n, inUnpublishedLocale } from './src/lib/i18n.mjs';
import { isMoved } from './src/lib/moved.mjs';
import { pruneCssIntegration } from './src/lib/prune-css.mjs';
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

// Served from GitHub Pages at the custom domain everythingmorgantown.org (#89).
export default defineConfig({
  site: 'https://everythingmorgantown.org',
  trailingSlash: 'ignore',
  // Inline the CSS so a phone on a slow connection paints in one request.
  build: { inlineStylesheets: 'always' },
  // Astro 7 drops the space between words when a tag starts on a new line,
  // unless this is true. Keep the spaces our pages were written with.
  compressHTML: true,
  // Keep older phones working. The newer Vite aims at browsers from 2023 on and
  // writes screen-size rules older iPhones (before iOS 16.4) skip, which would
  // drop the phone layout. These are the browsers the site has always built for.
  vite: { build: { target: 'es2020', cssTarget: ['chrome88', 'edge88', 'firefox78', 'safari14'] } },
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
  // Drop inlined CSS a page cannot use (slow phones, wave 8). See the file.
  pruneCssIntegration(),
  // Keep phone numbers in sentences on one line on phones. See the file.
  keepPhonesIntegration()],
});
