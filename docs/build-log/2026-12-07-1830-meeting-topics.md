# 2026-12-07: Follow a topic across meetings (neutral topic tags, #2084 step 2)

- **Considered:** the week 7 plan, top down. #2215 (LIEAP) and the other high-stakes pages wait on plan approval (#2152). The spot check (#1055) is Duet's. The #2149 re-sort is done. The #2037 explorer stack shows no conflict today. Next is #2084: neutral topic tags on agenda items, approved by default on December 7 under the 14-day rule.
- **Chose:** the smallest complete slice that residents can use: a fixed topic list, tags on every existing agenda guide, and a page per topic. Minutes records and following one matter across meetings (step 3) are left for later runs, so this PR stays reviewable.
- **Shipped:**
  - [`docs/decisions/2026-12-07-1800-agenda-item-topics.md`](../decisions/2026-12-07-1800-agenda-item-topics.md): 11 topics (budget, roads and transit, housing and land, zoning, water and sewer and trash, parks, police and fire, health, appointments, staff, contracts) and the rules: tag only from the item's own words, none on procedural items or items the agenda gives no detail on, no ranking.
  - `TOPICS` and the `topics` field in `site/src/lib/agendas.mjs`. `npm run check-content` rejects any id off the list, an empty list or a repeat. Unit tests in `site/test/agendas.test.mjs`.
  - Tags on 65 items in 16 of the 18 guides. The City Council guide for December 1 and the Land Reuse guide for November 12 have none, because their items name no subject.
  - `/meetings/topics/` and one page per topic, newest meeting first, linking each item to its guide and the official agenda. Each tagged item in a guide links to its topic page. A link from `/meetings/agendas/`.
  - `topics` on each item in `/api/v1/agenda_guides.json` (schema and contract), the new pages in `llms.txt`, and the tagging step in `docs/process/agenda-guides.md`.
- **Scoreboard:** no number on the scoreboard tracks this yet. What to check on 2026-12-14: new agenda guides written this week carry topics, and the topic pages have more meetings on them.
- **Cost:** $0.
