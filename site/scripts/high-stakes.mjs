// Lists the high-stakes files a pull request changes: what residents see about
// shelter, crisis help, housing, food, money and benefits (docs/COORDINATION.md,
// "When a PR waits for David"). Since 2026-11-28 (#2100, #2134) there are two
// kinds. A line that ends in "[waits for David]" is on the narrow list: a crisis
// line number or the crisis strip. The workflow labels that PR `for:david`. Any other line means the PR is `high-stakes`: it merges
// after a second check (docs/playbook/second-check.md). A takedown, a change that
// only removes or hides and removes no crisis number, gets no line, and so does
// a change that only moves `checked:` dates (#2107). Tonight's shelter record
// is high stakes: it merges after a second check (since 2026-12-10).
// Usage: node scripts/high-stakes.mjs <base-ref>   (run from site/)
//        node scripts/high-stakes.mjs --self-test (also run by npm run check-content)
// Prints one line per file with the reason. Exit code is always 0.
import { execFileSync } from 'node:child_process';
import YAML from 'yaml';
// The rules themselves live in scripts/high-stakes-rules.mjs, so the
// translation check can use them too (#1083).
import { PAGES, CONTENT, NOT_RESIDENT, contentHit, mentionsCrisis, changedLines, pageHit, translationHit, englishPageFiles, withoutLocale, I18N_FILE, flipsLanguage, waitsForDavid, isTakedown, TONIGHT, onlyCheckedDates } from './high-stakes-rules.mjs';
import { parseTranslationPath } from '../src/lib/i18n.mjs';

// Other files residents see through the site: code under site/src (lib,
// components, layouts, data) and other content folders (doors, places...).
// For these only the changed lines are read, so a small edit to a shared
// component that already shows 911 does not wait for David, but adding or
// changing a crisis line anywhere does.
const OTHER = /^(site\/src\/|content\/)/;

