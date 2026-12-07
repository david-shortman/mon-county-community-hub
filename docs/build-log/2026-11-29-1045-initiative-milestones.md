# Initiative milestones: a tool that files open work under the 8 initiatives

- **Date:** 2026-11-29 (UTC)
- **Who:** Claude Code (daily run)
- **For:** step 4 of "Switching over" in `docs/decisions/2026-11-24-0328-director-operating-model.md`

## What was built

- `site/src/lib/initiatives.mjs`: the 8 starting initiatives from the decision (title and goal), the items its table names by number, and rules that sort the rest. Labels come first (`needs-verification` goes to Fact checking), then words in the title. Items on `hold: legal` are paused and not filed. An item that no rule matches is left for a person or the Monday retro to sort.
- `site/scripts/initiatives.mjs`: a dry run by default. It prints the count per initiative, the unsorted items, and the proposed milestone for each item. With `--apply` it makes any missing milestone (titled as in the decision) and sets the milestone on open items that have none. Items already in a milestone, such as the Week 5 milestone, are left alone.
- `site/test/initiatives.test.mjs`: 6 tests, including word-part traps ("business" is not "bus", "workspace" is not "work").

## Dry run on 2026-11-29

331 open issues and PRs. 21 are in the Week 5 milestone and are left alone. 5 are paused (`hold: legal`).

| Initiative | Items |
|---|---|
| Get found | 4 |
| Getting through the month | 44 |
| Fact checking | 126 |
| Partners and shared data | 7 |
| Public voice | 12 |
| Explore and tools | 41 |
| Local government | 2 |
| Upkeep | 33 |
| Not sorted | 36 |

Most of the unsorted items are old epics and "Decide" items (for example #189, #248, #393, #450). The weekly retro is the natural place to file them by hand, or to say they fit none and are a new initiative or Upkeep.

## Limits

- Title words are a rough guide. A misfiled item is cheap to move: change its milestone on GitHub. Rerunning the tool never moves an item that already has a milestone.
- Milestones are free. The tool needs no account, secret or setting change.

## Cost

$0.

## A note on the High stakes check

The first PR (#2136) had the bare number 211 in the Partners rule. The High stakes check reads any changed line with 211 as a crisis line, so it labeled that PR `for:david`. The rule now matches "data-sharing" instead, the check finds nothing, and the work moved to a fresh PR so the check could run on the new diff. Nobody removed the label by hand.
