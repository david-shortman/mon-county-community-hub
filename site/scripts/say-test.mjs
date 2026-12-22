// Sentence search exam: does the search find the right page when people say
// what is going on in their own words? Uses the built site in dist/.
//   npm run say-test              # the practice half, with misses
//   npm run say-test -- --final   # the final half: totals only, never the misses
// The final half stays unseen by whoever writes sentences.yaml or tunes the code.
import fs from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import YAML from 'yaml';
import { find } from '../src/lib/search-plan.mjs';
import { makeSay, blendSay } from '../src/lib/say.mjs';

const at = (p) => fileURLToPath(new URL(p, import.meta.url));
const realFetch = globalThis.fetch;
globalThis.fetch = async (u, o) => (String(u).startsWith('file:') ? new Response(fs.readFileSync(fileURLToPath(String(u)))) : realFetch(u, o));
const pf = await import(pathToFileURL(at('../dist/pagefind/pagefind.js')).href);
await pf.options({ basePath: pathToFileURL(at('../dist/pagefind/')).href, baseUrl: '/' });
await pf.init();
const say = makeSay(JSON.parse(fs.readFileSync(at('../dist/search-sentences.json'), 'utf8')));
const route = (d) => String(d.url).split('#')[0].replace(/index\.html$/, '');
const final = process.argv.includes('--final');

async function grade(name, list, wants) {
  const tally = { before: [0, 0], now: [0, 0] };
  const misses = [];
  for (const e of list) {
    const found = await find(pf, e.q);
    const ways = { before: found.items.map(route), now: blendSay(e.q, found, say.find(e.q)).map(route) };
    for (const [k, r] of Object.entries(ways)) {
      tally[k][0] += wants(e).includes(r[0]);
      const ok = e.first ? r[0] === wants(e)[0] : r.slice(0, 3).some((p) => wants(e).includes(p));
      tally[k][1] += ok;
      if (k === 'now' && !ok) misses.push(`  ${e.q} -> ${r.slice(0, 3).join(' ')} (want ${wants(e)[0]})`);
    }
  }
  const pct = (n) => `${Math.round((1000 * n) / list.length) / 10}%`;
  for (const [k, [one, three]] of Object.entries(tally)) console.log(`${name}, ${k === 'before' ? 'word search only' : 'with sentences'}: first ${pct(one)}, top 3 ${pct(three)} of ${list.length}`);
  return misses;
}
const exam = YAML.parse(fs.readFileSync(at('../../content/say/exam.yaml'), 'utf8'));
const old = YAML.parse(fs.readFileSync(at('../../content/findability/search-queries.yaml'), 'utf8')).queries;
const a = await grade('Site search test', old, (e) => e.expect);
const half = exam[final ? 'final' : 'practice'].filter((e) => e.pages.length);
const b = await grade(final ? 'Final exam' : 'Practice exam', half, (e) => e.pages);
if (!final) console.log(['Misses:', ...a, ...b].join('\n'));
