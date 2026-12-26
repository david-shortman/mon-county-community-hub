# Source check board shows its list again: saved state moves to hidden comments

- **Date:** 2026-12-26 (UTC)
- **Who:** Claude Code (daily run)
- **Follows:** #2481

## What I considered

`main` was green. #2481 was the only `for:code` issue labeled `up-next`. The Source check board (#506) said "29 to re-check" but listed none of them, so nobody working the queue could see what to fix. Cloud sessions and Duet cannot open the run summary (403).

## What I chose and why

#2481. The cause is in `site/scripts/source-issue.mjs`: the body held both the list and the hidden saved state (each page's fingerprint from the last run). The state has grown to about 123,000 characters, more than an issue body can hold, so the room left for the list was a negative number, and `slice(0, room)` cut the list to nothing.

I moved the saved state out of the body instead of shrinking it. It will keep growing as the site cites more pages, and a fixed share would break again.

## What shipped

- The board body now holds only the intro and the list. If the list alone is ever too long, it is cut at a line break, and the room can never go below zero.
- The saved state goes in hidden comments on the same issue, split into parts of 60,000 characters ("Saved page fingerprints for the daily Source check, part 1 of 3"). Each run edits those comments, adds parts it needs, and deletes parts it no longer needs.
- `get-state` reads the parts back. If any part is missing, it falls back to state in the body, which is where older runs kept it. So the first run after this merges still reads yesterday's fingerprints.
- New test `site/test/source-issue.test.mjs` covers a state over twice the body limit, a very long list, reading parts in any order, a missing part, and the old body format.

Before the fix, with a test state of that size, the old `issueBody()` returned the "Cut short" note and none of the list. After it, every item is there.

No workflow permissions change. `issues: write` already covers comments.

## Scoreboard

The number to watch: items listed on #506 should equal the count in its title after the next daily run (11:41 UTC). Check 2026-12-27.

## After review

The review pointed out that if a run stopped partway through saving, parts from two runs could be joined into one bad state. Each part now carries its run's tag, and `get-state` joins parts only when every tag and count match; otherwise it falls back as before. A test covers mixed parts. The other suggestion, pruning fingerprints for pages no longer cited, already happens: each run saves only the pages it checked.