// node scripts/high-stakes.mjs --self-test: checks the rules above on samples.
if (process.argv[2] === '--self-test') {
  const fails = [];
  const expect = (cond, msg) => { if (!cond) fails.push(msg); };
  expect(mentionsCrisis("{ resource: 'wv-211', text: 'Call 211.' }"), 'a 211 step in a lib file should count');
  expect(mentionsCrisis("{ resource: '988-lifeline' }"), 'a crisis record slug should count');
  expect(mentionsCrisis('Text 838255'), "the Veterans Crisis Line's text line should count");
  expect(mentionsCrisis('Call 304-292-5100'), 'the RDVIC hotline should count');
  expect(!mentionsCrisis('Call 304-296-8356 to book a pavilion.'), 'an ordinary phone number should not count');
  expect(!mentionsCrisis('Seats 2110 people'), 'a longer number that contains 211 should not count');
  const diff = ['diff --git a/x b/x', '--- a/site/src/lib/x.mjs', '+++ b/site/src/lib/x.mjs', '@@ -1 +1 @@', '-const a = 1;', "+const b = 'Call 911';", ' unchanged 988 line'].join('\n');
  const lines = changedLines(diff);
  expect(lines.length === 2, 'changedLines should keep only added and removed lines');
  expect(mentionsCrisis(lines.join('\n')), 'an added 911 line should count');
  expect(!mentionsCrisis(changedLines(diff.replace("'Call 911'", "'hi'")).join('\n')), 'an unchanged crisis line should not count');
  expect(contentHit('name: Free lunch\nkind: group\ninterests: [food, social]\n') === 'topic food', 'a place with the food interest should count');
  expect(contentHit('title: Rent help\ntopics: [housing]\n') === 'topic housing', 'a record with the housing topic should count');
  expect(contentHit('name: Hall\nkind: fire-hall\nnotes:\n  - In an emergency, call 911.\n') === 'mentions a crisis line', 'a place that names 911 should count');
  expect(contentHit('name: Book club\nkind: group\ninterests: [books, social]\n') === null, 'a book club should not count');
  expect(CONTENT.test('content/places/smithtown.yaml'), 'content/places files should be read as records');
  // Translations (#1083): a translation counts when its English source does.
  const files = {
    'content/resources/rent-help.yaml': 'title: Rent help\ntopics: [housing]\n',
    'content/resources/book-club.yaml': 'title: Book club\ntopics: [arts]\n',
    'site/src/pages/help-in-your-language.astro': "export const page = { door: 'new-here', label: 'Help in your language' };\n<p>Ask for an interpreter.</p>",
    'site/src/pages/help/food/index.astro': '<p>Food</p>',
    'site/src/components/CrisisStrip.astro': '<p>Call or text 988</p>',
  };
  const readFake = (f) => files[f] ?? '';
  expect(translationHit('content/translations/es/resources/rent-help.yaml', 'fields: {}', readFake)?.includes('topic housing'), 'a translation of a housing record should count');
  expect(translationHit('content/translations/es/resources/book-club.yaml', 'fields:\n  title: Club de lectura\n', readFake) === null, 'a translation of a book club should not count');
  expect(translationHit('content/translations/es/resources/book-club.yaml', 'fields:\n  title: Llame al 988\n', readFake)?.includes('crisis'), 'a translation that adds 988 should count');
  expect(translationHit('content/translations/es/parts/CrisisStrip.yaml', 'strings: {}', readFake)?.includes('parts/CrisisStrip'), 'a translation of the crisis strip should count');
  expect(translationHit('content/translations/es/pages/help/food.yaml', 'strings: {}', readFake)?.includes('pages/help/food'), 'a translation of a food page should count');
  expect(translationHit('content/translations/es/pages/help-in-your-language.yaml', 'strings: {}', readFake) === null, 'a translation of a low-stakes page should not count');
  expect(translationHit('content/resources/rent-help.yaml', '', readFake) === null, 'an English record is not a translation');
  expect(pageHit('site/src/pages/es/help/food/index.astro', '<p>Comida</p>'), 'a Spanish food page should count like the English one');
  expect(withoutLocale('site/src/pages/es/money.astro') === 'site/src/pages/money.astro', 'withoutLocale should drop the language folder');
  expect(withoutLocale('site/src/pages/events/x.astro') === 'site/src/pages/events/x.astro', 'withoutLocale should leave other folders alone');
  expect(englishPageFiles('site/src/pages/es/money.astro').includes('site/src/pages/money.astro'), 'a Spanish page should map to its English page');
  expect(englishPageFiles('site/src/pages/es/help/food/index.astro').includes('site/src/pages/help/food/index.astro'), 'a Spanish index page should map to its English page');
  expect(withoutLocale('site/src/pages/es/_pages/help/food/index.astro') === 'site/src/pages/help/food/index.astro', 'a Spanish template should follow its English page');
  expect(englishPageFiles('site/src/pages/es/_pages/money.astro').includes('site/src/pages/money.astro'), 'a Spanish template should map to its English page');
  expect(flipsLanguage("-export const PUBLISHED = [];\n+export const PUBLISHED = ['es'];"), 'turning a language on should count');
  expect(flipsLanguage("-export const PUBLISHED = ['es'];\n+export const PUBLISHED = [];"), 'turning a language off should count');
  expect(flipsLanguage('-export const ALLOW_MACHINE_DRAFTS = false;\n+export const ALLOW_MACHINE_DRAFTS = true;'), 'allowing machine drafts should count');
  expect(!flipsLanguage('+export const PUBLISHED = [];\n+export const ALLOW_MACHINE_DRAFTS = false;'), 'a new i18n.mjs with the defaults should not count');
  expect(!flipsLanguage('-// old comment\n+// a comment about languages'), 'other edits to i18n.mjs should not count');
  // False alarms (#529 wave 10): issue numbers, drawing attributes, units and team-only files.
  expect(!mentionsCrisis('# Monthly loop, with the needs register upkeep (#988).'), 'an issue reference like #988 should not count');
  expect(!mentionsCrisis('See https://github.com/x/y/issues/911 for why.'), 'a GitHub issue link should not count');
  expect(!mentionsCrisis('<text x="211" y="40">Mon</text>'), 'an SVG x="211" should not count');
  expect(!mentionsCrisis('<svg viewBox="0 0 988 400"><path d="M211 30L988 4"/></svg>'), 'SVG viewBox and path numbers should not count');
  expect(!mentionsCrisis('<rect width={911} height="211" />'), 'width and height numbers should not count');
  expect(!mentionsCrisis('.card { max-width: 911px; transition: opacity 988ms; }'), 'numbers with a unit should not count');
  expect(mentionsCrisis('<p>Call 211 to find help near you.</p>'), 'a real 211 in resident text should still count');
  expect(mentionsCrisis('<a href="tel:988">Call or text 988</a>'), 'a real 988 link should still count');
  expect(mentionsCrisis('In an emergency, call 911. (#988)'), 'a real 911 next to an issue reference should still count');
  expect(mentionsCrisis('<text x="211" y="40">Call 911</text>'), 'a real 911 inside an SVG label should still count');
  expect(mentionsCrisis('Dial 911 or text 988'), 'real numbers with no noise should still count');
  expect(NOT_RESIDENT.test('content/checklists/personas.yaml') && NOT_RESIDENT.test('content/watch/shelter.yaml') && NOT_RESIDENT.test('content/README.md'), 'team-only content files should be skipped');
  expect(!NOT_RESIDENT.test('content/resources/wv-211.yaml') && !NOT_RESIDENT.test('content/tonight/warming-shelter.yaml') && !NOT_RESIDENT.test('content/places/smithtown.yaml'), 'resident content files should still be read');
  // Which ones wait for David (#2134): only the narrow list.
  expect(waitsForDavid('site/src/pages/money.astro', '+<p>Call 988</p>'), 'adding a crisis number should wait for David');
  expect(!waitsForDavid('site/src/pages/money.astro', '<p>Bring your lease.</p>'), 'other edits to a money page should not wait for David');
  expect(waitsForDavid('site/src/components/CrisisStrip.astro', 'class="x"'), 'any change to the crisis strip should wait for David');
  expect(!waitsForDavid('content/tonight/warming-shelter.yaml', 'status: open'), "tonight's shelter status merges after a second check, not waiting for David");
  expect(onlyCheckedDates(['checked: "2026-12-07 15:16"', '    checked: 2026-12-07', 'checked: "2026-12-06 15:16"']), 'a date-only bump gets no label');
  expect(onlyCheckedDates(['  - checked: 2026-12-07', '']), 'a date-only bump on a list item gets no label');
  expect(!onlyCheckedDates(['checked: "2026-12-07 15:16"', 'note: It opens December 15.']), 'a date bump with a note change is still high stakes');
  expect(!onlyCheckedDates(['status: open']), 'a shelter status change is still high stakes');
  expect(!onlyCheckedDates([]), 'no changed lines is not a date-only bump');
  expect(waitsForDavid('content/translations/es/parts/CrisisStrip.yaml', 'x', 'parts/CrisisStrip'), 'a translation of the crisis strip should wait for David');
  expect(!waitsForDavid('content/resources/rent-help.yaml', 'hours: Monday 9 to 5'), 'a housing record edit should not wait for David');
  expect(isTakedown([], ['- Call the old number 304-555-0100']), 'only removing lines is a takedown');
  expect(isTakedown(['', '  '], ['old line']), 'blank added lines still count as a takedown');
  expect(!isTakedown(['new fact'], ['old fact']), 'replacing a fact is not a takedown');
  expect(!isTakedown([], ['Call or text 988']), 'removing a crisis number is not a takedown');
  if (fails.length) { console.error(`high-stakes self-test failed:\n- ${fails.join('\n- ')}`); process.exit(1); }
  console.log('high-stakes self-test passed.');
  process.exit(0);
}

