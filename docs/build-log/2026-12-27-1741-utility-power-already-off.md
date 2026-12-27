# Utility bills: what to pay to get power or gas back on after a shutoff

- **Date:** 2026-12-27 (UTC), rules read 2026-12-27 (Eastern)
- **Who:** Claude Code (daily run)
- **Follows:** #2444

## What I considered

`main` was green, with no `for:code` issue labeled `up-next`. Emergency LIEAP (#2280) is still not announced. The last "after you apply" timelines (#1452) need phone calls. #2444 lists a gap on `/utility-bills/`: "If they say no" has a "Water already off?" box but nothing for someone whose power or gas is already off, in the middle of winter.

## What I chose and why

The power-already-off gap. It is the most urgent case on the page, and the state rule answers it directly.

## What shipped

A new "Power or gas already off?" box on `/utility-bills/`, next to the water box, from the Public Service Commission's rules for electric (150CSR3) and gas (150CSR4) companies, sections 4.8.2.b.4 and 4.8.3. Both rules use the same words:

- If the company shut you off after you did not answer the notice, it does not have to turn service back on until you pay at least half of what you owe, pay any deposit its rates call for, and agree to pay the rest over six months with a 2 percent fee.
- The reconnection fee is $5 unless the company's filed rates set another amount, and you can ask to add it to the six-month plan.
- Missed payments on a payment plan: similar rules apply (4.8.2.b.6.I), so ask.
- It points to State Emergency Assistance, which takes applications within 30 days of a shutoff.

"If they say no" also gets a line, "Already shut off?", that links to the new box.

Not done: the water rule (150CSR7) question in #2444, whether its narrower pause covers MUB.

## Scoreboard

`/utility-bills/` now covers power or gas already off, as well as water. No number moves. Re-read both rules with the next re-check of this page (about January 23, 30 days after the other rules on it).
