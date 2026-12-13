# 2026-12-08: Meeting topics include what was decided (#2084)

- **Considered:** the week 7 plan, top down. The second-checked high-stakes PRs merged last run. The explorer stack (#2040) is in another session's hands. Next was the step I left on #2084 after #2221: tag minutes actions too, so each topic page shows what boards decided, not only what was on agendas.
- **Chose:** the same fixed list and rules as agenda items, applied to the actions in `content/minutes/`, shown on the topic pages under "What was decided". Following one matter across meetings (step 3) is still next.
- **Shipped:**
  - `topics` on minutes actions, checked by `npm run check-content` (one shared `topicProblems` check for items and actions). Unit tests in `site/test/agendas.test.mjs`.
  - Tags on 55 actions in 9 of the 10 minutes records (the City Council special meeting of October 6 had only procedural motions).
  - `/meetings/topics/<id>/` now has "On agendas" and "What was decided", each newest meeting first, with links to the official minutes and a note when minutes are a draft. `/meetings/topics/` counts both.
  - Each tagged action on a body's page links to its topic. `topics` on each action in `/api/v1/meeting_decisions.json` (schema and contract).
  - The decision file now covers minutes and spells out how payments (requisitions, bills, accounts payable) and police, Sheriff and 9-1-1 hires are tagged, as the review on #2221 suggested. The minutes step in `docs/process/agenda-guides.md` says to tag.
- **Scoreboard:** no number tracks this yet. Check on 2026-12-14 that new minutes records carry topics.
- **Cost:** $0.
