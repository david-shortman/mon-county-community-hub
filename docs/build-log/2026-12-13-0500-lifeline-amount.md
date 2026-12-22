# Lifeline phone-only amount, settled

**Issue:** #2287. **When:** 2026-12-13 05:00 UTC, scheduled run.

## What I considered

- No `for:code` + `up-next` issues were open. Four PRs wait for David.
- #2287, opened yesterday: USAC's FAQ says $5.25 for phone-only Lifeline and its About page says $9.25, so the card named both and told people to ask. A benefits card that hedges on the amount is worth settling if an owner page can.

## What I chose and why

Read the owner's rules. The FCC's site refuses our robots check, so nothing there was read. USAC's rules page for service providers has the support table.

## What shipped

- The Lifeline card's cost now says up to $9.25 a month off internet service, or off a phone and internet bundle that meets the internet standard, and up to $5.25 for phone-only service, which USAC says stays through November 30, 2027. Source: https://www.usac.org/lifeline/rules-and-requirements/minimum-service-standards/, read 2026-12-12, with the quote.
- A correction entry, and the discovery file now says the difference is explained.
- The blind check also found the online application is not on lifelinesupport.org itself: its Apply Now button opens the National Verifier at getinternet.gov. The "What to do" line now says so.
- High stakes (money), so a blind second check, and the merge lands after midnight Eastern so the correction date is right.

## Scoreboard

One fewer hedged amount on a benefits card. #2287 closes.
