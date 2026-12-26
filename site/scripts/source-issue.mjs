#!/usr/bin/env node
// Keeps one open "Source check" issue in step with the source check (#16).
// Used by .github/workflows/sources.yml.
//
// The issue is a standing board: its title says whether anything needs a
// re-check, and it carries the `for:duet` label only while something does.
// Its body holds the list of what to re-check. Each page's fingerprint from the
// last run is saved in hidden comments on the same issue ("source-state-part"),
// split into pieces under GitHub's size limit, so the workflow can spot changed
// pages without writing to the repo and the list always has room (#2481).
// Older runs kept the state in the body; get-state still reads that.
//
// Usage:
//   node scripts/source-issue.mjs get-state STATE.json
//   node scripts/source-issue.mjs update REPORT.json REPORT.md
// Env: GITHUB_TOKEN, GITHUB_REPOSITORY, RUN_URL.
//
// Watched pages (content/watch/*.yaml, #166): when any of them changed, it also
// opens one grouped issue per watch list with the `source-changed` label, or
// adds a comment to that list's issue if one is still open. A person closes it
// after re-checking. It never edits content.
// Plain fetch on purpose: the repo allows only a short list of actions.
import fs from 'node:fs';
import { alertMd } from './watch.mjs';
import { packState } from './check-sources.mjs';

const LABEL = 'source-check';
const TODO_LABEL = 'for:duet';
const CHANGED_LABEL = 'source-changed';
const API = 'https://api.github.com';
const MAX_BODY = 60_000; // GitHub's limit is 65,536 characters
const PART_SIZE = 60_000; // characters of saved state per hidden comment
// Each part carries its run's tag, so parts from two runs are never joined.
const PART_RE = /<!-- source-state-part (\d+)\/(\d+)(?: run (\S+))?: (.*?) -->/s;

export function readState(body) {
  const m = body?.match(/<!-- source-state: (.*?) -->/s);
  if (!m) return {};
  try { return JSON.parse(m[1]); } catch { return {}; }
}

// Saved state split into comment bodies of at most PART_SIZE characters of JSON
// each. The JSON holds only URL hashes and fingerprints, never "-->".
export function stateParts(packed, size = PART_SIZE, run = String(Date.now())) {
  const json = JSON.stringify(packed);
  const n = Math.max(1, Math.ceil(json.length / size));
  const parts = [];
  for (let i = 0; i < n; i++) {
    parts.push(`Saved page fingerprints for the daily Source check, part ${i + 1} of ${n}. The workflow updates this comment. Please do not edit it.\n<!-- source-state-part ${i + 1}/${n} run ${run}: ${json.slice(i * size, (i + 1) * size)} -->`);
  }
  return parts;
}

// The part number of a saved-state comment, or 0 if it is not one.
export const partIndex = (body) => Number(body?.match(PART_RE)?.[1] || 0);

// Rebuild the saved state from the issue's comments. Every part must come from
// the same run (same tag and count); otherwise it returns null and the caller
// falls back.
export function readStateParts(comments = []) {
  const parts = new Map();
  const sets = new Set();
  let total = 0;
  for (const c of comments) {
    const m = c?.body?.match(PART_RE);
    if (!m) continue;
    total = Number(m[2]);
    sets.add(`${m[2]} ${m[3] || ''}`);
    parts.set(Number(m[1]), m[4]);
  }
  if (!total || sets.size !== 1) return null;
  let json = '';
  for (let i = 1; i <= total; i++) {
    if (!parts.has(i)) return null;
    json += parts.get(i);
  }
  try { return JSON.parse(json); } catch { return null; }
}

export function needsLook(report) {
  return report.broken.length + report.moved.length + report.phones_missing.length;
}

export function title(report) {
  const n = needsLook(report);
  return n ? `Source check: ${n} to re-check` : 'Source check: all clear';
}

export function issueBody(report, md, runUrl) {
  const head = [
    'The Source check workflow updates this issue every day. It never closes. It has the `for:duet` label only while something needs a re-check.',
    '',
    'What to do: for **Broken**, **Moved** and **Phone** items, open the source, find the current page or number, update the entry and its `checked` date, and fix the link. **Changed** pages are a hint to re-check facts, not a problem. Rules and how it works: `content/source-rules.yaml` and `site/scripts/check-sources.mjs`.',
    '',
    `Latest run: ${runUrl}`,
    '',
  ].join('\n');
  // The saved state lives in its own comments (stateParts), so the list gets
  // the whole body. If the list alone is too long, cut it at a line break.
  let text = md;
  const room = Math.max(0, MAX_BODY - head.length - 200);
  if (text.length > room) {
    const cut = text.lastIndexOf('\n', room);
    text = `${text.slice(0, cut > 0 ? cut : room)}\n\n(Cut short. The full list is in the run summary.)`;
  }
  return head + text;
}

export const groupMarker = (group) => `<!-- watch-group: ${group} -->`;

export function watchIssue(g, { runUrl = '', today = '' } = {}) {
  return {
    title: `${g.issue_title}: re-check before changing the site`,
    body: [
      `The daily Source check watches the pages in \`${g.file}\` closely and opens this issue when one of them changes. New changes are added as comments while it is open. Close it once every page below has been re-checked.`,
      '',
      alertMd(g, { runUrl, today }),
      '',
      groupMarker(g.group),
    ].join('\n'),
  };
}

