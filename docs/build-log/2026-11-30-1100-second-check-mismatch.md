# Second check: an open mismatch blocks every PR, and the packet includes what_to_do

- **Date:** 2026-11-30 (UTC)
- **Who:** Claude Code (daily run)
- **Issue:** #2141

## What I considered

Two holes in the merge gate showed up on 2026-11-29 and 30:

1. **#1829 (pages only)** merged while a blind checker's `changed` row was still open. `second-check.mjs verdict` returns "not needed" when no `content/` record changes, without reading the posted tables. So `scripts/safe-merge.sh` let it through. A later third look confirmed the page, so nothing wrong went live.
2. **#2144 (a resource record)**: the claim packet listed only Phone and Who it's for. It left out `what_to_do`, the only field that changed (dates and steps), so those rows had to be added by hand.

Also, the checker on #1829 wrote `changed. The children part matches ...`. The parser wanted the bare word, so it read that row as having no result. The page-only path then could not see the mismatch at all.

## What I chose

- `openMismatches(rows)` in `site/src/lib/second-check.mjs`: the `changed` and `not found` rows that no later row confirms with the same field and claim. `verdict --pr` now runs it on PRs that need no packet too, and exits 1 when one is open.
- `verdict()` uses the same rule. A mismatch followed by a third look that confirms the same claim no longer blocks forever. Before, the only way out was deleting the comment.
- A result cell is read by its first word, so a note after `changed` or `confirmed` does not hide it.
- `claimsFor()` lists `what_to_do` as a "What to do" claim.
- `docs/playbook/second-check.md`: page-only PRs need a hand-written packet, and a third look must repeat the claim word for word.

Re-run on the real PRs: #1829's tables now report one open mismatch, so it would have been refused. #2144 now asks for a "What to do" row it did not have, which is the stricter packet doing its job (it is already merged).

## What shipped

- `site/src/lib/second-check.mjs`, `site/scripts/second-check.mjs`, `site/test/second-check.test.mjs` (3 new tests, 1 updated), `docs/playbook/second-check.md`.

## Scoreboard

Merged high-stakes PRs with an open `changed` or `not found` row: 1 (#1829) before this. It should stay at 0. The Monday retro's spot-check sample can count it, starting 2026-12-07.

## Cost

$0. Checkers get one more row per record.
