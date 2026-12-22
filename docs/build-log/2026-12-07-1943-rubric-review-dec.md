# 2026-12-07: Full six-rubric design review of the live site

- **Considered:** the last full rubric review (October 30) scored a 26-page site. The site now has about 1,055 built pages, so those scores no longer described what residents see. Findability and visibility runs are weekly, but they do not score accessibility, layout or trust.
- **Chose:** the same six rubrics and seven resident tasks as October 28 and 30, run against the live site instead of a local build: 27 pages (home, Help now, the source benchmark's urgent-need pages, the five doors, search, topics, calendar, towns and five topic pages) at 320, 390 and 1280px in light and dark.
- **Shipped:** [`docs/reviews/2026-12-07-site.md`](../reviews/2026-12-07-site.md) with scores for Oct 28, Oct 30 and now, evidence for every score below 3, and ranked problems. [`docs/reviews/tools/site-review.js`](../reviews/tools/site-review.js) now takes a URL, runs four pages at a time, and records 200% text reflow and bytes. New issues #2224, #2225, #2226, #2227, #2228, #2229; a comment on #199.
- **Result:** all six rubrics pass (2.25 to 2.63). Zero axe violations on 162 combinations. Biggest problems: the warming shelter shows two different checked dates (TR2), crisis pages put six lines of disclaimer above the title on a phone, and search matches nonsense words and miscounts results.
- **Scoreboard:** no direct change. Next review after #2224, #2225 and #2226 close, or by January 7, 2027.
- **Cost:** $0. Playwright and axe-core are free.
