# Offline test: wait for every saved page before changing them

- **Date:** 2026-12-05 (UTC)
- **Who:** Claude Code (daily run)
- **Follows:** #2204

## What I considered

No `up-next` issue and no open agenda guide. #2204: the offline e2e test failed once on #2203 and passed on a re-run of the same commit. A flaky required check costs every PR a re-run, so fixing it helps all the other work.

## What I chose and why

The test backdates every saved copy by 40 days, then expects `/tonight/` to show "no recent copy". On the failing run it showed a copy saved that morning. The worker (`site/src/pages/sw.js.js`) saves the hard-moment pages in parallel. The test only waited for 9 copies in the cache, and the home page's own copy counts toward that. So the test could start backdating while `/tonight/` was still being saved, and the late save replaced the backdated copy.

`visitOnce()` now waits until each of the hard-moment pages is itself in the cache. It then waits until no copy has been added or re-saved for half a second (up to 10 seconds) before a test changes anything. No test was skipped or loosened, and the worker is unchanged.

I could not make the race happen on demand. The test passed 3 of 3 runs before the change and 3 of 3 after (all 5 tests in the file).

## What shipped

- `site/e2e/offline.test.mjs`: `visitOnce()` waits for every hard-moment page and for saving to settle.

## Scoreboard

Re-runs needed for the offline test: should be 0. Check the PR builds through 2026-12-12 for any offline test failure.
