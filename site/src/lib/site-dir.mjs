// Where the site/ folder is. The build runs a bundled copy of our code from a
// temporary folder inside dist/, and how deep that folder sits changed in
// Astro 7. So walk up to the folder that holds astro.config.mjs instead of
// counting "../". Works the same in the build, the dev server and plain scripts.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export function findSiteDir(from) {
  for (let dir = from; ; dir = path.dirname(dir)) {
    if (fs.existsSync(path.join(dir, 'astro.config.mjs'))) return dir;
    if (dir === path.dirname(dir)) throw new Error(`site-dir: no astro.config.mjs above ${from}`);
  }
}

export const SITE_DIR = findSiteDir(path.dirname(fileURLToPath(import.meta.url)));
export const REPO_DIR = path.dirname(SITE_DIR);
