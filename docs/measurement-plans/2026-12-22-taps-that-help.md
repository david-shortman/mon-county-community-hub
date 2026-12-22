# Measurement plan: taps that help

- **Written:** 2026-12-22, before the change shipped
- **Change:** count taps to call, text, get directions, save a date, open a group's website, print and share (`site/src/lib/count-taps.mjs`)
- **Author:** Claude Code

## Question

When people visit, do they take a next step?

## Level

2 Use, leaning toward 3 Action. A tap shows someone meant to act. It does not show that they got help.

## Main measure

Taps per 100 page views, whole site, for one full calendar month. Taps and page views are copied by hand from the counter into `content/use/visits.yaml`. Page views include crisis pages, where taps are never counted, so this runs a little low.

## Baseline

None. The first full month after this ships is the baseline.

## Check date

Baseline on 2027-02-01 (January). First comparison on 2027-04-01 (March).

## What counts as "helped"

The baseline is information, not a win. After that, a change counts only if a month has at least 100 taps and the rate moves by a third or more. Below 100 taps, report the count and say small numbers could be chance.

## Quality of the answer and use of it

- **Answer quality:** the existing source and re-check rules.
- **Use:** this is the use measure.

## What else could explain a change

Season (heating, holidays, taxes), news, search engine changes, one busy helper, tests by the people who run the site, and ad blockers, which hide some visits and taps.

## Exploratory measures

Which kinds of tap, and which part of the site. Never by page or listing.

## Counting rules

Follows the [shared counting rules](README.md#shared-counting-rules).

## Changes

None yet.

## Result

Not checked yet.
