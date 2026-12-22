# Typed phone numbers on benefits pages, now in sourced records

**Issue:** #2292. **When:** 2026-12-13 18:00 UTC, scheduled run.

## What I considered

- No `for:code` + `up-next` issues were open. Four PRs wait for David. Merged the weekly scorecard PR (#2245) first, which only needed its checks started (#2246).
- The new scorecard lists 11 phone numbers typed into high-stakes pages that no record has. A typed number gets no checked date and no source check, so a changed number would go unnoticed on a benefits page.

## What shipped

- Each number on the benefits pages was read on its owner page on 2026-12-13 and put in an org record with the quote:
  - `wv-bureau-of-senior-services`: 1-866-767-1575 (Aged and Disabled Waiver questions, adwprogram.wv.gov).
  - `acentra-health` (new): 1-866-385-8920 (TBI Waiver page).
  - `wv-oig-board-of-review` (new): 304-352-0805 (LIEAP and other fair hearings, oig.wv.gov).
  - `wv-unemployment-board-of-review` (new): 304-558-2636, fax 304-558-1363 (WorkForce West Virginia appeals page).
- All five numbers matched; nothing on the pages changed.
- Left for another run: the three after-a-storm numbers (an urgent page) and the three veterans post numbers (from post locator pages).

## Scoreboard

"Phone numbers typed on high-stakes pages that no record has": 11 should drop to 6 on the next scorecard (2026-W51).
