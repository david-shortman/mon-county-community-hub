# Crisis and Help now pages: title and choices first on a phone (#2226)

**Issue:** #2226 (week 8 plan, build queue item 8). **When:** 2026-12-16 04:50 UTC, scheduled run.

## What I considered

- `main` was green, and no `for:code` + `up-next` issues were open. The rolling re-check (#2303) has had five rounds in two days, so this run took the next item on the week 8 list.
- The December 7 design review found that on crisis and Help now pages, the 52-word disclaimer sat between the crisis strip and the title. At 390px it took six lines and pushed the title and the four choices down about 380px.
- The issue says moving the disclaimer does not wait for David, but changing its wording does.

## What shipped

`site/src/layouts/Base.astro`:
- Above the title, one short line built only from the disclaimer's own words: "Hours, rules and deadlines change. Call or check the source before you go."
- The full disclaimer, unchanged, now comes right after the page's content, still inside the page, and stays in the footer.
- Same pages as before: crisis pages and the Help now door.

At 390px on `/stay-tonight/`, the title now starts at 298px, and all four choices fit on the first screen (`docs/design/looks/crisis-disclaimer/stay-tonight-390-dark.png`). The crisis strip and its numbers are untouched.

## Scoreboard

A design fix, not a count. Check on the next design review that crisis pages show the title and choices in the first screen at 390px.
