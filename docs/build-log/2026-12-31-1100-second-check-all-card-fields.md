# 2026-12-31: The second check covers every field a card shows

- **Considered:** #2550's first item said the NCWVCAA weatherization card never told renters about the landlord's 25% share. I added it (#2551), and a blind check confirmed it, but the card's `notes` already said it. The second-check packet (`claimsFor` in `site/src/lib/second-check.mjs`) leaves out `steps`, `options`, `what_to_bring`, `what_happens` and `notes`, so the round 15 checker could not see the note. Those fields are on the card, so their facts were never blind-checked either. The accuracy sample (`site/src/lib/accuracy.mjs`) had found the same gap and patched it for itself only.
- **Chose:** close #2551 unmerged (it would only repeat the note) and fix the packet. Every field a resident reads on a card now goes to the checker.
- **Shipped:** `claimsFor` adds rows for What happens, Steps, Options, What to bring and Notes, each list in order as "(1) ... (2) ...". `accuracy.mjs` now adds only the fields the packet lacks. The tests are updated, plus a new one. `docs/playbook/second-check.md` says what the packet includes.
- **Scoreboard:** no number moves. Every later high-stakes PR's second check now covers the whole card, not just its first fields. A checker will have more rows to read on cards with long lists.
- **Cost:** $0.
