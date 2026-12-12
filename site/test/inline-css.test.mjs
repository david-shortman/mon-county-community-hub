// The shared-CSS step (#2228): a kept page gets its stylesheet links swapped
// for the same CSS inline; unknown files stay linked.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { inlineLinks } from '../src/lib/inline-css.mjs';

test('stylesheet links become inline styles, in order', () => {
  const css = { '/_astro/style.abc.css': 'a{color:red}', '/_astro/more.def.css': 'b{color:blue}' };
  const html = '<head><link rel="stylesheet" href="/_astro/style.abc.css"><link rel="stylesheet" href="/_astro/more.def.css"></head>';
  assert.equal(inlineLinks(html, (h) => css[h] ?? null), '<head><style>a{color:red}</style><style>b{color:blue}</style></head>');
});

test('a link to a file that is not there stays a link', () => {
  const html = '<link rel="stylesheet" href="/_astro/gone.css">';
  assert.equal(inlineLinks(html, () => null), html);
});

test('other links are left alone', () => {
  const html = '<link rel="icon" href="/favicon.svg"><link rel="stylesheet" href="https://example.com/x.css">';
  assert.equal(inlineLinks(html, () => 'x{}'), html);
});
