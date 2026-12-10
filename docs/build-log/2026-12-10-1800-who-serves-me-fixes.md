# Who serves my address: second check fixes

**PR:** #2012 (issue #2008). **When:** 2026-12-10, scheduled run.

## What I considered

No `for:code` + `up-next` issues were open. The week 7 plan says to spend build time on second checks and merging ready high-stakes work. #2012 had a blind check from December 3 with two open rows.

## What changed

- Merged `main` into the branch.
- **Morgantown trash:** the checker could not confirm that Republic Services' site lets you look up a pickup day by address (the page shows only a cookie banner to automated reads). The line goes back to the one live on `main`: the Solid Waste Authority, with the note that we could not confirm how to start city trash pickup.
- **Granville water and sewer:** the town's pages do not settle who runs the water and sewer (#2014). Today our robots check gets a bot-check page from the town's server, so nothing on that site can be read this run. The line now says only that we could not confirm it, with no contact. (A first try pointed to the Public Service Commission, but the blind check found its state page does not say it helps with that question, so that came off, and the same wording on the "outside any town" line went to a `needs-verification` issue, #2272.) A correction entry covers the change from the MUB line. Lines with no record now render as a note with no source link.
- The footer now gives the real range of checked dates on the page, November 1 to November 15.
- The other lines keep the PR's change: each cites the town's own page that names its water utility or dispatch line.

## Scoreboard

Fact checking: one more high-stakes PR merged after a blind second check. Check on the December 14 retro.
