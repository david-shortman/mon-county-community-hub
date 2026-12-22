// Which taps count, and which never do (src/lib/count-taps.mjs).
import test from 'node:test';
import assert from 'node:assert/strict';
import { tapSkips, tapScript, CRISIS_NUMBERS } from '../src/lib/count-taps.mjs';
import { loadDir } from '../src/lib/content.mjs';

const skip = tapSkips(loadDir('resources', { withHidden: true }), loadDir('orgs', { withHidden: true }));

test('every private_trace listing is skipped', () => {
  const priv = loadDir('resources', { withHidden: true }).filter((r) => r.private_trace);
  assert.ok(priv.length > 0);
  for (const r of priv) assert.ok(skip.ids.includes(r.slug), r.slug);
});

test('crisis lines and the RDVIC hotline are skipped', () => {
  for (const n of [...CRISIS_NUMBERS, '3042925100', '8007997233']) assert.ok(skip.numbers.includes(n), n);
});

test('the inlined script is valid and carries no comments', () => {
  const s = tapScript('care', skip);
  assert.doesNotThrow(() => new Function(s));
  assert.doesNotMatch(s, /\n\s*\/\/|; \/\/ /);
  assert.doesNotMatch(s, /<\/script/i);
});
