// Photos from someone else, with their credit (content/photos.yaml). A page
// asks for one by slug, so a photo can never show without its record.
// Rules: docs/design/images.md.
import fs from 'node:fs';
import path from 'node:path';
import YAML from 'yaml';
import { CONTENT_DIR } from './content.mjs';

export const NEEDS = ['slug', 'file', 'width', 'height', 'alt', 'title', 'author', 'license', 'license_url', 'source', 'changes', 'taken', 'checked', 'added'];
export const loadPhotos = () => YAML.parse(fs.readFileSync(path.join(CONTENT_DIR, 'photos.yaml'), 'utf8')).photos;
export function photo(slug) {
  const p = loadPhotos().find((x) => x.slug === slug);
  if (!p) throw new Error(`content/photos.yaml has no photo named ${slug}`);
  return p;
}
