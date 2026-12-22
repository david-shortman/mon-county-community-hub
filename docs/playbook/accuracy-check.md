# How often is the site wrong?

A weekly random sample that answers one question: **of the listings on this site, how many have at least one detail that is wrong or that no official page backs up?** The plan, written before the first counted draw, is in [`docs/measurement-plans/`](../measurement-plans/2026-12-22-how-often-wrong.md).

It replaces the weekly spot check (#1055) in the same time slot. Three things change:

| | Old spot check | This one |
|---|---|---|
| What can be picked | About 80 food, housing, money and crisis listings | Every live listing with a fact to check (757 on December 22, 2026) |
| What the checker sees | Our listing and its sources | Only our claims. It finds the owner's page itself |
| A detail no page states | Could be scored "confirmed, worth a look" | Always a miss |

## Each week

1. **Draw.** From `site/`: `node scripts/accuracy.mjs draw YYYY-MM-DD`, with the day's date. It picks 15 listings and writes `content/accuracy/<date>.yaml`. The date alone decides the sample. Never redraw, swap a listing or skip a hard one.
2. **Check blind.** Start a different session. Give it only `node scripts/accuracy.mjs packet <date>` and the rules below. It must not open the record, the site or this repo. It reads each host's robots.txt before any page, and doesn't work around a block. It doesn't follow a redirect to a new host until it has read that host's robots.txt (in the practice draw, two checkers did by accident).
3. **Second look.** A third session re-reads every miss. It gets the claim, the page and the note. If it agrees, write `second_look: agrees`. If not, use what the page shows and say so in the note.
4. **Record.** Fill in `result`, `url`, `checked` and `note` for each claim, and `checked_by`. Never edit a claim: it is what the site said on the day of the draw. `npm run check-content` checks the file.
5. **Fix every miss** the usual way, with a correction entry and a second check. The miss still counts after it is fixed.

## Results

- `matches`: an owner or official page states every fact in the claim.
- `wrong`: the owner's page says something different.
- `not-backed-up`: the right pages were read, and a concrete fact is on none of them.
- `could-not-check`: the page would not open, or its robots.txt asks programs to stay out.

Add `could_mislead: true` and a note to a claim that matches but could still trip someone up: two official pages disagree, or we leave out something a person needs. It is counted on its own, never as a miss.

One miss makes the whole listing a miss. A listing with no miss and one fact nobody could check is left out of the rate, and counted out loud.

## What the site says

Hard questions shows no rate until 60 listings are checked. After that it shows the share, the likely range (95% Wilson interval), and how many could not be checked. The page reads the files, so nobody types the number.

## What this can't tell us

- **A mistake on the group's own page.** Only a call or a visit finds that. If someone calls 5 of the 15 each month (#165), that would show how much this misses.
- **A blind spot both AIs share.** The checker is the same kind of AI that wrote the listing.
- **Something we left out.** It checks what we say, not what we should have said.
- **Harm.** A wrong shelter address and a wrong thrift shop hour each count as one.

## Learned from the practice draw (December 22, 2026)

- **"Free" needs a source like any other fact.** Both misses were listings that said "free" when no page did.
- **Some sites can't be checked by AI.** WVU's student legal page and the library's site turned the checkers away. A person with a browser could settle those in a few minutes.
- **Show the whole listing.** The checkers first saw only the main fields, and one called a listing incomplete when its options said the missing part. Options, notes, what to bring and what happens are now included, so a draw will take longer than the practice did (about 7 minutes with three checkers side by side).

Cost: $0. It uses session time from the same budget as the old check.
