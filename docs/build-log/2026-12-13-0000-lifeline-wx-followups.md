# Lifeline and weatherization cards: follow-ups from the blind check

**Issue:** #2271. **When:** 2026-12-13 00:00 UTC, scheduled run.

## What I considered

- No `for:code` + `up-next` issues were open. Three PRs wait for David (#2278, #2282, #2284).
- #1452 (more "where you are" lines) waits on #1164 and #1223; #1412 waits on #1413; #407 (last bus back) needs every stop, and our route lists name main stops only, so a "nearest stop" could be wrong.
- #2271 came from the December 10 blind check: the Lifeline card's "Who it's for" was a long block that left out the survivor path, and renters on the weatherization card were not told what their landlord agrees to.

## What shipped

- **Lifeline:** "Who it's for" is now three short sentences: benefits like SNAP, Medicaid or SSI, or low income; survivors of domestic violence, human trafficking or related crimes can also qualify; one discount per household. The benefit list, the income limits and the survivor rules (a line separation request, money trouble, and the wider 200% income, WIC, school meals or Pell Grant path) moved to notes. Re-read on USAC's How to Qualify page, 2026-12-12.
- **Weatherization:** a note for renters from the application's Rental Release and Agreement form: the landlord agrees not to raise the rent for two years because of the work, and unless the owner also qualifies, is expected to pay 25% of the cost. The PDF is a scan; the page was read as an image on 2026-12-12, and the source now carries the quote.
- The third check found USAC's pages disagree on phone-only service ($5.25 in the FAQ, $9.25 on the About page). The Lifeline cost line now gives $9.25 for internet or bundled service and names both phone-only amounts, with a correction, a discovery file and #2287.
- Both cards are high stakes, so the PR goes through a blind second check. The first check found the Lifeline benefits note left out public housing and other programs USAC lists (it now says "include" and points to the full list), and that no owner page says the Westover office hands out the weatherization application (the card now gives the questions line printed on the application, 304-457-3420, extension 1302 or 1312, with a correction entry).

## Scoreboard

Plain language: the Lifeline "Who it's for" line drops from a long block to three short sentences. Check the grade on the next plain-language run.