async function main() {
  const [cmd, a, b] = process.argv.slice(2);
  const repo = process.env.GITHUB_REPOSITORY;
  const token = process.env.GITHUB_TOKEN;
  const headers = { Authorization: `Bearer ${token}`, Accept: 'application/vnd.github+json', 'User-Agent': 'mon-county-source-check' };
  async function gh(method, p, body) {
    const res = await fetch(`${API}${p}`, { method, headers, body: body ? JSON.stringify(body) : undefined });
    if (!res.ok) throw new Error(`${method} ${p}: ${res.status} ${await res.text()}`);
    return res.status === 204 ? null : res.json();
  }
  const findIssue = async () => (await gh('GET', `/repos/${repo}/issues?state=all&labels=${LABEL}&sort=created&direction=desc&per_page=10`))
    .filter((i) => !i.pull_request)[0] ?? null;

  // Every comment on the board issue, page by page (--paginate can stop early).
  async function allComments(number) {
    const out = [];
    for (let page = 1; page < 50; page++) {
      const batch = await gh('GET', `/repos/${repo}/issues/${number}/comments?per_page=100&page=${page}`);
      out.push(...batch);
      if (batch.length < 100) break;
    }
    return out;
  }

  if (cmd === 'get-state') {
    const issue = await findIssue();
    if (!issue) {
      fs.writeFileSync(a, '{}');
      console.log('No Source check issue yet; starting fresh.');
      return;
    }
    const fromParts = readStateParts(await allComments(issue.number));
    fs.writeFileSync(a, JSON.stringify(fromParts ?? readState(issue.body)));
    console.log(fromParts ? `State read from the saved-state comments on #${issue.number}.` : `State read from the body of #${issue.number}.`);
    return;
  }
  if (cmd !== 'update') throw new Error('Usage: source-issue.mjs get-state FILE | update REPORT.json REPORT.md');

  const report = JSON.parse(fs.readFileSync(a, 'utf8'));
  const md = fs.readFileSync(b, 'utf8');
  try { await gh('POST', `/repos/${repo}/labels`, { name: LABEL, color: '0e8a16', description: 'The daily Source check board (#16)' }); }
  catch (e) { if (!/422/.test(e.message)) throw e; }

  const body = issueBody(report, md, process.env.RUN_URL || '');
  let issue = await findIssue();
  const labels = needsLook(report) ? [LABEL, TODO_LABEL] : [LABEL];
  if (!issue) {
    issue = await gh('POST', `/repos/${repo}/issues`, { title: title(report), body, labels });
    console.log(`Opened #${issue.number}.`);
  } else {
    await gh('PATCH', `/repos/${repo}/issues/${issue.number}`, { title: title(report), body, labels, state: 'open' });
    console.log(`Updated #${issue.number}.`);
  }

  // Save this run's fingerprints in the hidden state comments: edit the ones
  // that are there, add any new parts, and delete parts no longer needed.
  const parts = stateParts(packState(report.state));
  const old = (await allComments(issue.number)).filter((c) => partIndex(c.body)).sort((x, y) => partIndex(x.body) - partIndex(y.body));
  for (let i = 0; i < parts.length; i++) {
    if (old[i]) await gh('PATCH', `/repos/${repo}/issues/comments/${old[i].id}`, { body: parts[i] });
    else await gh('POST', `/repos/${repo}/issues/${issue.number}/comments`, { body: parts[i] });
  }
  for (const c of old.slice(parts.length)) await gh('DELETE', `/repos/${repo}/issues/comments/${c.id}`);
  console.log(`Saved state in ${parts.length} comment(s) on #${issue.number}.`);

  // One grouped issue per watch list that had changes this run.
  const changed = (report.watch || []).filter((g) => g.alerts.length);
  if (!changed.length) return;
  try { await gh('POST', `/repos/${repo}/labels`, { name: CHANGED_LABEL, color: 'fbca04', description: 'A watched source page changed; a person re-checks it (#166)' }); }
  catch (e) { if (!/422/.test(e.message)) throw e; }
  const open = (await gh('GET', `/repos/${repo}/issues?state=open&labels=${CHANGED_LABEL}&per_page=50`)).filter((i) => !i.pull_request);
  const opts = { runUrl: process.env.RUN_URL || '', today: report.checked_at.slice(0, 10) };
  for (const g of changed) {
    const mine = open.find((i) => i.body?.includes(groupMarker(g.group)));
    if (mine) {
      await gh('POST', `/repos/${repo}/issues/${mine.number}/comments`, { body: alertMd(g, opts) });
      console.log(`Added ${g.alerts.length} changed pages to #${mine.number}.`);
    } else {
      const created = await gh('POST', `/repos/${repo}/issues`, { ...watchIssue(g, opts), labels: [CHANGED_LABEL, TODO_LABEL] });
      console.log(`Opened #${created.number} for ${g.alerts.length} changed pages.`);
    }
  }
}

if (process.argv[1] && import.meta.url === new URL(`file://${process.argv[1]}`).href) {
  main().catch((err) => { console.error(err); process.exit(1); });
}
