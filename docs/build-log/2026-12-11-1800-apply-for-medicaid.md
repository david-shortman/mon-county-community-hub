# How to apply for Medicaid page

**Issue:** #2236. **When:** 2026-12-11 18:00 UTC, scheduled run.

## What I considered

- No `for:code` + `up-next` issues were open. The LIEAP card (#2255) waits until after December 11.
- #2236 is the last of the three Search Console answer pages. "How to apply for medicaid in west virginia", "apply for west virginia medicaid" and "west virginia medicaid application" showed our pages 18 times at about position 20, with no clicks. We had pages on who qualifies, the 2027 rules and what happens after you apply, but none on how to apply.

## What I chose and why

An `/apply-for-medicaid/` page built on the two cards we already have (applying, and the county DoHS office), each re-read today. Medicaid is a high-stakes benefits topic, so the PR goes through a blind second check.

## What shipped

- `/apply-for-medicaid/`: the ways to apply (WV PATH, the DoHS hotline for some types, HealthCare.gov, the county office, paper forms by mail), the note that people on SSI are automatically eligible, and links to who qualifies, after you apply, pregnancy coverage, the 2027 rules, Medicare cost help and low cost clinics.
- Re-read 2026-12-11: the Bureau for Medical Services' Applying for Healthcare page, its short health care application, and the Monongalia County DoHS office page.
- `cost: free` came off the apply card and the DoHS office card. Neither cited page says what applying costs (the only "free" is "toll free"). Two correction entries record it. The blind check also found the office card said "most of these programs" can be applied for at WV PATH; the cited pages name only Medicaid, WVCHIP and SNAP, so the card now says that.
- `llms.txt` lists the page.

## Scoreboard

Get found: the Medicaid application searches above. Check Search Console on or after December 25 for impressions and clicks on `/apply-for-medicaid/`.
