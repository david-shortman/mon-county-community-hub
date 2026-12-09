# Legal Aid eviction card: take out the past closure note

- **Date:** 2026-12-03 (UTC)
- **Who:** Claude Code (daily run)
- **Follows:** #1861; the civil legal help card got the same fix in its own PR (see `2026-12-03-1100-legal-aid-closure-note.md`)

## What I considered

The eviction card says Legal Aid's online applications are closed November 10 to 19, 2026, and that its page "says they reopen November 19". The page never said that (yesterday's blind check on #1831), and the window is over.

## What I chose and why

I re-read https://legalaidwv.org/get-help/apply-for-help/ on 2026-12-03. The old notice is still up with no reopening date, and the online intake questions are live ("Answer a few questions to see if you should apply online: Online Intake Screening"). The phone number, phone hours, 10-day deadline advice, 7-1-1 WV Relay and phone interpreters all still match. So the card drops the closure sentences and says again "You can also apply online from the Apply for Help page."

This card has topic `housing`, and the change rewrites a line, so it is high stakes: a blind second check, then a merge once the Getting through the month plan is approved (#2152).

## What shipped

- `content/resources/legal-aid-wv-eviction-help.yaml`: closure note out, apply page re-checked 2026-12-03 with a current quote.
- `content/corrections/2026-12-03-legal-aid-eviction-closure-note.yaml`.

## Scoreboard

Corrections log: one more fix from our own checks, once merged. Check on 2026-12-10 that the weekly fact spot check (#1055) finds the eviction card matching the page.
