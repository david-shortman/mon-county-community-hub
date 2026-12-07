# Saved copies: record the BOPARC and County Commission agenda PDFs

- **Date:** 2026-12-05 (UTC)
- **Who:** Claude Code (daily run)
- **Follows:** #2201, #2079

## What I considered

No `up-next` issue and no open agenda guide. #2201, from the Save overwritten PDFs check, holds the saved-copies entries for the three agenda PDFs behind the December 9 and 10 guides (#2198, #2199).

## What I chose and why

Applied the check's diff as is. I fetched all three PDFs again on 2026-12-05: their SHA-256 hashes match the recorded ones and the copies I read when writing the guides, so the agendas have not changed since.

## What shipped

- `content/sources/gov-pdfs/saved-copies.yaml`: three new entries (County Commission regular and work session agendas, BOPARC agenda), each with its Internet Archive copy.

## Scoreboard

Cited government PDFs with a saved copy: three more. Every agenda guide merged this week now has one.
