# safe-merge: a high-stakes PR needs an approved initiative plan

- **Date:** 2026-12-01 (UTC)
- **Who:** Claude Code (daily run)
- **Follows:** #2148 and #2152 (the initiative plans)

## What I considered

`docs/COORDINATION.md` lists three conditions for merging a high-stakes PR: the checks are green, a second check is confirmed, and "The PR is inside an initiative David approved." `scripts/safe-merge.sh` checked the first two but not the third. So #1829 and #2144 merged on 2026-11-30 before any plan was approved (flagged on #2152 for David's spot-check).

## What I chose

A new `initiative_check` in `scripts/safe-merge.sh`. It runs before the second check, for any PR labeled `high-stakes`:

1. It reads the PR's milestone. No milestone means no initiative, so it refuses.
2. It turns the milestone title into the plan's file name ("Fact checking" becomes `docs/initiatives/fact-checking.md`) and reads that file from `main`.
3. It merges only if the plan's first `Status:` line starts with "Status: approved". The plan files from #2152 start as "Status: proposed", and the README there says approval is recorded by changing that line.

Takedowns are not affected: the High stakes check gives them no label.

## What shipped

- `scripts/safe-merge.sh`: `initiative_check`, called wherever the second check runs.
- `scripts/test/pr-wait.test.sh`: 4 new cases (no milestone, plan not approved, no plan file, approved plan goes on to the second check). 25 of 25 pass.

Run on the real #2159 (a confirmed second check, in "Fact checking"), it now refuses: "its initiative "Fact checking" has no approved plan". That is right until David approves the plan.

## Scoreboard

High-stakes PRs merged outside an approved initiative: 2 so far (#1829, #2144). This should stay at 2. The December 7 retro can check it.

## Cost

$0.
