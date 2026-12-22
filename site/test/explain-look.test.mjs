// Contrast of the explaining pages' and town look's colors (src/styles/explain.css, town.css), light and
// dark, at the site's own rule: 7 to 1 for text (docs/design/explaining-pages.md).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { ratio } from '../src/lib/contrast.mjs';

for (const look of ['explain', 'town']) {
const css = fs.readFileSync(new URL(`../src/styles/${look}.css`, import.meta.url), 'utf8');
const tokens = (s) => Object.fromEntries([...s.matchAll(/--([\w-]+):\s*(#[0-9a-f]{6})/g)].map((m) => [m[1], m[2]]));
const light = tokens(css.match(/^html:root \{([^}]*)\}/m)[1]);
const dark = { ...light, ...tokens(css.match(/prefers-color-scheme: dark\) \{\s*html:root \{([^}]*)\}/)[1]) };
const PAIRS = [...['fg', 'muted', 'accent'].flatMap((f) => ['bg', 'accent-bg', 'card'].map((b) => [f, b])), ['ask-text', 'ask'], ['go-text', 'go']];

for (const [name, t] of [['light', light], ['dark', dark]]) {
  test(`${look}, ${name}: every text color is 7 to 1 or more`, () => {
    for (const [f, b] of PAIRS) assert.ok(ratio(t[f], t[b]) >= 7, `--${f} on --${b} is ${ratio(t[f], t[b]).toFixed(2)}`);
  });
}
}
