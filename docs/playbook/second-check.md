# Running the blind second check

David chose a blind second check for high-stakes items on #97 (October 30, 2026). [Trust and AI](trust-and-ai.md#the-independent-second-check) says what it is and why: a different session checks each claim on its own, without seeing the first session's sources, and a mismatch blocks the merge. This page is how to run it, step by step, with the tools that make it repeatable. It answers #1098.

## When it is needed

A PR needs a second check when it adds or changes a record in `content/orgs/`, `resources/`, `calendar/`, `secondhand/`, `boards/` or `places/` that is top tier: a topic of `health`, `money`, `housing`, `family`, `taxes` or `voting`, any `calendar/` entry, or a record the risk rubric scores 6 or more. The tools find the first two kinds on their own (`isTopTier()` in `site/src/lib/content.mjs`). They also check every record the High stakes label job counts: a topic or interest of `housing`, `money` or `food`, or a record that names a crisis line (`needsCheck()` in `site/src/lib/second-check.mjs`, #2566). So a PR that gets the `high-stakes` label always gets a packet, and a takedown cannot carry a reworded food card. A record the rubric raises has no field that marks it yet, so its author names its file to `claims` by hand. Hiding a record does not need one (taking a wrong item down never waits), and the verdict skips hidden records.

## The steps

1. **The author makes the claim packet.** From `site/`:
   ```
   node scripts/second-check.mjs claims > ../claims.md
   ```
   It lists one row per field (hours, phone, cost, who it is for, address, dates) for each top-tier record the branch adds or changes, and nothing else: no source links, no URLs from the text, no file paths, no notes. Name files to make a packet for them instead (`node scripts/second-check.mjs claims resources/example.yaml`). Do not commit `claims.md`.
2. **A different session checks it.** Start a fresh session (for example with `create_session`, with this repo attached) and give it only the packet and this instruction: "You are the second checker for PR #N. Do not open the PR, its diff or the record's file. For each claim, find the owner's own page, read it, and fill in the table. Post the table as one comment on PR #N that starts with `## Second check`." The checker works from the [source order](source-order.md) and the [research method](research-method.md), and finds sources on its own. The session that wrote the change must not fill in the table.
3. **The checker posts the table** as a PR comment. Each row is `confirmed`, `changed` or `not found`, with the owner's source URL and the date it was read.
4. **The author reads the verdict.** From `site/`:
   ```
   node scripts/second-check.mjs verdict --pr N
   ```
   It exits 0 when every claim in the PR's packet has a row that is confirmed with a URL and a date, or when the PR changes no top-tier record. A partial table, or a table for another record, does not pass. It exits 1, and says why, when the table is missing, a row has no result, or a row is `changed` or `not found`.
5. **A mismatch blocks the merge.** Do not average or smooth it over. Either the author fixes the record to match the owner's page and a third look confirms it, or the record is hidden (`hidden.reason: unconfirmed-risky`) until it is settled. A `not found` means the fact comes off. The verdict lifts the block only when a later table (the third look) marks the same field and claim, word for word, `confirmed`. This holds on every PR, including one that changes only pages (#2141).

One limit: every session posts on GitHub under the same account, so the verdict cannot tell who posted the table. Whoever starts the checker session says so on the PR ("second check by session ..."), and the author never posts the table.

Since 2026-11-28 (#2100), most shelter, housing, food, money and benefits PRs are labeled `high-stakes` instead of `for:david`. They merge after this check, and `scripts/safe-merge.sh` refuses them until a `## Second check` comment is posted after the PR's latest commit and the verdict passes (#2134). Only the narrow list in `docs/COORDINATION.md` still waits for David: crisis line numbers and the crisis strip. Tonight's shelter status joined the second-check group on 2026-12-10, and a change that only moves `checked:` dates needs no second check (#2107). `safe-merge.sh` can see that the comment exists, but not who wrote it. So the author never posts the table, and whoever starts the checker session says so on the PR.

**Takedowns skip the check** (David, 2026-12-28, on #2520). `docs/COORDINATION.md` says taking down a wrong item merges at any stakes level, so `safe-merge.sh` runs `node scripts/second-check.mjs takedown --pr N` first. It passes only when every top-tier record the PR touches is deleted, newly hidden, or changed only by dropping whole sentences, whole fields or whole list items. Besides those records, the PR may change only `content/corrections/` and `docs/` (a correction and a build log). A record that was hidden and is shown again is not a takedown. Anything added, reworded, moved (a `checked:` date too) or cut inside a sentence still needs the check, since dropping one word such as "not" can flip a meaning. To take down part of a sentence, drop the whole sentence. One limit stays: dropping a whole sentence can still change what a card means (for example "This does not apply to renters."), so the correction should say what came off and why. A takedown still logs a correction and still needs an initiative milestone.

A PR that changes only pages (no record in `content/`) gets no packet from `claims`. Its author writes the packet by hand from what the diff asserts, in the same table form. The verdict says "not needed" for such a PR unless a posted table has an open `changed` or `not found` row. The packet from `claims` includes `what_to_do`, since that is where dates and steps usually change, and since 2026-12-31 also `what_happens`, `steps`, `options`, `what_to_bring` and `notes`: residents read those on the card too (#2551).

PRs the High stakes check labeled `for:david` before that date keep the label until the check runs again. Merging `main` into the branch re-runs it: if the PR is not on the narrow list, the check takes back the `for:david` it added (#2139) and adds `high-stakes`. A `for:david` a person or session added by hand stays.

**Hours: ask about breaks.** When a claim has hours in it, the checker also looks on the owner's page for a holiday, winter or summer closure. In December 2026 a food pantry was closed for a break while our listing showed its usual hours (#2435). If the owner posts nothing about holidays, say so in the notes. A place on a break can be marked with `closed` in `content/food-days.yaml`.

## What it costs

No money. Each second check is one more short session, so it uses session time from the same budget as other work ([budget](../operations/budget.md)). The risk rubric keeps it to top-tier items so it does not turn into a rubber stamp.

## Where it stands (November 14, 2026)

- **Built:** the claim packet and the verdict reader (`site/scripts/second-check.mjs`, `site/src/lib/second-check.mjs`), with tests in `site/test/second-check.test.mjs`. The PR template already has the table.
- **Baseline:** of the last 25 merged PRs, 4 changed top-tier records (#1781, #1790, #1799, #1807). None had a filled, confirmed second check table. One (#1807) had the claim column filled in, with no results.
- **Not yet enforced.** Nothing stops a merge without the check today. Two changes would, and both are rules changes for David: adding the step to `docs/COORDINATION.md`, and having `scripts/safe-merge.sh` run the verdict and refuse on exit 1. Both are proposed, with exact wording, in a `for:david` PR from sprint wave 15.

## Sources checked

The process is David's decision on #97 ([his comment](https://github.com/david-shortman/mon-county-community-hub/issues/97#issuecomment-6524402282)), as written in [trust and AI](trust-and-ai.md#the-independent-second-check), whose sources were checked there. The baseline was read from the GitHub API on November 14, 2026.
