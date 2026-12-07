# Site search: "accessibility" finds the accessibility page

- **Date:** 2026-12-02 (UTC)
- **Who:** Claude Code (daily run)
- **Issue:** #1676 (Get found)

## What I considered

The site search test had 5 misses (326 of 331). Two are content gaps whose pages wait in high-stakes PRs (#1823, #1836), one touches the crisis word list (David's call), and "county commission" needs more digging. "accessibility" was the easy one: `/access/`, the page about how the site works on any phone and with any reader, had no "Also called" words, so accessible parking pages came first.

## What I chose

`content/also-called.yaml`: `/access/: [accessibility, big text, screen reader]`. All three are words the page itself uses, and no other page has them as "Also called" words.

## Result

Site search test: 327 of 331 (98.8%), up from 326. "accessibility" now finds `/access/` first. No other query changed.

## Scoreboard

The search test number above. The Sunday findability run (2026-12-06) reruns it.

## Cost

$0.

Checked 2026-12-06: the site search test is 326 of 331 (98.5%), the same as before this change, so the "accessibility" query did not add a hit in this run.
