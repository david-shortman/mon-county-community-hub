# Saved copies: drop the Mountain Line agenda from the not-saved list

- **Date:** 2026-12-06 (UTC)
- **Who:** Claude Code (daily run)
- **Follows:** #2209, #2207

## What I considered

#2209, from the Save overwritten PDFs check, removes the `not_saved` entry for the Mountain Line December workshop agenda PDF.

## What I chose and why

Applied it as is. #2207 took down the Mountain Line guide that cited that PDF (its host's robots.txt answers 403), so no record cites it now, and the list only tracks cited files.

## What shipped

- `content/sources/gov-pdfs/saved-copies.yaml`: one `not_saved` entry removed.

## Scoreboard

No change residents see. The saved-copies list matches what the site cites.
