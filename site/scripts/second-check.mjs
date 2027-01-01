// The blind second check (#1098, docs/playbook/second-check.md; decided on #97).
//
//   node scripts/second-check.mjs claims [--base REF] [FILE...]
//     Prints the claim packet for a checker: one row per field of each
//     top-tier record this change adds or changes (or the FILEs named, as
//     paths under content/), with no source links or notes. Give it to a
//     different session, and only it.
//
//   node scripts/second-check.mjs verdict --pr N
//   node scripts/second-check.mjs verdict --file BODY.md [--base REF]
//     Reads the PR's "Second check" tables (body and comments) and says
//     whether the PR may merge. Exit 0: confirmed, or no top-tier record
//     changed. Exit 1: missing, unfilled, or a row changed or not found.
//
//   node scripts/second-check.mjs takedown --pr N
//     Exit 0 when the PR only takes down top-tier records (deletes or hides
//     them, or drops whole sentences, fields or list items, adding nothing),
//     so it needs no second check (David, 2026-12-28, #2520). Exit 1
//     otherwise, or when a file cannot be read. scripts/safe-merge.sh runs it.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import YAML from 'yaml';
import { needsCheck, claimsFor, packetMd, parseTable, verdict, openMismatches, currentChecks, takedownFile } from '../src/lib/second-check.mjs';

