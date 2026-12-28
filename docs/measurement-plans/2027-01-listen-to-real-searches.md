# Measurement plan: let real searches choose the work

- **Written:** 2026-12-22, before it starts on 2027-01-01
- **Change:** in January, new pages and page rewrites start from a real search or one of David's ideas. Part of [the first-quarter experiments](../plans/2027-q1-experiments.md)
- **Author:** Claude Code, from David's direction

## Question

Does work chosen by real searches reach more people than work we choose ourselves?

## Level

1 Findability, leaning on 2 Use.

## How it runs

1. Around January 4, read Search Console for the last 28 days: every search that showed one of our pages, how often, the position and the clicks. Record totals in `docs/visibility/`, on the [reading sheet](../visibility/2027-01-real-searches.md). Leave out any search that names a private person or looks personal.
2. Sort the searches into: we answer it well, we show the wrong page, we answer it badly, or we have no answer.
3. Build from the last three, most-shown first, one digestible chunk per run. Each issue and PR has a line: `Asked by: search "<words>", shown N times` or `Asked by: David's idea`.
4. No other new pages in January. Everything under "Always allowed" in the quarter plan carries on.

## Main measure

For pages built or rewritten from a real search in January: the share that Google shows at least 10 times in their first 28 days after shipping. Compared with the same share for pages first shipped in November and December, over their latest 28 days.

## Baseline

Taken in the January 4 reading, before any January page ships. What we know now: from November 28 to December 5, Google showed our pages about 2,300 times for 304 different searches, 185 pages were shown at least once, and there were 29 clicks ([readings](../visibility/2026-12-07-consoles.md)).

## Check date

2027-03-01, so late January pages have 28 days.

## What counts as "helped"

- **Helped:** the January share is at least 1.5 times the earlier share, with at least 10 January pages.
- **No change:** anything less.
- **Could not measure:** fewer than 10 pages. Say so.

**Stop early** if, by January 15, fewer than 5 searches point to something we could fix. Then our reach is too small to listen to yet, and the next job is reach.

## Quality of the answer and use of it

- **Answer quality:** the usual source, date and second-check rules. A popular search never lowers the bar.
- **Use:** January is also the first full month of [tap counts](2026-12-22-taps-that-help.md).

## What else could explain a change

Older pages have had longer to be found, which works against January's pages. Google may still be getting to know the site, which works for them. January also has tax, heating and insurance searches.

## Exploratory measures

The share of January's merged work with an `Asked by` line (hoping for at least half), and the searches we could not answer. Also what 211 callers in Mon County ask for ([211 Counts](https://wv211.org/data)), as a second list of real needs. It does not count as a real search in the main measure.

## Counting rules

Follows the [shared counting rules](README.md#shared-counting-rules).

## Changes

- **2026-12-23:** added 211 Counts as an exploratory measure, since some people call and never search. The main measure and the "helped" line did not change.
- **2026-12-28:** added the [reading sheet](../visibility/2027-01-real-searches.md), with the sorting steps and the 43 baseline pages (first shipped November and December 2026). No change to the question, measure or "helped" line.

## Result

Not checked yet.
