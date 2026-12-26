// Shared CSS as one cached file, inline only where it must be (#2228).
// Astro writes the site's CSS to /_astro/*.css files (build.inlineStylesheets
// is 'never'), so a phone downloads it once and reuses it on every page.
// Some pages keep it inline, so they paint in one request and work offline:
//   - urgent pages (src/lib/urgent-pages.mjs) and any page with the crisis
//     strip, held to 50 KB,
//   - pages the service worker saves in the background (the home page, the
//     door pages and Dates, see src/pages/sw.js.js), so a saved copy never
//     points at a newer CSS file the phone has not stored,
//   - embeds (/embed/...), small pages other sites show in a frame.
// This runs before prune-css.mjs, which then drops the rules those pages
// cannot use, as it always has.

// <link rel="stylesheet" href="/_astro/x.css"> tags, in the order Astro wrote them.
const LINK = /<link rel="stylesheet" href="([^"]*\/_astro\/[^"]+\.css)"\s*\/?>/g;

// The page's stylesheet links swapped for <style> blocks with the same CSS.
// `read(href)` returns a file's CSS text.
export function inlineLinks(html, read) {
  return html.replace(LINK, (tag, href) => {
    const css = read(href);
    return css == null ? tag : `<style>${css}</style>`;
  });
}

// `keep(where, html)` says whether a built file (like "money/index.html",
// with its HTML) keeps its CSS inline.
export function inlineCssIntegration(keep) {
  return {
    name: 'inline-css-where-needed',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        const fs = await import('node:fs');
        const path = await import('node:path');
        const { fileURLToPath } = await import('node:url');
        const root = fileURLToPath(dir);
        const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => {
          const p = path.join(d, e.name);
          return e.isDirectory() ? walk(p) : p.endsWith('.html') ? [p] : [];
        });
        const files = new Map();
        const read = (href) => {
          const p = path.join(root, href.replace(/^.*?\/_astro\//, '_astro/'));
          if (!files.has(p)) files.set(p, fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : null);
          return files.get(p);
        };
        let n = 0;
        for (const f of walk(root)) {
          const where = path.relative(root, f).split(path.sep).join('/');
          const html = fs.readFileSync(f, 'utf8');
          if (!keep(where, html)) continue;
          const out = inlineLinks(html, read);
          if (out !== html) { fs.writeFileSync(f, out); n += 1; }
        }
        console.log(`inline-css-where-needed: CSS inline on ${n} pages; the rest share the cached files`);
      },
    },
  };
}
