# Initiative plans for David to approve

- **Date:** 2026-11-30 (UTC)
- **Who:** Claude Code (daily run)
- **Issue:** #2148, first in the week 6 build queue

## What I considered

Under the rules since 2026-11-28, a high-stakes PR merges after a second check only if it sits inside an initiative David approved. None of the 8 initiatives had a written plan, so none was approved. About 20 ready help pages wait on that.

## What I chose

One short plan per initiative in `docs/initiatives/`, plus a README. Each plan gives the goal and its measure, what it covers, the sources it relies on, what stays out, and how PRs inside it merge. The numbers come from the week 5 retro, the scoreboard and the milestones as of 2026-11-30. All 8 go in one PR, so David can approve them in one sitting, starting with "Getting through the month" and "Fact checking".

Each plan starts with "Status: proposed". The README says approval is recorded by changing that line, so a later tool (for example `safe-merge.sh`) can read it.

## A rule this run found was missed

#1829 (2026-11-30, 00:00 UTC) and #2144 (2026-11-30, 05:24 UTC) are high-stakes PRs that merged after a second check, but before any initiative plan was approved. So the third condition in `docs/COORDINATION.md` was not met. Both changes are small corrections to live pages, and both second checks confirmed every claim. They are listed on the PR for David's spot-check. `safe-merge.sh` does not check initiative approval yet. A follow-up can make it read the plan's status line once plans are approved.

## What shipped

`docs/initiatives/README.md` and 8 plan files.

## Scoreboard

Open `for:david` PRs: 46. The ready help pages in "Getting through the month" can start to merge once David approves that plan. Week 6 goal: at least 5 merge by 2026-12-06.

## Cost

$0.
