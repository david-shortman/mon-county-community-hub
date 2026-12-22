# Saved copies: record the Land Reuse and MUB agenda PDFs

- **Date:** 2026-12-05 (UTC)
- **Who:** Claude Code (daily run)
- **Follows:** #2190, #2079

## What I considered

No `up-next` issue and no open agenda guide. #2190, opened by the Save overwritten PDFs check, holds the saved-copies entries for two agenda PDFs cited by guides merged on December 4 (#2187, #2188). #2014 (Granville water) is still a conflict between two of the town's own pages, so it stays with its human follow-up.

## What I chose and why

Applied the check's diff as is. Before that I fetched both PDFs again on 2026-12-05: their SHA-256 hashes match the ones the check recorded, so the entries describe the files the guides cite.

## What shipped

- `content/sources/gov-pdfs/saved-copies.yaml`: two new entries, each with the Internet Archive copy taken 2026-12-04.

## Scoreboard

Cited government PDFs with a saved copy: two more. The BOPARC and County Commission agenda PDFs (#2198, #2199) should show up in the next check's issue; check on 2026-12-06.