const REPO = 'david-shortman/mon-county-community-hub';
const DIRS = ['orgs', 'resources', 'calendar', 'secondhand', 'boards', 'places'];
const [cmd, ...args] = process.argv.slice(2);
const opt = (n) => { const i = args.indexOf(`--${n}`); return i >= 0 ? args[i + 1] : undefined; };
const root = path.resolve('..');
const tryRun = (bin, a) => { try { return execFileSync(bin, a, { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim(); } catch { return null; } };
const git = (...a) => tryRun('git', a);
const gh1 = (p) => { const out = tryRun('gh', ['api', p]); return out == null ? null : JSON.parse(out); };
// Every page of a list endpoint, 100 at a time.
function ghAll(p) {
  const all = [];
  for (let page = 1; page <= 30; page++) {
    const got = gh1(`${p}${p.includes('?') ? '&' : '?'}per_page=100&page=${page}`);
    if (got == null) return null;
    all.push(...got);
    if (got.length < 100) break;
  }
  return all;
}

function base() {
  if (opt('base')) return opt('base');
  if (git('rev-parse', '--verify', 'origin/main')) { const mb = git('merge-base', 'origin/main', 'HEAD'); if (mb) return mb; }
  return git('rev-parse', '--verify', 'HEAD^1') ? 'HEAD^1' : null;
}

const fromDisk = (rel) => fs.readFileSync(path.join(root, 'content', rel), 'utf8');

// Records that need the check (needsCheck: top tier, or what the High stakes
// label job counts) among files (paths under content/). A file that cannot be
// read or parsed counts as top tier, so it is never skipped by mistake.
function topTier(files, read = fromDisk) {
  const out = [];
  for (const rel of files) {
    if (!DIRS.some((d) => rel.startsWith(`${d}/`)) || !/\.ya?ml$/.test(rel)) continue;
    let r; let text;
    try { text = read(rel); r = { ...YAML.parse(text), _file: rel }; } catch { out.push({ _file: rel, unreadable: true }); continue; }
    // Hidden records are off the site, so they need no check (#519).
    if (needsCheck(r, text) && r.hidden == null) out.push(r);
  }
  return out;
}

function changedFiles(b) {
  const paths = DIRS.map((d) => `content/${d}`);
  return [...new Set([
    ...(git('diff', '--name-only', '--diff-filter=AM', b, '--', ...paths) ?? '').split('\n'),
    ...(git('ls-files', '--others', '--exclude-standard', '--', ...paths) ?? '').split('\n'),
  ])].filter(Boolean).map((f) => f.replace(/^content\//, ''));
}

if (cmd === 'claims') {
  const named = args.filter((a, i) => !a.startsWith('--') && args[i - 1] !== '--base').map((f) => f.replace(/^(\.\.\/)?content\//, ''));
  const b = named.length ? null : base();
  const files = named.length ? named : b ? changedFiles(b) : [];
  const items = topTier(files).map(claimsFor).filter((it) => it.claims.length);
  if (!items.length) { console.log('No top-tier record with checkable fields in this change, so no second check is needed.'); process.exit(0); }
  console.log(packetMd(items));
} else if (cmd === 'verdict') {
  let text = '';
  let files = [];
  let read = fromDisk;
  if (opt('pr')) {
    const n = opt('pr');
    const pr = gh1(`repos/${REPO}/pulls/${n}`);
    const comments = ghAll(`repos/${REPO}/issues/${n}/comments`);
    const list = ghAll(`repos/${REPO}/pulls/${n}/files`);
    if (pr == null || comments == null || list == null) { console.error('Could not read the PR from GitHub.'); process.exit(2); }
    // Each comment is read on its own, so a "Second check" heading in one
    // never claims a table posted in another (#2144). Only comments posted
    // after the head commit count, and not the PR body (#1867).
    const head = gh1(`repos/${REPO}/commits/${pr.head.sha}`);
    text = currentChecks(comments, head?.commit?.committer?.date);
    // Read each file as it is on the PR's head, not this checkout.
    read = (rel) => {
      const out = tryRun('gh', ['api', '-H', 'Accept: application/vnd.github.raw', `repos/${REPO}/contents/content/${rel}?ref=${pr.head.sha}`]);
      if (out == null) throw new Error('unreadable');
      return out;
    };
    files = list.filter((f) => f.status !== 'removed').map((f) => f.filename).filter((f) => f.startsWith('content/')).map((f) => f.slice('content/'.length));
  } else if (opt('file')) {
    text = fs.readFileSync(opt('file'), 'utf8');
    const b = base();
    files = b ? changedFiles(b) : [];
  } else { console.error('Usage: second-check.mjs verdict --pr N | --file BODY.md'); process.exit(2); }
  const top = topTier(files, read);
  if (top.some((r) => r.unreadable)) { console.log(`Second check: could not read ${top.filter((r) => r.unreadable).map((r) => r._file).join(', ')}, so cannot tell.`); process.exit(1); }
  const rows = [].concat(text).flatMap((t) => parseTable(t));
  if (!top.length) {
    // No record needs a check, but a mismatch a checker posted (for example
    // on a page-only PR) still blocks the merge (#2141).
    const open = openMismatches(rows);
    if (open.length) { console.log('Second check: a posted table has an open mismatch.'); for (const p of open) console.log(`- ${p}`); process.exit(1); }
    console.log('Second check: not needed (no top-tier record changed).'); process.exit(0);
  }
  // Every claim in this PR's packet must have a confirmed row, so a partial
  // table, or one for another record, does not pass.
  const v = verdict(rows, top.filter((r) => !r.unreadable).map(claimsFor).filter((it) => it.claims.length));
  if (v.ok) { console.log(`Second check: confirmed for ${top.length} top-tier record(s).`); process.exit(0); }
  console.log(`Second check: not ready for ${top.map((r) => r._file).join(', ')}`);
  for (const p of v.problems) console.log(`- ${p}`);
  process.exit(1);
} else if (cmd === 'takedown') {
  const n = opt('pr');
  if (!n) { console.error('Usage: second-check.mjs takedown --pr N'); process.exit(2); }
  const pr = gh1(`repos/${REPO}/pulls/${n}`);
  const list = ghAll(`repos/${REPO}/pulls/${n}/files`);
  const cmp = pr && gh1(`repos/${REPO}/compare/${pr.base.sha}...${pr.head.sha}`);
  const mb = cmp?.merge_base_commit?.sha;
  if (pr == null || list == null || !mb) { console.log('Takedown: could not read the PR from GitHub, so cannot tell.'); process.exit(1); }
  const raw = (file, ref) => {
    const out = tryRun('gh', ['api', '-H', 'Accept: application/vnd.github.raw', `repos/${REPO}/contents/${file}?ref=${ref}`]);
    if (out == null) throw new Error('unreadable');
    return YAML.parse(out);
  };
  const inDirs = (f) => f && DIRS.some((d) => f.startsWith(`content/${d}/`)) && /\.ya?ml$/.test(f);
  const problems = [];
  let records = 0;
  // Besides the records, a takedown may only log a correction and a build
  // log, so nothing else (a page, a fact file, tonight's status) rides along.
  const allowed = (f) => inDirs(f) || f.startsWith('content/corrections/') || f.startsWith('docs/');
  for (const f of list) if (!allowed(f.filename) || (f.previous_filename && !allowed(f.previous_filename))) problems.push(`${f.filename}: not a record, a correction or a doc`);
  for (const f of list) {
    const was = f.previous_filename ?? f.filename;
    if (!inDirs(f.filename) && !inDirs(was)) continue;
    let before = null; let after = null;
    try {
      if (f.status !== 'added') before = raw(was, mb);
      if (f.status !== 'removed') after = raw(f.filename, pr.head.sha);
    } catch { problems.push(`${f.filename}: could not read it`); continue; }
    const verdict1 = takedownFile(f.filename, was, before, after);
    if (verdict1 === 'skip') continue;
    records++;
    if (verdict1 !== 'ok') problems.push(verdict1);
  }
  if (!records) { console.log('Takedown: no top-tier record changed.'); process.exit(1); }
  if (problems.length) { console.log('Takedown: no.'); for (const p of problems) console.log(`- ${p}`); process.exit(1); }
  console.log(`Takedown: yes, ${records} top-tier record(s) only lose text, so no second check is needed.`);
  process.exit(0);
} else {
  console.error('Usage: second-check.mjs claims [--base REF] [FILE...] | verdict --pr N | verdict --file BODY.md | takedown --pr N');
  process.exit(2);
}
