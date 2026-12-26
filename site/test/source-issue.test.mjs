// The Source check board issue (scripts/source-issue.mjs, #16, #2481).
import test from 'node:test';
import assert from 'node:assert/strict';
import { issueBody, stateParts, readStateParts, partIndex, readState } from '../scripts/source-issue.mjs';

const MAX = 60_000;
const report = { broken: [], moved: [], phones_missing: [], state: {} };
const list = '## Broken\n\n- https://example.org/a (404)\n- https://example.org/b (404)\n\n## Moved\n\n- https://example.org/c\n';

// A saved state far bigger than one issue body, like the 123,000 characters seen on 2026-12-26.
const bigState = { v: 2, s: {}, w: {} };
for (let i = 0; i < 6000; i++) bigState.s[`k${i.toString(36).padStart(6, '0')}`] = `f${'x'.repeat(14)}${i}`;

test('the body keeps the whole list and no saved state', () => {
  const body = issueBody(report, list, 'https://example.org/run');
  assert.ok(body.includes('https://example.org/a (404)'));
  assert.ok(body.includes('https://example.org/c'));
  assert.ok(!body.includes('source-state'));
  assert.ok(body.length < MAX);
});

test('a very long list is cut at a line break and stays under the limit', () => {
  const long = Array.from({ length: 5000 }, (_, i) => `- https://example.org/page-${i} (404)`).join('\n');
  const body = issueBody(report, long, '');
  assert.ok(body.length <= MAX);
  assert.ok(body.includes('- https://example.org/page-0 (404)'));
  assert.ok(body.includes('(Cut short.'));
  assert.ok(!/page-\d+ \(4\n/.test(body), 'no line is cut in half');
});

test('a state bigger than the body limit splits into parts that each fit', () => {
  assert.ok(JSON.stringify(bigState).length > 2 * MAX);
  const parts = stateParts(bigState);
  assert.ok(parts.length >= 3);
  for (const p of parts) assert.ok(p.length < 65_536);
  assert.deepEqual(parts.map(partIndex), parts.map((_, i) => i + 1));
});

test('the parts read back to the same state, in any order', () => {
  const parts = stateParts(bigState);
  const comments = parts.map((body, i) => ({ id: i, body })).reverse();
  comments.push({ id: 99, body: 'An ordinary comment from a person.' });
  assert.deepEqual(readStateParts(comments), bigState);
});

test('a missing part gives null, so get-state falls back', () => {
  const parts = stateParts(bigState);
  assert.equal(readStateParts(parts.slice(1).map((body) => ({ body }))), null);
  assert.equal(readStateParts([{ body: 'no state here' }]), null);
});

test('state saved in the body by older runs still reads', () => {
  const old = `List\n<!-- source-state: ${JSON.stringify({ v: 2, s: { a: 'b' }, w: {} })} -->`;
  assert.deepEqual(readState(old), { v: 2, s: { a: 'b' }, w: {} });
});

test('parts from two different runs are never joined', () => {
  const a = stateParts(bigState, undefined, 'run-a');
  const b = stateParts({ ...bigState, extra: 'y'.repeat(100) }, undefined, 'run-b');
  assert.ok(a.length >= 2 && b.length >= 2);
  const mixed = [b[0], ...a.slice(1)].map((body) => ({ body }));
  assert.equal(readStateParts(mixed), null);
  assert.deepEqual(readStateParts(a.map((body) => ({ body }))), bigState);
});
