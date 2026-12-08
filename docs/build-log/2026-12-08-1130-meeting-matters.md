# 2026-12-08: Follow a matter across meetings (#2084, step 3)

- **Considered:** no issue labeled `up-next`. On the week 7 plan, #2048 was already done, the explorer stack is with another session, and the high-stakes merges happened last night. The next step on #2084 was step 3: link a first reading to its second reading and vote, or a tabled case to its rehearing.
- **Chose:** a small registry of matters (`content/matters/`) linked from agenda items and minutes actions, with a mechanical rule: a record links only when it uses one of the matter's words, word for word. That keeps every link checkable and avoids guessing. Only matters with two or more records.
- **Shipped:**
  - [`docs/decisions/2026-12-08-1100-meeting-matters.md`](../decisions/2026-12-08-1100-meeting-matters.md), with the rules (same words only, at least two records, describe the path never the outcome, no ranking).
  - 8 matters with 22 linked steps across 16 records. Among them: the City Neon USA sign variances (tabled in October, heard in November), the Health Department renovations (bid opening, award, design agreement), Star City's Springdale zoning map amendment (tabled, then approved), and the Morgans Run water line extension (Council ordinances, then MUB's project list).
  - `matterProblems` in `site/src/lib/agendas.mjs`, run by `npm run check-content`, with unit tests. `stepsForMatter` lists the steps oldest first.
  - `/meetings/matters/` and a page per matter. Each linked item on the agenda and past-meeting pages says "Follow it across meetings". A link from `/meetings/agendas/`.
  - `matters` on items and actions in the API (schema and contract), `llms.txt` entries, the content README and the agenda guide steps.
- **Scoreboard:** no number tracks this yet. Check on 2026-12-14 that new guides and minutes from the week link to existing matters where the records use the same words (the Idemia correction on Dec 10 is the next likely step).
- **Cost:** $0.
