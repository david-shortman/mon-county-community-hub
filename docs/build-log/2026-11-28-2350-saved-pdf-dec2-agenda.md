# Record the amended December 2 agenda's saved copy

Date: 2026-11-28 (UTC). Closes #2127 and #2128.

## What I considered

This is the first run of the saved-PDF check since #2122. It worked as planned. The changed-PDF report (#2128) named the December 2 County Commission agenda again. This time the "Record new saved copies" issue (#2127) also had the new file's verified entry.

## What shipped

- `content/sources/gov-pdfs/saved-copies.yaml`: the December 2 agenda entry now points to the amended file, applied exactly as #2127 proposed. That is 110,858 bytes, SHA-256 `a4dd41a3...`, server date 2026-11-25, with the Internet Archive capture from 2026-11-26.
- The record was re-read first, as the issue asks. `content/agendas/county-commission-2026-12-02.yaml` already follows this file (#2114). The live file's size and hash match what this session read on 2026-11-26 and 2026-11-27.

## Scoreboard

Repeat reports for a handled PDF change: this one is the last. Check on 2026-11-29 that "Saved PDFs that changed or went missing" does not list the December 2 agenda.
