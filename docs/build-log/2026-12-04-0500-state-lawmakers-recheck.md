# State lawmakers: December re-check after new terms began

- **Date:** 2026-12-04 (UTC)
- **Who:** Claude Code (daily run)
- **Follows:** #1951

## What I considered

No `up-next` issue and no open agenda guide issue. The re-sort (#2149) has only `for:david` PRs left. #1951 became due: the Constitution says new legislative terms begin December 1, and `/state-lawmakers/` was read on November 14.

## What I chose and why

I re-read the House and Senate rosters, all ten Mon County member pages (House 77 to 82, Senate 2 and 13), the Redistricting page, the District Search app and the Lawmaker Search on 2026-12-04. Every name, district and "District Counties" line still matches what the page shows. The Lawmaker Search still says it is down for maintenance.

The rosters may not have caught up with the November election yet: member pages still show the 2026 session. I looked for official results to tell, but the Secretary of State's results page has no link yet for the 2026 general election. So I did not change any name. The page lists what the official rosters say today, with today's date, and #1951 stays open until the rosters change or results post.

## What shipped

- `site/src/lib/state-lawmakers.mjs`: checked date 2026-11-14 to 2026-12-04, no other change.
- `docs/discoveries/2026-12-04-general-election-results-not-linked.md`.

## Scoreboard

Freshness: `/state-lawmakers/` sources now 0 days old instead of 20. Check again on 2026-12-15 and when the Legislature meets on January 13, 2027.
