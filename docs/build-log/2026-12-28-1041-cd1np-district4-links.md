# 2026-12-28: Nonprofit form name in llms.txt, District 4 link in the checks

- **Considered:** no `for:code` issue was labeled `up-next`. The week 9 table is done or waiting (#2298 needs a browser check, #2280 waits on DoHS, #2380 on David). #407 (last bus back on each listing) is unblocked but would need each listing placed next to a stop, and our stop places are rough points, so a stated "nearest stop" could be wrong. #2494 fixes a wrong fact that is live: our llms.txt (the summary AI tools read) names the for-profit form for nonprofits.
- **Chose:** #2494, all three lines. Read today (2026-12-28 ET): the Secretary of State's register page lists "Corporation Non-Profit (Form CD-1NP)" with a $25.00 fee, and WVDOT's "Report a Road Problem" page loads at its new address.
- **Shipped:** `site/src/pages/llms.txt.js` now says Form CD-1NP. The "WVDOT District 4" row in `docs/operations/make-it-better-checks.md` and the matching item in `content/checklists/make-it-better.yaml` now link to https://transportation.wv.gov/agencies/highways/report-road-problem (the old district page is gone).
- **Scoreboard:** one wrong fact fewer on the live site, and the monthly Make it better check no longer opens a dead page. Check on the next Source check board run (2026-12-28, about 17:00 UTC) that neither link is listed as broken.
- **Cost:** $0.
