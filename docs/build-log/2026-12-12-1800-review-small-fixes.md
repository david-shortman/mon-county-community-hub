# Small fixes from the December review, and links to the November 15 pages

**Issues:** #2229 (items 1 and 2), #2020. **When:** 2026-12-12 18:00 UTC, scheduled run.

## What I considered

- No `for:code` + `up-next` issues were open. #2278 and #2282 wait for David.
- #1412 (reach count) is still blocked on food pantry records (#1413).
- #2229 and #2020 are small but show on many pages, and #2020 was only waiting on #1840 and #1867, which have merged.

## What I chose and why

The parts of both issues that fix wrong or confusing text on live pages. #2229 item 3 (the tap size of 911 and 988 in the crisis strip) changes the crisis strip, which is on David's narrow list, so it stays open for him.

## What shipped

- **The 211 box names its source.** On every door page, `/money/`, the 404 page and more, the first source read as a cut-off address ("bfa.wv.gov/page"). The source now carries its name, so it reads "WV Bureau for Family Assistance: bfa.wv.gov". The 211 record is in a high-stakes topic, so this goes through a blind second check. That check found the card's "Who it's for" line ("anyone in West Virginia who is not sure where to start") on no owner page, so it now says what the state's 211 page says, with a correction entry.
- **Door "On this page" labels read naturally.** "Every Get through this month page" is now "All pages in Get through this month", in the jump list and the heading.
- **`/work-and-learning/` links the GED steps page and the free adult classes page.**
- **`/internet/` links `/internet-service-map/`.**
- **`/internet-service-map/` spells out the FCC** (the Federal Communications Commission) the first time.

## Scoreboard

Design review IA3 (labels) and TR1 (source names) on the next review. The two new learning pages and the internet map gain a link from their parent page.
