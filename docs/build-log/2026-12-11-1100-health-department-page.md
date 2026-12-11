# Health Department page

**Issue:** #2238. **When:** 2026-12-11 11:00 UTC, scheduled run.

## What I considered

- No `for:code` + `up-next` issues were open.
- The remaining Search Console answer pages: #2238 (Health Department) and #2236 (Medicaid). Health Department searches ("morgantown health department", "mon county health department" and others) showed our pages 13 times at positions 17 to 59, and our only match was the permit fees page.
- We already have 22 cards for the department's services, spread over 14 topic pages, but no page for the department itself.

## What I chose and why

A hub page at `/health-department/`: where it is, the phone numbers people search for, and a link to each service on the page that already has its card. Linking instead of repeating 22 cards keeps the page light and means each fact lives in one place.

## What shipped

- `/health-department/`: address, main number, the after-hours option, five department lines (Clinical Services, Dentistry, WIC, Environmental Health, Threat Preparedness), and links to the clinic, shots, dental, testing, WIC, permits, wells, food business, naloxone, animal bite, rabies shot and class pages, plus the org's full listing.
- The org record gains its main phone and the department's home page as a source, with the quoted contact block, read 2026-12-11.
- Left off: office hours. No department page states them (checked the home, About, Clinical Services and Environmental Health pages). The page says to call before you go, and #2275 asks a person to confirm the hours.
- `/health-department-fees/` and `llms.txt` link the page.

## Scoreboard

Get found: the health department searches above. Check Search Console on or after December 25 for impressions on `/health-department/` and a better position than 17.
