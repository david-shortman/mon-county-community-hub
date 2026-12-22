# 2026-12-19: Record three PDFs that could not be saved (Health fix)

- **Considered:** leaving the diff in #2257 for a later session, or applying it now so the Save overwritten PDFs check stops failing.
- **Chose:** apply the diff as written. Three agenda PDFs were captured but the captures could not be downloaded, so they go in `not_saved` with the reason and date.
- **Shipped:** three `not_saved` entries in `content/sources/gov-pdfs/saved-copies.yaml`. Closes #2257, part of Health issue #2355.
- **Scoreboard:** Health check `actions-main` should clear after the next Save overwritten PDFs run. Check 2026-12-20.
