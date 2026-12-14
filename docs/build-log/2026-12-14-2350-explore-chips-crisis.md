# Explorer chips: no chip page names a crisis line, checked on the built page (#2307)

**Issue:** #2307. **When:** 2026-12-14 23:50 UTC, scheduled run.

## What I considered

- `main` was green, and no `for:code` + `up-next` issues were open. Items 1 and 2 of the week 8 queue wait on David, and item 3 shipped in the last run.
- #2307 came out of that run's second check on #2040. The Topics explorer is now live, and David's condition for it (2026-12-07) was "crisis line items stay out of explorer". The chip rule in `content/explore-chips.yaml` puts it more strictly: no page that names 988, 211 or 911 goes in a chip. But the test read only each page's `.astro` source, so text from components slipped through.

## What shipped

- `site/test/explore-chips.test.mjs` now also reads each chip and starter page from `dist/` after the build. Shared furniture comes out first: the crisis strip, the "listings may be out of date" notice, and a door page's "Rather talk to a person? Call 211" and no-match notes. Then any 988, 211 or 911, or a named crisis line, fails the test. The word "crisis" alone does not count, since one thrift shop's page says its money goes to "a home and school for boys in crisis".
- The new test found five chip pages; four name a line in their own text and come out of the chips:
  - `/care/` (its "Can't wait" box with 988 and 911)
  - `/help/what-help/` ("Not sure? Call 211")
  - `/no-insurance/` and `/choosing-a-care-home/` ("call 911" in an emergency)
- "Stay well" now lists `/flu-shots/`, `/diabetes-and-weight/`, `/health-department/`, `/staying-active/` and `/medical-rides/`. "Help a neighbor", "Save money" and "Getting older" each lose one page and still have 5 to 7.
- `/grow/` stays: its only 211 mentions are the shared door notes.

This removes chips only and changes no crisis text, so it does not wait for David.

## Scoreboard

Chip pages whose own text names a crisis line: 4 to 0, held at 0 by the test from now on.
