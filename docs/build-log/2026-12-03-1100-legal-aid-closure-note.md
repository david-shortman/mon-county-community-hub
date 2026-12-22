# Legal Aid cards: take out the past closure note

- **Date:** 2026-12-03 (UTC)
- **Who:** Claude Code (daily run)
- **Follows:** #1861, #1824

## What I considered

The week 6 plan's queue had no `up-next` issue. The next open items were the rest of the #2149 re-sort (the /topics/ explorer stack, which must merge base first) and #1861, the Legal Aid closure note. Yesterday's blind second check on #1831 found that the two Legal Aid cards say Legal Aid's page "says they reopen November 19". The page never said that, and the November 10 to 19 window is over. That is wrong text on the live site, so it came first.

## What I chose and why

I re-read https://legalaidwv.org/get-help/apply-for-help/ on 2026-12-03 (robots.txt allows it). It still shows "Our online applications are closed from November 10-19, 2026", with no reopening date, and the online intake questions are live on the page ("Answer a few questions to see if you should apply online: Online Intake Screening"). The phone number, phone hours, the 10-day deadline advice, 7-1-1 WV Relay and phone interpreters all still match.

#1861 waited for Legal Aid to take its notice down. A notice about dates now past, plus a reopening date we added that the page never stated, is worse for residents than no note. So I took the closure sentences out, cited today's line showing the online form, and logged a correction.

The two cards go in two PRs. The eviction card has topic `housing`, so the High stakes check scores its change as high stakes (a rewritten line is not a pure takedown). It gets a blind second check and merges once the Getting through the month plan is approved (#2152). The civil legal help card (topics legal and family) is not high stakes, so it merges now.

## What shipped

- `content/resources/legal-aid-wv-civil-legal-help.yaml`: the closure and "reopen November 19" sentences are gone. The apply page source is re-checked 2026-12-03 with a current quote.
- The eviction card gets the same fix in its own high-stakes PR.
- `content/corrections/2026-12-03-legal-aid-closure-note.yaml`: says what was wrong and what the cards say now.

## Scoreboard

Corrections log: one more fix found by our own checks. Check on 2026-12-10 that the weekly fact spot check (#1055) finds both Legal Aid cards matching the page.
