# LIEAP on the utility bills page: the "how to apply" line matches the DoHS announcement (#2280)

**Issue:** #2280 (week 8 plan, build queue item 6). **When:** 2026-12-16 11:00 UTC, scheduled run.

## What I considered

- `main` was green, and no `for:code` + `up-next` issues were open.
- Tonight's warming shelter: a search pointed to a December 15 WAJR story saying the shelter opened. wajr.com's robots.txt now answers with a web page, so nothing there was read, and the record stays `not-announced`. The lead is on #2023 for a person or the daily re-check.
- #2280 is waiting for DoHS to announce Emergency LIEAP. The DoHS news page and the BFA LIEAP page, read today, still say "Emergency LIEAP opening will be announced." The weekly findability run had noted that `/utility-bills/` still told people how to apply as if regular LIEAP were open.

## What shipped

- `/utility-bills/`: "How to apply: online at wvpath.wv.gov, at your local DoHS office, or by mail" became "How regular LIEAP took applications: online at wvpath.wv.gov, or on paper at your local DoHS office, a West Virginia Community Action Agency or a West Virginia Senior Center", plus what to bring. That matches the DoHS November 30 announcement, which names no mail option. A correction entry records it.
- `content/resources/lieap-heating-help.yaml`: three sources re-read today and re-dated: the DoHS announcement, the BFA LIEAP page and Mon Power's assistance page. The card's visible "Checked" date moves from October 31 to December 16.

Emergency LIEAP is still not announced, so #2280 stays open. Mon Power's page says E-LIEAP "typically opens in February". The issue asks for DoHS's own dates, so that is not on the site.

## Scoreboard

Findability benchmark need q01 (LIEAP): the card and page now agree that regular LIEAP is closed. Check in the next weekly findability run (December 20).
