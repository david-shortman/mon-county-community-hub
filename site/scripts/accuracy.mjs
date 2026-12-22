// The weekly accuracy sample (docs/playbook/accuracy-check.md). From site/:
//   node scripts/accuracy.mjs draw YYYY-MM-DD   writes content/accuracy/<date>.yaml
//     (--practice marks it as a tryout that never counts; say so before you look)
//   node scripts/accuracy.mjs packet <date>     claims only, for the checker
//   node scripts/accuracy.mjs summary           the rate so far
//   node scripts/accuracy.mjs --check           validates every file (check-content)
import fs from 'node:fs';
import path from 'node:path';
import YAML from 'yaml';
import { CONTENT_DIR, todayYmd } from '../src/lib/content.mjs';
import { SAMPLE, PUBLISH_AT, pool, draw, summarize, loadDraws, drawProblems } from '../src/lib/accuracy.mjs';

const [cmd, date] = process.argv.slice(2);
const fail = (m) => { console.error(m); process.exit(1); };
const okDate = () => (/^\d{4}-\d{2}-\d{2}$/.test(date ?? '') ? date : fail('Give a date: YYYY-MM-DD'));

if (cmd === 'draw') {
  // Only today's date works, so nobody can try dates until they like the sample.
  if (okDate() !== todayYmd()) fail(`Draw with today's date (${todayYmd()}).`);
  const file = path.join(CONTENT_DIR, 'accuracy', `${date}.yaml`);
  if (fs.existsSync(file)) fail(`${file} exists. One draw a day, and a draw is never redone.`);
  const items = pool();
  const listings = draw(items, date).map((r) => ({ file: r.file, name: r.name, claims: r.claims.map((c) => ({ ...c, result: null })) }));
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, `# Accuracy sample (docs/playbook/accuracy-check.md). Drawn by the date alone.\n# Claims are what the site said that day: never edit them.\n${YAML.stringify({ date, ...(process.argv.includes('--practice') && { practice: true }), pool_size: items.length, checked_by: null, listings }, { lineWidth: 0 })}`);
  console.log(`Drew ${listings.length} of ${items.length} listings: ${file}`);
} else if (cmd === 'packet') {
  const d = loadDraws().find((x) => x._file === `accuracy/${okDate()}.yaml`) ?? fail('No draw for that date.');
  for (const [i, l] of d.listings.entries()) console.log(`\n## ${i + 1}. ${l.name}\n${l.claims.map((c) => `- ${c.field}: ${c.claim}`).join('\n')}`);
} else if (cmd === 'summary') {
  const s = summarize(loadDraws());
  console.log(s.checked ? `${s.misses} of ${s.checked} listings had a miss (${s.percent}%, likely ${s.range.low}% to ${s.range.high}%). ${s.couldNotCheck} could not be checked, ${s.open} still open. ${s.couldMislead} matched but could mislead. ${s.ready ? 'Shown on the site.' : `Shown on the site at ${PUBLISH_AT}.`}` : 'No listings checked yet.');
} else if (cmd === '--check') {
  const bad = loadDraws().flatMap(drawProblems);
  if (bad.length) fail(`Accuracy files have problems:\n- ${bad.join('\n- ')}`);
  console.log(`Accuracy files ok (${loadDraws().length}).`);
} else fail(`Use draw, packet, summary or --check. A draw is ${SAMPLE} listings.`);
