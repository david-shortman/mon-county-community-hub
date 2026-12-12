# LIEAP card after the regular window closed

**Issue:** #2255. **When:** 2026-12-12 05:00 UTC, scheduled run.

## What I considered

- No `for:code` + `up-next` issues were open.
- #2255 was set for December 12: regular LIEAP ran through Friday, December 11, and the LIEAP card still said DoHS "takes applications" through that date. A dated fact going stale is a wrong fact on the live site.

## What I chose and why

Update the card now, and merge only after midnight Eastern on December 12, so the page never says the window passed while it was still open.

## What shipped

- Re-read 2026-12-11 (Eastern): the DoHS news page and the Bureau for Family Assistance LIEAP page. Neither shows an extension of regular LIEAP or an Emergency LIEAP opening for this winter. The LIEAP page still says "Emergency LIEAP opening will be announced."
- The card now says DoHS took regular applications from November 30 through December 11, 2026 (or until money ran out), that the date has passed, and that DoHS will announce when Emergency LIEAP opens. Emergency LIEAP is for a shutoff notice or running out of fuel, in person at a DoHS office. The "how to apply" steps for the closed window came off.
- A correction entry (kind `outdated`) records the change.
- The date chips on `/utility-bills/` and `/file-today/` already drop off after December 11 on their own.

## Scoreboard

Getting through the month: LIEAP facts stay current. When DoHS announces Emergency LIEAP, add its dates (the next step on #2255). Check the DoHS news page again on December 15.
