# Scorecard workflow: when its PR cannot merge, say the step that works

- **Date:** 2026-12-04 (UTC)
- **Who:** Claude Code (daily run)
- **Follows:** #2191, #2155, #2154

## What I considered

No `up-next` issue and no open agenda guide. #407 (last bus back on listings) came off David's list on November 30, but Mountain Line's schedule feed still fails (https gives no connection, http answers 403), and asking Mountain Line for a feed is outreach, so it stays blocked. #2191 is the fix for a hand step every weekly scorecard has needed.

## What I chose and why

The workflow now opens its PR (#2154 shows that), but a PR opened with the workflow's own token starts no other workflows. Its required checks never run, `gh pr merge` fails, and the old fallback told a session to copy two files by hand from an issue. What actually works is pushing a merge of `main` into the bot's branch, which starts the checks and keeps the script's files as they are.

So the fallback now has two cases. If the PR opened but did not merge, the issue names the PR and lists that step. If the PR could not open at all, the issue still carries both files, as before. Starting the checks from the workflow itself, or changing the branch rule, would need repo settings or a separate token, which are David's.

## What shipped

- `.github/workflows/scorecard.yml`: the two-case fallback. Tested all three paths (merged, open but not merged, not opened) with stand-in `git` and `gh` commands.
- `docs/scorecard/README.md`: says what really happens each week now.

## Scoreboard

Hand steps per scorecard week: from copying two files to one push. Check on Monday 2026-12-07, when the W50 run opens its issue.
