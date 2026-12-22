# Week 8, first run: second checks and merges for three open high-stakes PRs

**When:** 2026-12-14 17:41 UTC, scheduled run. **Plan:** `docs/plans/2026-12-14-week-8.md`, build queue item 3 ("Second check and merge #2040, #2283, #1914").

## What I considered

- `main` was green, and no `for:code` + `up-next` issues were open. Items 1 and 2 of the week 8 queue (the shelter opening, #2263) wait on David.
- The plan asks daily builds to second-check other sessions' high-stakes PRs first.

## What shipped

- **#2283** (food days re-check, week of Dec 7): Duet's second check was already posted, and it only lacked a milestone. Set "Getting through the month" and merged with `safe-merge.sh` (bf00733).
- **#2040** (the Topics explorer: chips, flip deck, pick pages and My list): it conflicted with `main` in `llms.txt.js` (two import lines). Merged `main` in and kept both, then built. It changes only pages, so a separate session checked a hand-written packet: no crisis line item in the explorer, and no new facts. Both rows confirmed; merged as affe206. The checker noted that two chip pages (`/care/`, `/grow/`) name a crisis line in their own body, which the chip rule forbids and the chip test misses. Follow-up: #2307.
- **#1914** (calendar wording on housing, money and food dates): merged `main` in, set the milestone to "Getting through the month", and ran a blind check on all seven entries. Six were confirmed. The December 12 mobile food pantry failed: no food bank page names the Old Mountaineer Mall, and the FAQ requires meeting income guidelines. That listing is past, so it is now hidden (`unconfirmed-risky`) with a correction entry. A re-check of the other six after the new head confirmed them all; merged as 1a618c7.
- Discovery: `docs/discoveries/2026-12-14-second-half-tax-late-date-differs.md`. The Assessor's TY 2027 sheet says April 30 for the last day without penalty, while state law makes second-half taxes late April 1.

## Scoreboard

Open high-stakes PRs waiting on a second check: 3 fewer. The calendar wording should lower the reading grade on those seven dates in the 2026-W51 scorecard (December 20).
