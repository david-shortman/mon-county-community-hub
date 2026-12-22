// The example sentences for sentence search (src/lib/say.mjs), loaded by the
// search page only when someone searches. Page names and summaries come from
// each page's own tags, so they never drift.
import fs from 'node:fs';
import path from 'node:path';
import YAML from 'yaml';
import { CONTENT_DIR } from '../lib/content.mjs';
import { loadPages } from '../lib/pages.mjs';

const esc = (t) => String(t ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export async function GET() {
  const { pages: ex } = YAML.parse(fs.readFileSync(path.join(CONTENT_DIR, 'say', 'sentences.yaml'), 'utf8'));
  const tags = await loadPages();
  const names = {}, about = {};
  for (const p of Object.keys(ex)) {
    const t = tags.get(p);
    if (!t) throw new Error(`content/say/sentences.yaml: ${p} is not a page on this site`);
    names[p] = t.label;
    about[p] = esc(t.summary);
  }
  return new Response(JSON.stringify({ base: import.meta.env.BASE_URL.replace(/\/$/, ''), names, about, ex }), { headers: { 'content-type': 'application/json' } });
}
