import { test } from 'node:test';
import assert from 'node:assert/strict';
import { claimsFor, packetMd, parseTable, verdict, openMismatches, currentChecks } from '../src/lib/second-check.mjs';

const rec = {
  _file: 'resources/x.yaml', title: 'Food pantry', org: 'example-org', hours: 'Tuesdays 10 a.m. to 1 p.m.',
  contact: { phone: '304-555-0100', place: '1 Main St, Morgantown, WV', url: 'https://example.org/pantry' },
  who_it_is_for: 'Anyone in the county. See https://example.org/rules for the rules.',
  sources: [{ url: 'https://example.org/pantry', checked: '2026-11-14' }],
};

test('claimsFor lists fields with no links and no sources', () => {
  const c = claimsFor(rec);
  assert.deepEqual(c.claims.map((x) => x.field), ['Hours', 'Phone', "Who it's for", 'Address']);
  const md = packetMd([c]);
  assert.ok(!md.includes('example.org'), 'no source or link in the packet');
  assert.ok(!md.includes('resources/x.yaml'), 'no file path in the packet');
  assert.match(md, /\[link removed\]/);
});

const table = (rows) => `Some text\n\n## Second check\n\n| Field | Claim | Result (confirmed, changed, not found) | Owner's source URL | Checked |\n|---|---|---|---|---|\n${rows.join('\n')}\n\n## Other\n| a | b | c | d | e |`;

test('parseTable reads only the Second check table and skips empty template rows', () => {
  const rows = parseTable(table(['| Hours | Tue 10 a.m. | confirmed | https://example.org | 2026-11-14 |', '| Phone | | | | |']));
  assert.equal(rows.length, 2);
  assert.equal(rows[0].result, 'confirmed');
});

test('verdict: all confirmed with URL and date passes; changed, not found or blank fails', () => {
  const ok = '| Hours | Tue 10 a.m. | Confirmed | https://example.org | 2026-11-14 |';
  assert.equal(verdict(parseTable(table([ok, '| Phone | | | | |']))).ok, true);
  assert.equal(verdict(parseTable(table([ok, '| Phone | 304-555-0100 | changed | https://example.org | 2026-11-14 |']))).ok, false);
  assert.equal(verdict(parseTable(table(['| Cost | Free | not found | | 2026-11-14 |']))).ok, false);
  assert.equal(verdict(parseTable(table(['| Cost | Free | confirmed | | 2026-11-14 |']))).ok, false);
  assert.equal(verdict(parseTable(table(['| Cost | Free | | | |']))).ok, false);
  assert.equal(verdict(parseTable('no table here')).ok, false);
});

test('verdict with the packet: every claim needs its own confirmed row', () => {
  const expected = [claimsFor(rec)];
  const rows = expected[0].claims.map((c) => `| ${c.field} | ${c.claim.replace(/\|/g, '/')} | confirmed | https://example.org/pantry | 2026-11-14 |`);
  assert.equal(verdict(parseTable(table(rows)), expected).ok, true);
  const partial = verdict(parseTable(table(rows.slice(1))), expected);
  assert.equal(partial.ok, false);
  assert.match(partial.problems.join(' '), /has no confirmed row/);
});

test('parseTable reads tables under record headings, as packetMd writes them (#1886)', () => {
  const two = { ...rec, title: 'Clothing closet', hours: 'Fridays 9 a.m.', contact: {}, who_it_is_for: null };
  const items = [claimsFor(rec), claimsFor(two)];
  // The checker fills in the packet's own tables and posts them under "## Second check".
  const filled = packetMd(items).split('\n').slice(packetMd(items).split('\n').findIndex((l) => l.startsWith('## ')))
    .map((l) => l.replace(/\| \| \| \|$/, '| confirmed | https://example.org/pantry | 2026-11-14 |'));
  const comment = ['## Second check', '', ...filled, '', '## Claude review', '| Rubric | Score | Notes | x | y |', '|---|---|---|---|---|', '| TR1 | pass | ok | x | y |'].join('\n');
  const rows = parseTable(comment);
  assert.equal(rows.length, items[0].claims.length + items[1].claims.length, 'rows from every record, none from the review table');
  assert.ok(rows.every((r) => r.result === 'confirmed'));
  assert.equal(verdict(rows, items).ok, true);
});

test('a URL cell wrapped in code marks or angle brackets still counts (#2144)', () => {
  const rows = parseTable(table([
    '| Hours | Tue 10 a.m. | confirmed | ` https://example.org/a ` | 2026-11-14 |',
    '| Phone | 304-555-0100 | confirmed | `` https://example.org/b `` | 2026-11-14 |',
    '| Cost | Free | confirmed | <https://example.org/c> | 2026-11-14 |',
  ]));
  assert.deepEqual(rows.map((r) => r.url), ['https://example.org/a', 'https://example.org/b', 'https://example.org/c']);
  assert.equal(verdict(rows).ok, true);
  assert.equal(verdict(parseTable(table(['| Hours | Tue | confirmed | `not a url` | 2026-11-14 |']))).ok, false);
});

