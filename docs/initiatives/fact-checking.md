# Fact checking

Status: approved by David on 2026-12-07 (#2152). Milestone: "Fact checking". Lane: Claude Code builds and Duet, with calls by whoever #165 names.

## Goal and measure

Every fact on the site is confirmed on a current official page, with a source link and a checked date.

- **Measure:** the weekly fact spot check (10 high-stakes facts against their sources, #1055): how many match.
- **Also:** open `needs-verification` issues (125 in the milestone on November 30), and merged high-stakes PRs with an open second-check mismatch (should stay 0).

## What it covers

- `needs-verification` issues: re-read official pages, confirm or take the fact off.
- The blind second check and its tools (`site/scripts/second-check.mjs`, `scripts/safe-merge.sh`).
- Daily and weekly re-checks, saved copies of government PDFs, and re-read proof (quotes) on checked dates.
- Takedowns of facts we can no longer confirm, such as #2054.
- `docs/discoveries/` entries for holes in the public record.

## Sources it relies on

Current official pages and documents from the office that runs each program or place, read the same day, with a quote saved as proof. Phone confirmations only through the call list (#165), never by an agent.

## Stays out

- Agents calling or emailing anyone. Calls go on the call list.
- Keeping a fact up because it was true once: if no current page states it, it comes off.

## How PRs merge

Takedowns merge right away. Corrections to high-stakes facts follow the high-stakes path (second check, then merge). Tool changes merge after the normal checks.
