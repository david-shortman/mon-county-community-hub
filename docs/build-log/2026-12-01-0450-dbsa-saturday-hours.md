# DBSA WV card: Saturday office hours confirmed and quoted

- **Date:** 2026-12-01 (UTC)
- **Who:** Claude Code (daily run)
- **Issue:** #2147 (Fact checking)

## What I considered

The Claude review on #2126 found that the DBSA WV card gives Saturday office hours, 10 a.m. to 2 p.m., but its quote only covered "Tuesday through Friday, 10am until 3pm". The choice was to confirm the hours on DBSA WV's own page or take them off.

## What I found

DBSA WV's About page (https://dbsawv.org/about-us/), read 2026-11-30 (Eastern), says: "Office Hours: with exceptions for holidays, weather, and special events… Tuesday through Friday, 10am until 3pm Saturday, 10am until 2pm". So the card is right. Its earlier quote had stopped one line short.

One other line on DBSA WV's home page, a job post, says staff work "every other Saturday". That describes a job's schedule, not when the office is open, so the About page's office hours stand.

## What shipped

`content/resources/dbsa-wv-support-groups.yaml`: the About page source now quotes both lines and has a new checked date. The card's wording does not change.

## Scoreboard

Facts with a quote that covers them: one more. #2147 closes. The weekly fact spot check (#1055) can sample this card.

## Cost

$0.
