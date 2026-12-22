# Switch-over: high-stakes vs for:david labels, and safe-merge needs a second check

Date: 2026-11-29 (UTC). Closes #2134. Initiative: Upkeep.

## What I considered

The rules changed on 2026-11-28 (#2100). Most high-stakes content now merges after an independent second check, and only a narrow list waits for David. The tools had not caught up:

- The High stakes check still labeled every such PR `for:david`.
- `safe-merge.sh` refuses every `for:david` PR.
- So none of the roughly 30 waiting help pages (initiative 2) could merge, even after a second check.

The decision file (`docs/decisions/2026-11-24-0328-director-operating-model.md`, "Switching over") lists this as steps 1 and 2, and says they merge on their own. No session had started them.

## What I chose and why

Make the tools match the rules exactly, and keep every step that guards residents:

- **`site/scripts/high-stakes-rules.mjs`**: two new helpers.
  - `waitsForDavid()` is true only for the narrow list: a change whose added or removed lines name a crisis line, any change to the crisis strip or crisis line parts or their translations, and `content/tonight/`.
  - `isTakedown()` is true when a change only removes lines and removes no crisis number.
- **`site/scripts/high-stakes.mjs`**: each hit goes through `report()`. A narrow-list line ends in `[waits for David]`. A takedown prints nothing on stdout (a note goes to stderr), so it gets no label. Every other hit prints as before. The scorecard still counts lines, so it keeps working.
- **`.github/workflows/high-stakes.yml`**: labels `for:david` when any line is marked, and otherwise `high-stakes`. It creates the `high-stakes` label if it is missing.
- **`scripts/safe-merge.sh`**: a `high-stakes` PR is refused until two things are true. A comment starting `## Second check` is on the PR. And `node scripts/second-check.mjs verdict --pr N` passes. The verdict alone is not enough, because it says "not needed" for a PR that changes only pages and no records. The label is checked again right before the merge.
- Self-test: 10 new cases, all passing. Tested on real PRs: #2024's `stay-tonight.astro` change waits for David (it changes a line with a crisis number), and its housing records are `high-stakes`. #2054 is `high-stakes`, not a takedown, because it also changes a checked date.

## Not covered

The check can't see these, so authors still label them by hand: "starts a new initiative", "deletes a whole section", and "speaks for the project". The rules also say a high-stakes PR must be inside an approved initiative, but the milestones (switch-over step 4) don't exist yet, so `safe-merge.sh` can't check that. `docs/playbook/second-check.md` still says shelter, crisis, food and benefits PRs "stay for:david either way". That page needs updating to the new rules, as a separate change.

Already-open PRs keep their `for:david` label until they get a new commit, when the check runs again. Re-sorting them is switch-over step 5.

## Scoreboard

High-stakes PRs that can merge after a second check: from 0 to any that gets one. Check on 2026-12-01 that a new housing or food PR is labeled `high-stakes`, not `for:david`.
