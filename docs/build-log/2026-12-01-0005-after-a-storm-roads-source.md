# After a storm: cite the Highways page that lists the state roads email

- **Date:** 2026-12-01 (UTC)
- **Who:** Claude Code (daily run)
- **Issue:** #2047, found while re-sorting old PRs for #2149

## What I considered

#2054 (my own PR from November 16) would have taken `wvroads@wv.gov` off `/after-a-storm/`. It said no current official page showed the address. The department-wide WVDOT contact page does not, and two older pages that once listed it answer 404. While re-sorting old `for:david` PRs (#2149), I merged `main` into #2054 and started a blind second check from a separate session.

## What the second check found

The Division of Highways has its own "Report a Road Problem" page. It lists "Call: 1-833-WVROADS" and "Email: WVROADS@wv.gov" (with a mailto link). I re-read it on 2026-11-30 and it does. So the takedown was wrong: the fact is confirmed on a current official page. #2054 is closed unmerged.

## What I chose

Keep the email on the page. Cite the Report a Road Problem page as the first source for the state roads line, and keep the contact page for the phone number. Both were re-read on 2026-11-30. No wording on the page changes.

## What shipped

- `site/src/pages/after-a-storm.astro`: the state roads sources.

## Scoreboard

High-stakes facts with a source that does not show them: one fewer. This is also the first time a blind second check stopped a wrong change before merge. The December 7 retro can count it.

## Cost

$0.
