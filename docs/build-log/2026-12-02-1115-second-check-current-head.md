# Second check verdict: only checks posted after the head commit count

- **Date:** 2026-12-02 (UTC)
- **Who:** Claude Code (daily run)
- **Found on:** #1867, while re-sorting old PRs (#2149)

## What happened

A blind check on #1867 marked one claim `not found`: the Lifeline record says using the Companies Near Me tool is "free", and no Lifeline page says so. The fix is to take that claim off. But `second-check.mjs verdict --pr` read every table on the PR, both the old comments and the table in the PR body. So the old `not found` row would block the PR forever, even after the claim was gone and a new check passed. The PR body's table also showed up as rows with "no result", because the author filled in the claims there.

## What I changed

- `currentChecks()` in `site/src/lib/second-check.mjs`: only comments posted after the head commit count, and the PR body never does. This is the same rule `scripts/safe-merge.sh` already uses to decide whether a second check exists.
- `site/scripts/second-check.mjs` uses it for `verdict --pr`.
- A test in `site/test/second-check.test.mjs`.

On the real PRs: #1948 still passes, and #1867 now shows only its real open mismatch ("free" not found), not the PR body's template rows.

## Cost

$0.