test('a heading in one text does not claim a table in another (#2144)', () => {
  const body = '## Second check (high-stakes content only)\n\nA checker fills this in.';
  const old = '## Superseded second check\n\n| Field | Claim | Result | URL | Checked |\n|---|---|---|---|---|\n| Phone | 304 | confirmed. see notes | https://example.org | 2026-11-14 |';
  assert.equal([body, old].flatMap((t) => parseTable(t)).length, 0);
  assert.equal(parseTable(`${body}\n\n${old}`).length, 1);
});

test('a changed row blocks until a later row confirms the same claim (#2141)', () => {
  const changed = '| Dates and deadlines | Adults: 30 days | changed | https://example.org | 2026-11-29 |';
  const fixed = '| Dates and deadlines | Adults: 30 days | confirmed | https://example.org | 2026-11-30 |';
  const other = '| Dates and deadlines | Children: 13 business days | confirmed | https://example.org | 2026-11-30 |';
  assert.equal(openMismatches(parseTable(table([changed]))).length, 1);
  assert.equal(openMismatches([table([changed]), table([other])].flatMap((t) => parseTable(t))).length, 1);
  assert.equal(openMismatches([table([changed]), table([fixed])].flatMap((t) => parseTable(t))).length, 0);
  assert.equal(openMismatches([table([fixed]), table([changed])].flatMap((t) => parseTable(t))).length, 1);
  assert.equal(verdict([table([changed]), table([fixed])].flatMap((t) => parseTable(t))).ok, true);
  assert.equal(verdict(parseTable(table([changed]))).ok, false);
});

test('the claim packet lists what_to_do (#2141)', () => {
  const it = claimsFor({ title: 'X', what_to_do: 'Apply by phone.' });
  assert.ok(it.claims.some((c) => c.field === 'What to do' && c.claim === 'Apply by phone.'));
});

test('a note after the result word does not hide it (#2141)', () => {
  const rows = parseTable(table(['| Phone | 304 | changed. The page says 305. | https://example.org | 2026-11-29 |', '| Hours | Tue | confirmed. Same as the page. | https://example.org | 2026-11-29 |']));
  assert.deepEqual(rows.map((r) => r.result), ['changed', 'confirmed']);
  assert.equal(openMismatches(rows).length, 1);
});

test('only checks posted after the head commit count (#1867)', () => {
  const comments = [
    { created_at: '2026-12-02T10:00:00Z', body: 'old' },
    { created_at: '2026-12-02T12:00:00Z', body: 'new' },
  ];
  assert.deepEqual(currentChecks(comments, '2026-12-02T11:00:00Z'), ['new']);
  assert.deepEqual(currentChecks(comments, null), ['old', 'new']);
});

import { isTakedown, takedownFile } from '../src/lib/second-check.mjs';

test('isTakedown: dropping whole sentences, fields, list items, a file, or hiding counts', () => {
  const before = { title: 'Fund', what_to_do: 'Apply online. Call 304-555-0100. Go to Room 5.', contact: { phone: '304-555-0100', place: '1 Main St' }, topics: ['money', 'housing'], sources: [{ url: 'https://a', checked: '2026-10-31' }] };
  assert.equal(isTakedown(before, { ...before, what_to_do: 'Apply online. Call 304-555-0100.', contact: { phone: '304-555-0100' } }), true);
  assert.equal(isTakedown(before, { ...before, topics: ['money'] }), true);
  assert.equal(isTakedown(before, null), true);
  assert.equal(isTakedown(before, { ...before, hidden: 'wrong address' }), true);
  assert.equal(isTakedown(before, before), true);
});

test('isTakedown: anything added, reworded or cut inside a sentence needs the check', () => {
  const before = { title: 'Fund', who_it_is_for: 'You do not need an appointment. Bring ID.', cost: 'Free', sources: [{ url: 'https://a', checked: '2026-10-31' }] };
  assert.equal(isTakedown(null, before), false, 'a new record');
  assert.equal(isTakedown(before, { ...before, who_it_is_for: 'You do need an appointment. Bring ID.' }), false, 'a word dropped flips the meaning');
  assert.equal(isTakedown(before, { ...before, cost: '$5' }), false, 'a changed value');
  assert.equal(isTakedown(before, { ...before, hours: '9 to 5' }), false, 'a new field');
  assert.equal(isTakedown(before, { ...before, sources: [{ url: 'https://a', checked: '2026-12-28' }] }), false, 'a moved checked date');
  assert.equal(isTakedown(before, { ...before, who_it_is_for: 'Bring ID. You do not need an appointment.' }), false, 'reordered sentences');
  const hidden = { ...before, hidden: 'unconfirmed-risky' };
  const { hidden: _h, ...unhidden } = hidden;
  assert.equal(isTakedown(hidden, unhidden), false, 'un-hiding a record');
});