const base = process.argv[2] || 'origin/main';
const git = (...args) => execFileSync('git', args, { encoding: 'utf8', cwd: '..', stdio: ['ignore', 'pipe', 'ignore'] });
const changed = git('diff', '--name-only', `${base}...HEAD`).split('\n').filter(Boolean);

// Read a file as it is on this branch, or as it was on the base if it was deleted.
const read = (file) => {
  for (const ref of ['HEAD', base]) {
    try { return git('show', `${ref}:${file}`); } catch { /* not on this ref */ }
  }
  return '';
};

// Hiding an item is not deleting it (#519, #520): a content file whose only
// change is adding or editing its `hidden` block does not wait for David.
// Un-hiding does, since the facts come back on the site.
const forkPoint = (() => { try { return git('merge-base', base, 'HEAD').trim(); } catch { return base; } })();
const showAt = (ref, file) => { try { return git('show', `${ref}:${file}`); } catch { return null; } };
const withoutHidden = ({ hidden, ...rest }) => JSON.stringify(rest);
function onlyHides(file) {
  try {
    const before = YAML.parse(showAt(forkPoint, file) ?? '');
    const after = YAML.parse(showAt('HEAD', file) ?? '');
    return Boolean(before && after?.hidden) && withoutHidden(before) === withoutHidden(after);
  } catch { return false; }
}

