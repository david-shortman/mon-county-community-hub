#!/usr/bin/env node
// Files every open issue and PR under one of the 8 initiative milestones
// (switch-over step 4 in docs/decisions/2026-11-24-0328-director-operating-model.md).
//
//   node scripts/initiatives.mjs            dry run: print the proposed sort and counts
//   node scripts/initiatives.mjs --apply    make any missing milestones, then set the
//                                           milestone on open items that have none
//
// Items already in a milestone (such as a week milestone) are left alone, and so are
// paused (hold: legal) and unmatched items, which the report lists for a person to sort.
import { execFileSync } from 'node:child_process';
import { INITIATIVES, classify, byKey } from '../src/lib/initiatives.mjs';

const REPO = process.env.REPO || 'david-shortman/mon-county-community-hub';
const apply = process.argv.includes('--apply');

function gh(args, input) {
  return execFileSync('gh', ['api', ...args], { encoding: 'utf8', input, maxBuffer: 64 * 1024 * 1024 });
}

function openItems() {
  const out = gh([`repos/${REPO}/issues?state=open&per_page=100`, '--paginate', '--jq',
    '.[] | {number, title, pr: (.pull_request != null), milestone: (.milestone.title // null), labels: [.labels[].name]}']);
  return out.trim().split('\n').filter(Boolean).map((l) => JSON.parse(l));
}

function milestones() {
  const out = gh([`repos/${REPO}/milestones?state=all&per_page=100`, '--paginate', '--jq', '.[] | {number, title}']);
  return new Map(out.trim().split('\n').filter(Boolean).map((l) => JSON.parse(l)).map((m) => [m.title, m.number]));
}

const items = openItems();
const counts = Object.fromEntries(INITIATIVES.map((i) => [i.key, 0]));
const todo = [];
const unsorted = [];
let kept = 0;
let paused = 0;
for (const it of items) {
  if (it.milestone) { kept++; continue; }
  const key = classify(it);
  if (key) { counts[key]++; todo.push([it, key]); }
  else if (it.labels.includes('hold: legal')) paused++;
  else unsorted.push(it);
}

console.log(`${items.length} open items. ${kept} already have a milestone and are left alone. ${paused} are paused (hold: legal).`);
for (const i of INITIATIVES) console.log(`  ${i.title}: ${counts[i.key]}`);
console.log(`  Not sorted (no rule matched): ${unsorted.length}`);
for (const it of unsorted) console.log(`    #${it.number} ${it.title}`);

if (!apply) {
  for (const [it, key] of todo) console.log(`#${it.number}\t${byKey(key).title}\t${it.title}`);
  console.log('Dry run. Run with --apply to make the milestones and file these items.');
  process.exit(0);
}

const have = milestones();
for (const i of INITIATIVES) {
  if (have.has(i.title)) continue;
  const m = JSON.parse(gh([`repos/${REPO}/milestones`, '-X', 'POST', '-f', `title=${i.title}`, '-f', `description=Initiative: ${i.goal}. See docs/decisions/2026-11-24-0328-director-operating-model.md`]));
  have.set(i.title, m.number);
  console.log(`Made milestone "${i.title}" (#${m.number}).`);
}
let filed = 0;
for (const [it, key] of todo) {
  gh([`repos/${REPO}/issues/${it.number}`, '-X', 'PATCH', '-F', `milestone=${have.get(byKey(key).title)}`]);
  filed++;
}
console.log(`Filed ${filed} items.`);