test('claimsFor includes the list fields a card shows: steps, options, what to bring, notes, what happens', () => {
  const c = claimsFor({ _file: 'resources/y.yaml', title: 'Fund', what_to_do: 'Apply.', what_happens: 'Staff call you back.', steps: ['Fill out the form.', 'Mail it.'], options: ['A photo ID'], what_to_bring: ['A lease'], notes: ['Landlords pay 25% unless they qualify.'] });
  assert.deepEqual(c.claims.map((x) => x.field), ['What to do', 'What happens', 'Steps', 'Options', 'What to bring', 'Notes']);
  assert.equal(c.claims.find((x) => x.field === 'Steps').claim, '(1) Fill out the form. (2) Mail it.');
});

test('takedownFile counts calendar records as top tier by their path', () => {
  const ev = { title: 'Pantry day', starts: '2027-01-10', topics: ['community'], sources: [{ url: 'https://a', checked: '2026-12-01' }] };
  assert.equal(takedownFile('content/calendar/pantry.yaml', null, ev, { ...ev, starts: '2027-01-11' }), 'content/calendar/pantry.yaml: adds or rewords something', 'a changed calendar date is not skipped');
  assert.equal(takedownFile('content/orgs/club.yaml', null, { ...ev, topics: ['community'] }, { ...ev, topics: ['community'], title: 'Club' }), 'skip', 'a low-stakes org is skipped');
  assert.equal(takedownFile('content/calendar/pantry.yaml', null, ev, null), 'ok', 'deleting a calendar entry is a takedown');
});

test('isTakedown: hidden: false is not hidden, and abbreviations do not split sentences', () => {
  const before = { title: 'Clinic', what_to_do: 'See Dr. Smith on Mon. and Wed. at noon. Call first.', sources: [{ url: 'https://a', checked: '2026-12-01' }] };
  assert.equal(isTakedown(before, { ...before, what_to_do: 'Call first, any day.', hidden: false }), false, 'hidden: false with new text');
  assert.equal(isTakedown({ ...before, hidden: false }, { ...before, hidden: false, what_to_do: 'Call first.' }), true, 'dropping a whole sentence is still a takedown');
  assert.equal(isTakedown(before, { ...before, what_to_do: 'See Dr. Call first.' }), false, 'cannot drop part of a sentence after "Dr."');
  assert.equal(isTakedown(before, { ...before, what_to_do: 'Smith on Mon. and Wed. at noon. Call first.' }), false, 'cannot drop "See Dr."');
  assert.equal(isTakedown({ ...before, what_to_do: 'Open Mon. to Wed. Call first.' }, { ...before, what_to_do: 'Call first.' }), false, 'a weekday at a sentence end joins the next sentence, so the check stays strict');
  assert.equal(takedownFile('content/resources/x.yaml', null, { ...before, topics: ['health'], hidden: false }, { ...before, topics: ['health'], hidden: false, what_to_do: 'New text.' }), 'content/resources/x.yaml: adds or rewords something', 'hidden: false records are on the site');
});

import { needsCheck } from '../src/lib/second-check.mjs';

test('needsCheck covers every record the High stakes label job counts (#2566)', () => {
  const food = { _file: 'resources/pantry.yaml', title: 'Pantry', topics: ['food'], who_it_is_for: 'Anyone.' };
  assert.equal(needsCheck(food), true, 'a food record gets a check, as the label job marks it high-stakes');
  assert.equal(needsCheck({ _file: 'places/hall.yaml', name: 'Free lunch', interests: ['food'] }), true, 'a place with the food interest counts too');
  assert.equal(needsCheck({ _file: 'resources/line.yaml', title: 'Line', topics: ['arts'], what_to_do: 'Call 988 any time.' }), true, 'a record that names a crisis line counts');
  assert.equal(needsCheck({ _file: 'resources/h.yaml', title: 'Clinic', topics: ['health'] }), true, 'top-tier topics still count');
  assert.equal(needsCheck({ _file: 'resources/club.yaml', title: 'Book club', topics: ['arts'], what_to_do: 'Come on Tuesdays.' }), false, 'a book club needs no check');
  assert.equal(needsCheck(null), false);
});

test('takedownFile does not skip a reworded food record (#2566)', () => {
  const before = { title: 'Pantry', topics: ['food'], who_it_is_for: 'Everyone. One order a month.' };
  assert.equal(takedownFile('content/resources/pantry.yaml', null, before, { ...before, who_it_is_for: 'Anyone at all. One order a month.' }), 'content/resources/pantry.yaml: adds or rewords something');
  assert.equal(takedownFile('content/resources/pantry.yaml', null, before, { ...before, who_it_is_for: 'One order a month.' }), 'ok', 'dropping a whole sentence is still a takedown');
});
