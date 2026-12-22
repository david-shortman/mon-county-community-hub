# Getting through the month

Status: approved by David on 2026-12-07 (#2152). Milestone: "Getting through the month". Lane: Claude Code builds, Duet research.

## Goal and measure

Plain, sourced help pages for housing, food, money, benefits and health care, so a resident with a hard month can find what to do next.

- **Measure:** the weekly findability run's score on these needs (heating bills, rent, food today, SNAP, Medicaid, utility shutoffs and similar), and the source benchmark ("our page beats every other source on 8 of 9 urgent needs" on November 29).
- **Leading measure:** ready help pages merged each week through the high-stakes path.

## What it covers

- The Get through this month door, the After you apply pages, Food help, Housing, Money, Utility bills, Getting online, Sick or hurt, No insurance, Child care, Family door, Help with drugs or alcohol, Mental health.
- Resource cards, org records and calendar dates with topics `housing`, `money`, `food` or `health`.
- Plain-language passes and "what happens next" fields on those cards.

Open now: about 43 items, including about 20 ready PRs such as #1868 (housing), #1876 (WVCHIP), #1871 (sick or hurt), #1948 (SNAP and WIC income limits), #2005 (small loans) and #1823 (SNAP help).

## Sources it relies on

The program's own office first: WV Department of Human Services and its Bureau for Family Assistance (including the Income Maintenance Manual), WVCHIP, the county, utilities' own pages, and each nonprofit's own site ([source order](../playbook/source-order.md)). Every fact has a source link and a checked date. A fact no current official page states stays off the site and gets a `needs-verification` issue.

## Stays out

- Crisis line numbers and the crisis strip. Those still wait for David. (Tonight's warming shelter status is in scope since 2026-12-10: changes merge after a second check, and a date-only re-check merges on its own. See docs/COORDINATION.md.)
- Legal advice, and the pages on legal hold (#400, #403, #408).
- Ranking or recommending one provider over another.
- Anything that collects a resident's personal information.

## How PRs merge

High-stakes PRs in this scope merge after the High stakes check, the Claude review and a blind second check by a different session (`scripts/safe-merge.sh`). David spot-checks 5 of them each week after they are live.
