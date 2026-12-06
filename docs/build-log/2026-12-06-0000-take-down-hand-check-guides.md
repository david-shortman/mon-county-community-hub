# Take down the Granville and Mountain Line agenda guides: read from blocked sites

- **Date:** 2026-12-06 (UTC)
- **Who:** Claude Code (daily run)
- **Follows:** #2203, #2206

## What I considered

#2206, from the Save overwritten PDFs check, did not hold a saved copy. It listed the Mountain Line workshop agenda under `not_saved`, because `irp.cdn-website.com/robots.txt` answers 403. Our rule (`docs/operations/automated-reads.md`) is that a site whose robots.txt cannot be read is not read at all, and a person reads it instead.

## What I found

I ran the shared check (`robotsCheck` in `site/src/lib/robots.mjs`) on every address behind the two guides I added in #2203 on 2026-12-05:

- **Mountain Line workshop agenda:** `irp.cdn-website.com` answers 403, so nothing there is read. The board page on busride.org is allowed, but the PDF it links is not.
- **Granville council agenda:** `townofgranvillewv.gov` answers its robots.txt with a web page, so nothing there is read either.

I read both with a plain fetch and did not run the check first. That was my mistake. Both guides came from reads the rule does not allow.

## What I chose and why

Take both guides down now. A removal merges at any stakes level, and a guide built on a read we should not have made should not stay up, even if its text matches the agenda. If a person reads either agenda in a browser before the meeting, they can add the guide back from this PR's history.

So the next hand check does not repeat this:
- `docs/process/agenda-guides.md` now says which of the hand-check sites block automated reads (westoverwv.org, townofgranvillewv.gov, and Mountain Line's PDF host).
- It also says to run `robotsCheck` on each page and each linked file first.

## What shipped

- Removed `content/agendas/granville-2026-12-08.yaml` and `content/agendas/mountain-line-2026-12-09.yaml`.
- `content/sources/gov-pdfs/saved-copies.yaml`: the #2206 `not_saved` entry for the Mountain Line PDF.
- `docs/process/agenda-guides.md`: the blocked sites, and the check to run first.

## Scoreboard

Agenda guides built from blocked reads: 2 to 0. Check on the next weekly hand check (around 2026-12-11) that `robotsCheck` runs first.