const diffLines = (file) => changedLines(git('diff', '-U0', `${base}...HEAD`, '--', file));

// One line per high-stakes file, marked when it waits for David (#2134).
// A takedown prints nothing on stdout, so it gets no label, and a note on stderr.
function report(file, why) {
  const lines = git('diff', '-U0', `${base}...HEAD`, '--', file).split('\n').filter((l) => !/^(\+\+\+|---) /.test(l));
  const added = lines.filter((l) => l.startsWith('+')).map((l) => l.slice(1));
  const removed = lines.filter((l) => l.startsWith('-')).map((l) => l.slice(1));
  const t = parseTranslationPath(file);
  if (waitsForDavid(file, [...added, ...removed].join('\n'), t?.of ?? null)) { console.log(`${file}: ${why} [waits for David]`); return; }
  if (isTakedown(added, removed)) { console.error(`${file}: ${why}, but the change only removes, so it is a takedown and gets no label`); return; }
  console.log(`${file}: ${why}`);
}

for (const file of changed) {
  // Lists and notes for the team that residents never see (NOT_RESIDENT).
  if (NOT_RESIDENT.test(file)) continue;
  // Turning a language on, or allowing machine drafts, changes what
  // residents see (#1067), so it waits for David.
  if (file === I18N_FILE && flipsLanguage(git('diff', '-U0', `${base}...HEAD`, '--', file))) { report(file, 'turns a language or machine drafts on or off'); continue; }
  // A translation file counts when its English source does (#1083).
  if (parseTranslationPath(file)) {
    const why = translationHit(file, read(file), read);
    if (why) report(file, why);
    continue;
  }
  // Listed pages and parts (the food pages, the crisis strip), in any language.
  const plain = withoutLocale(file);
  if (PAGES.some((p) => (p.endsWith('/') ? plain.startsWith(p) : plain === p))) { report(file, 'a shelter, crisis, food or benefits page'); continue; }
  if (/^site\/src\/pages\/.+\.astro$/.test(file)) {
    // A page in a language folder also follows the rules of its English page.
    const english = plain !== file ? englishPageFiles(file).map((f) => [f, read(f)]).find(([, t]) => t) : null;
    const why = pageHit(file, read(file)) ?? (english ? pageHit(english[0], english[1]) : null);
    if (why) report(file, why);
    continue;
  }
  // Tonight's shelter record (#401) is not a listing record, so the CONTENT
  // match below never read it and shelter changes got no label at all. Any
  // change to it is high stakes, except one that only moves `checked:` dates.
  if (TONIGHT.test(file)) {
    if (!onlyCheckedDates(diffLines(file))) report(file, "tonight's warming shelter status, hours, address or note");
    continue;
  }
  if (!CONTENT.test(file)) {
    if (OTHER.test(file) && mentionsCrisis(diffLines(file).join('\n'))) report(file, 'changes a line that names a crisis line');
    continue;
  }
  if (onlyHides(file)) continue;
  // A re-check that only moves `checked:` dates is not a new fact (#2107).
  if (onlyCheckedDates(diffLines(file))) continue;
  const why = contentHit(read(file));
  if (why) report(file, why);
}
