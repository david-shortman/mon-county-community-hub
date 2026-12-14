# Magistrate Court page

**Issue:** #2237. **When:** 2026-12-11 05:00 UTC, scheduled run.

## What I considered

- No `for:code` + `up-next` issues were open.
- The three new answer page issues from the first Search Console reading (#2236 Medicaid, #2237 Magistrate Court, #2238 Health Department). Medicaid and the Health Department are high-stakes topics, so each would need a second check. Magistrate Court is not, and people are already searching for it: "morgantown magistrate", "magistrate court morgantown wv" and "mon county magistrate court near me" showed our pages 7 times, at positions 8 to 58.
- #1914 (calendar wording): most of its dates have passed, so it is not worth a check now.

## What I chose and why

A `/magistrate-court/` page. It answers what those searches ask (where is it, what does it handle) and adds the two things a person most often needs online: looking up a case and paying a fine.

## What shipped

- `/magistrate-court/`: where the clerk's office is and what the court hears, the free Magistrate Record Search, online payments, filing a civil case, fee waivers, and answering a debt lawsuit.
- Two new cards, and the Magistrate Court org record re-read, each on a WV Judiciary or WV.gov page on 2026-12-10 (Eastern):
  - The Magistrate Court org record (address, phone, what it hears) shows at the top of the page. A separate card would have repeated it on the org's own page and pushed that page over its 50 KB budget.
  - `wv-magistrate-record-search`: search by name or case number, up to 30 records, papers not online, a small fee for copies.
  - `wv-magistrate-court-payments`: credit card, needs a Case, Citation or Payment Plan ID, $2 per payment.
- Left off because no current official page states them: the clerk's office hours and the civil filing fee. The page says to call and ask.
- `/legal-help/` and `llms.txt` link the new page.
- The page does not repeat "call 911". That line would make it a crisis-line page that waits for David. It links protective orders instead.

## Scoreboard

Get found: the magistrate court searches above. Check Search Console on or after December 25 (two weeks live) for impressions on `/magistrate-court/` and a better position than 8.
