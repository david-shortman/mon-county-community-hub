# Real searches reading sheet: January 2027

The empty sheet for the first step of January's experiment, [let real searches choose the work](../measurement-plans/2027-01-listen-to-real-searches.md) (#2402). David fills in parts 1 and 2 from Google Search Console about January 4. A build session then does part 3 (sorting) and opens one issue per fixable search. Earlier console reading: [2026-12-07](2026-12-07-consoles.md).

## How to read it (David, about 10 minutes)

1. Open Google Search Console for `https://everythingmorgantown.org/`, then **Performance**, then **Search results**.
2. Set the date to **Last 28 days**. Turn on **Total clicks**, **Total impressions** and **Average position**.
3. Copy the four totals into part 1.
4. On the **Queries** tab, sort by **Impressions**, highest first. Copy every search shown at least 3 times into part 2, with its impressions, clicks and position. Click a search, then the **Pages** tab, to see which of our pages it showed.
5. On the **Pages** tab, export the list (the **Export** button, then a spreadsheet) or copy the impressions for each page in part 4 below. Part 4 is the baseline.

**Leave out** any search that names a private person, an address or anything that looks personal. Write "1 personal search left out" instead. Only totals and search words go in this public file.

## Part 1: totals

Read on: ____ (date). Data runs from ____ to ____.

| Measure | Value |
|---|---|
| Clicks | |
| Times shown (impressions) | |
| Average position | |
| Different searches that showed a page | |
| Pages shown at least once | |

## Part 2: searches shown at least 3 times

| Search words | Times shown | Clicks | Position | Our page it showed |
|---|---|---|---|---|
| | | | | |

## Part 3: sorting (a build session does this)

Put each search from part 2 in one group. Read the page it showed before you choose.

| Group | Means | What happens |
|---|---|---|
| **Answered well** | The page it showed answers the search, with a source and a date | Nothing. Count it |
| **Wrong page** | We have a page that answers it, but Google showed a different one | Issue: fix titles, descriptions or links so the right page shows |
| **Answered badly** | The page it showed is about the search but leaves out the answer, is out of date, or is hard to use | Issue: fix that page |
| **No answer** | We have no page that answers it | Issue: a new page or section, if it fits the charter and the facts can be sourced |

Make one `for:code` issue per search in the last three groups, most shown first. Put this line in each issue and its PR:

`Asked by: search "<words>", shown N times`

Searches that ask for something we should not do (a private person, a partisan or unsourceable claim, something outside Mon County) go in a fifth row, **Not for us**, with one line on why.

| Search words | Times shown | Group | Issue |
|---|---|---|---|
| | | | |

**Stop early check (January 15):** if fewer than 5 searches land in the last three groups, the experiment stops early, per the plan.

## Part 4: baseline, pages first shipped in November and December 2026

The main measure compares January's pages with these. For each, write how many times Google showed it in the same 28 days as part 1. The baseline share is the number of these pages shown at least 10 times, divided by the number of rows.

These are the 43 stand-alone pages whose page file (`site/src/pages/`) was first added between 2026-11-01 and 2026-12-31 and is still on the site, from the full git history on 2026-12-28 (`git log --diff-filter=A --follow`). Pages built from content files (guides, topics, single listings) are not in this list. Count January's pages the same way: stand-alone pages added or rewritten in January.

| Page | First shipped | Times shown (28 days) | 10 or more? |
|---|---|---|---|
| /cottage-food/ | 2026-11-01 | | |
| /home-calendar/ | 2026-11-01 | | |
| /home-sale-septic-check/ | 2026-11-01 | | |
| /identity-theft/ | 2026-11-01 | | |
| /open-a-restaurant/ | 2026-11-01 | | |
| /probate-steps/ | 2026-11-01 | | |
| /small-estate-affidavit/ | 2026-11-01 | | |
| /star-city-business-license/ | 2026-11-01 | | |
| /choosing-a-care-home/ | 2026-11-02 | | |
| /keep-learning/ | 2026-11-02 | | |
| /make-it-better/what-other-towns-did/ | 2026-11-02 | | |
| /progress/ | 2026-11-02 | | |
| /unemployment/ | 2026-11-02 | | |
| /which-office/ | 2026-11-02 | | |
| /access/ | 2026-11-03 | | |
| /blog/ | 2026-11-03 | | |
| /credit-and-debt/ | 2026-11-03 | | |
| /grants-for-nonprofits/ | 2026-11-03 | | |
| /grief/ | 2026-11-03 | | |
| /lead/ | 2026-11-03 | | |
| /county-budget/ | 2026-11-14 | | |
| /farmers-market-vendor-rules/ | 2026-11-14 | | |
| /free-adult-classes/ | 2026-11-14 | | |
| /high-school-equivalency/ | 2026-11-14 | | |
| /internet-service-map/ | 2026-11-14 | | |
| /state-lawmakers/ | 2026-11-14 | | |
| /transfer-station-fees/ | 2026-11-14 | | |
| /westover-business-license/ | 2026-11-14 | | |
| /city-rules/ | 2026-11-15 | | |
| /help/food/by-day/ | 2026-11-15 | | |
| /mtec-adult-classes/ | 2026-11-16 | | |
| /meetings/topics/ | 2026-12-07 | | |
| /meetings/matters/ | 2026-12-08 | | |
| /apply-for-medicaid/ | 2026-12-11 | | |
| /health-department/ | 2026-12-11 | | |
| /magistrate-court/ | 2026-12-11 | | |
| /behind-on-rent/ | 2026-12-22 | | |
| /explore/ | 2026-12-22 | | |
| /fast-answers/ | 2026-12-22 | | |
| /one-mistake/ | 2026-12-22 | | |
| /who-is-david/ | 2026-12-22 | | |
| /wvu-medicine-bill-help/ | 2026-12-22 | | |
| /learning-from-others/ | 2026-12-23 | | |

**Baseline share:** ____ of 43 = ____%.

## Result

Not read yet.
