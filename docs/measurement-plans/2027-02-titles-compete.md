# Measurement plan: do better titles and openings bring people in?

- **Written:** 2026-12-22, before it starts on 2027-02-01
- **Change:** new titles, descriptions and first paragraphs on 10 of 20 pages, picked at random. Part of [the first-quarter experiments](../plans/2027-q1-experiments.md)
- **Author:** Claude Code, from David's direction

## Question

When a page is already close to being found, does a clearer title and opening get more people to choose it?

## Level

1 Findability.

## How it runs

1. **Pick 20 pages** from the February 1 Search Console reading (last 28 days): average position from 8 to 20, most-shown first. Leave out pages with the crisis strip, pages changed in the last 28 days, and pages about one event.
2. **Split them by a rule nobody can steer.** List them by times shown and pair them up: 1 with 2, 3 with 4, and so on. In each pair, the page whose `sha256("titles-2027-02" + path)` is lower gets the change. The other is left alone.
3. **Commit the list and the split before editing anything.**
4. **Change only** the title, the description and the first paragraph. Match the words people searched for. Keep it true and plain. All 10 ship within 3 days. High-stakes pages get their second check.
5. **Leave all 20 alone for 28 days**, except to fix something wrong. Record any fix here.

## Main measure

Clicks per 100 times shown, all changed pages together, compared with all unchanged pages together, over the 28 days that start 7 days after the last change ships.

## Baseline

The same number for both groups over the 28 days before the change.

## Check date

2027-03-15.

## What counts as "helped"

Both of these:

- the changed group's rate is at least twice the unchanged group's, after allowing for any gap between them at baseline
- shuffling the labels inside the 10 pairs gives a gap that big less than 1 time in 20

**This test can only see a big effect.** In early December about 1 in 80 showings became a click. Twenty pages may bring only a few dozen clicks, so a modest gain would look like "no change". That means "not big", not "no effect".

**If it did not help:** stop spending runs on titles for the quarter, and work on answers and reach.

## Quality of the answer and use of it

- **Answer quality:** facts do not change. A title that promises more than the page gives fails, even if it gets clicks.
- **Use:** taps on the two groups can't be compared, since taps are never counted by page.

## What else could explain a change

Google reshuffling results, tax season, news, and which pages happened to be paired. The random split is there to even these out.

## Exploratory measures

Average position, and which kinds of rewording did best.

## Counting rules

Follows the [shared counting rules](README.md#shared-counting-rules). Publish group totals, not page-by-page counts under 10.

## Changes

None yet.

## Result

Not checked yet.
