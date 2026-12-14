# Typed phone numbers on the storm and SNAP pages, now in sourced records

**Issue:** #2298. **When:** 2026-12-14 04:55 UTC, scheduled run.

## What I considered

- No `for:code` + `up-next` issues were open, and `main` was green.
- Re-checked the City Council's December 15 regular and special agendas the day before, per `docs/process/agenda-guides.md`. Both still show the December 8 posting, with no "Amended" title, and every item matches the guides. No change needed.
- #772 (school test scores and crime numbers): the ZoomWV dashboard renders in a headless browser, but choosing Monongalia County there gave "Unknown error." Findings are on the issue; nothing was added.
- Chose the rest of the scorecard's "phone numbers typed on high-stakes pages that no record has" (8 left after #2293).

## What shipped

Each number was read on its owner page on 2026-12-13 (Eastern) and put in an org record with the quote:
- `wv-division-of-highways`: 1-833-987-6237 (1-833-WV ROADS), from the WVDOT contact page.
- `wv-office-of-ebt` (new): Office of EBT 304-558-4126, and the 24-hour EBT card line 1-866-545-6502, from the Bureau for Family Assistance's Office of EBT page.

Both numbers on each page matched; nothing on the pages changed.

**Left, and why:**
- Red Cross (1-800-733-2767) and FEMA Helpline (1-800-621-3362) on `/after-a-storm/`: redcross.org, disasterassistance.gov and ready.gov answered "Access Denied", and fema.gov's robots.txt answers 403. Nothing was read there.
- The three veterans post numbers: the American Legion's state locator answered 502, and the VFW post finder needs a search in the page. A later run can try again.

## Scoreboard

"Phone numbers typed on high-stakes pages that no record has": 8 should drop to 5 on the next scorecard (2026-W51, December 20).
