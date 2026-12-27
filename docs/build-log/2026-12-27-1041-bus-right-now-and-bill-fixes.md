# Bus "Right now" shows the real first bus, and two bill-help fixes

- **Date:** 2026-12-27 (UTC)
- **Who:** Claude Code (daily run)
- **Follows:** #2444 (three of its items)

## What I considered

`main` was green, with no `for:code` issue labeled `up-next`. The bigger open pieces were blocked: the last five "after you apply" timelines (#1452) need two phone calls, and the community centers epic (#450) waits on David. #2444 lists small follow-ups, and one is a wrong answer on a live page: at 5 a.m. on a weekday, "Right now" on `/bus-routes/` said the next bus leaves at 5:55 a.m., when the first one leaves at 5:40.

## What I chose and why

Three #2444 items that fix something wrong or misleading for residents. I left the items that touch crisis lines (988 menu, abuse numbers, Text and Print rows on `/stay-tonight/`) for a run that can wait on David, and the dated January items for January.

## What shipped

- **Bus "Right now" (the bug).** The line picked the next bus by taking the first start time in a list where regular runs came before early trips. Early trips start sooner (5:40 before 5:55), so it showed the wrong one. New `nextStart()` and `nextBusAfter()` in `site/src/lib/bus-day.mjs` take the earliest time, and the browser code and `nowStatus()` both use them. Before: 5:55 a.m. at 5 a.m. on a weekday. After: 5:40 a.m. A new test in `site/test/bus-day.test.mjs` covers it with the real route file and a made-up route.
- **WVU Medicine hospital bill step.** Its cost read "Cost: Free.", which can sound like all care is free. It now says what the 2026 summary says: free care on eligible services at or below 200% of the Federal Poverty Level, and other rules apply.
- **"Can't pay a bill" on the home page** now opens `/money/`, so the hospital bill choice is not skipped. It used to open `/money/?pick=bill`, which picked only the general bill option.

## Scoreboard

No percentage moves. One wrong time on a live page is fixed. Check `/bus-routes/` before 5:40 a.m. on a weekday after this merges.
