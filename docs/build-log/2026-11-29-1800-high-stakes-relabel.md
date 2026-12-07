# High stakes check takes back a for:david it added

- **Date:** 2026-11-29 (UTC)
- **Who:** Claude Code (daily run)
- **Issue:** #2139, for step 5 of "Switching over" in `docs/decisions/2026-11-24-0328-director-operating-model.md`

## What I considered

- Step 5 says high-stakes PRs get second checks and merge. Of the 51 open `for:david` PRs, 29 got that label from the High stakes check under the old rules, 21 from a session by hand and 1 from the Claude GitHub Action.
- The check only adds labels. A re-run after #2135 would add `high-stakes` and leave `for:david`, and `scripts/safe-merge.sh` refuses any `for:david` PR. So none of the 29 could move without someone removing the label by hand, which would be a quiet way around a refusal.
- Removing every `for:david` on high-stakes PRs would also strip labels sessions added on purpose (for example a PR that speaks for the project).

## What I chose

A new last step in `.github/workflows/high-stakes.yml`. When the check's result is not `for:david` and the PR has `for:david`, it looks up who added that label last. Only if it was `github-actions[bot]` (this check is the only automation that adds `for:david` to PRs) does it remove the label and leave a comment saying why and how to put it back. Otherwise it keeps the label and says who added it in the run summary. `docs/playbook/second-check.md` says how an older PR gets re-checked: merge `main` into its branch.

## What shipped

- `.github/workflows/high-stakes.yml`: the "Take back a for:david this check added" step.
- `docs/playbook/second-check.md`: one paragraph on re-checking older PRs.

## Scoreboard

Open `for:david` PRs: 51 today. This alone moves nothing. As older high-stakes PRs get `main` merged in, the bot-added labels that no longer fit come off. Check on 2026-12-06 that the count of open `for:david` PRs is lower and that none of the 21 hand-added labels were removed.

## Cost

$0.
