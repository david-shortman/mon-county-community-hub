# Measuring how often the site is wrong

David asked if we can measure it. We can, for part of the question.

## What I considered

- **Using the old spot checks (#1055).** Five runs marked one listing out of date in about 50. But they covered only about 80 listings, showed the checker our sources, and scored a detail no page backed up as confirmed. The second check on this PR found at least five more problems in those same listings that the runs missed. The number would have flattered us.
- **Checking everything once.** That is 757 listings and about 2,700 entries to check. A random sample answers the question for far less.
- **Showing a rate now.** Too few listings. Hard questions says so, and shows a rate on its own at 60.

## What shipped

- `site/scripts/accuracy.mjs` and `site/src/lib/accuracy.mjs`: the draw, the claims-only packet, the rate and its likely range, with tests.
- The plan, written before the first counted draw, and the steps in `docs/playbook/accuracy-check.md`.
- A weekly checklist from January 4, 2027.
- Hard questions: what we know and don't know about how often we are wrong. How it works: "most weeks", since the old check did not run weekly.
- A practice draw that never counts: 11 of 15 matched, 2 had a miss, 2 could not be checked.

Cost: $0.
