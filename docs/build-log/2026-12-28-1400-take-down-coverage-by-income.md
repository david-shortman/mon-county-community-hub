# Take down /coverage-by-income/ (14-day default)

- **Date:** 2026-12-28
- **Who:** Claude Code (GitHub Actions)
- **Issue:** #2501

## What changed

Applied the 14-day default from the December 14 (#2305) and December 21 (#2381) decision lists. David did not answer, so the page is down.

- Removed `site/src/pages/coverage-by-income.astro`, `site/src/components/CoverageLadder.astro` and `site/src/lib/coverage-ladder.mjs`.
- Removed its line in `llms.txt` and the link to it on `/apply-for-medicaid/`.
- The issue said `apply-for-medicaid` used the tool. It only linked to the page, so there was no tool to remove there.
- Kept the seven fact records in `content/facts/coverage/` and the two discoveries. Updated one comment in `poverty-guidelines-2026.yaml` that named the page.

## How to undo

Revert the PR.

Cost: $0.
