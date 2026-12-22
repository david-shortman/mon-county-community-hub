// Every photo from someone else has a full credit record and a clean file
// (content/photos.yaml, docs/design/images.md).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { loadPhotos, photo, NEEDS } from '../src/lib/photos.mjs';

const pub = new URL('../public', import.meta.url).pathname;
const OK = /^(CC0|Public domain|CC BY(-SA)? \d\.\d)$/;

test('every photo record is complete and allowed', () => {
  for (const p of loadPhotos()) {
    for (const f of NEEDS) assert.ok(p[f], `${p.slug}: needs ${f}`);
    assert.match(p.license, OK, `${p.slug}: ${p.license} is not a license we use`);
    assert.match(p.source, /^https:\/\//);
    assert.ok(!/^photo of/i.test(p.alt), `${p.slug}: alt should say what it shows`);
  }
});

test('photo files are small WebP with no camera or location data, and all have a record', () => {
  const files = fs.readdirSync(`${pub}/photos`);
  assert.deepEqual(files.sort(), loadPhotos().map((p) => p.file.replace('/photos/', '')).sort());
  for (const f of files) {
    const b = fs.readFileSync(`${pub}/photos/${f}`);
    assert.equal(b.subarray(8, 12).toString(), 'WEBP');
    assert.ok(b.length <= 40 * 1024, `${f} is over 40 KB`);
    assert.ok(!b.includes('EXIF') && !b.includes('XMP '), `${f} still has camera data`);
  }
});

test('an unknown photo stops the build', () => assert.throws(() => photo('nope'), /no photo named nope/));
