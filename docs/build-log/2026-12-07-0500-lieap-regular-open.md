# 2026-12-07: Regular LIEAP is open November 30 to December 11

- **Considered:** no issue was labeled `for:code` and `up-next`. #2213, from last night's findability run, is the most urgent thing wrong on the live site: `/utility-bills/` tells people DoHS has not given an opening date for regular LIEAP, while the 10-day window is already running and closes Friday, December 11. This is part of the "Getting through the month" initiative.
- **Chose:** update the LIEAP resource record from the DoHS news release dated November 30, 2026 (read 2026-12-06 Eastern, robots check passed), add the window as a calendar entry so `/utility-bills/` and `/file-today/` show a days-left chip that drops off on its own after December 11, and change the button from "apply when it opens" to "apply online at WV PATH". The rest of the page (what to bring, what happens next, Emergency LIEAP) is unchanged. A pure takedown was not possible here because the wrong sentence sits inside a longer line, so this is one high-stakes PR with a second check.
- **Shipped:** [`content/resources/lieap-heating-help.yaml`](../../content/resources/lieap-heating-help.yaml) (new opening sentence and source with quote), [`content/calendar/lieap-regular-2026-27.yaml`](../../content/calendar/lieap-regular-2026-27.yaml) (also part of #137), and the date chip on `/utility-bills/` and `/file-today/`, replacing the pre-LIEAP chip that had already ended.
- **Scoreboard:** source benchmark need q01 (heating bill help) should go back to meeting the bar. Check on the 2026-01-03 monthly benchmark, and the weekly run on 2026-12-13.
- **Cost:** $0.

Checked 2026-12-13: source benchmark q01 meets the bar again (8 of 9 beat every source, 7 of 9 meet the bar). The LIEAP line reads correctly after the December 11 close.
