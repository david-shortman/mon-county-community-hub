# Second check verdict: read each comment on its own, and accept a URL in code marks

- **Date:** 2026-11-30 (UTC)
- **Who:** Claude Code (daily run)
- **Found on:** #2144, the first resource PR checked under the rules since 2026-11-28

## What happened

A blind checker confirmed all six claims on #2144, but `second-check.mjs verdict --pr 2144` kept failing on format, not findings:

1. **A heading in the PR body claimed other comments' tables.** The verdict joined the PR body and every comment into one text. The PR template's "## Second check (high-stakes content only)" heading then swallowed the tables that followed. That included a table the checker had marked "## Superseded second check", whose result cells read "confirmed. The fact sheet says ...".
2. **One URL kept arriving wrapped in backticks.** Two cells with the DoHS article address were stored as `` ` https://... ` ``, even after the checker sent the bare URL twice. The `^https?://` test then said the row had no source URL.

## What I changed

- `site/scripts/second-check.mjs`: the PR body and each comment are parsed separately. This matches the playbook, which already says each table is one comment that starts with "## Second check" (`safe-merge.sh` counts only those).
- `site/src/lib/second-check.mjs`: `parseTable()` strips code marks and angle brackets around the URL cell. A cell like `` `not a url` `` still fails.
- `site/test/second-check.test.mjs`: two tests.

On the real PRs: #2144 now gives "confirmed for 1 top-tier record(s)", and #1829 still gives "not needed".

## What this does not fix

#2141 is still open: page-only PRs pass as "not needed" even with a `changed` row, and `claims` leaves out `what_to_do`.

## Cost

$0.
