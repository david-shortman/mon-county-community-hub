# 2026-12-10: Lifeline "Companies Near Me" card, second check fix (#1867)

- **Considered:** #1867 (getting online: find a Lifeline company, and a low-cost computer by mail) was marked blocked by its author. Both blockers are gone: the plans were approved (#2152), and a check posted after the head commit replaces the old rows. A fresh blind check confirmed the steps but marked "Who it's for" changed: the Lifeline page names no audience.
- **Chose:** say who it is for in the page's own terms ("anyone who wants to find a phone or internet company in their area that offers Lifeline"). Add the page's warning that the results may not list every company, which I read on lifelinesupport.org on 2026-12-09 and quote in the source.
- **Shipped:** `content/resources/lifeline-companies-near-me.yaml` on the PR's branch, after merging `main`.
- **Scoreboard:** none directly. This clears a blocked high-stakes PR from the getting-online work (#217).
- **Cost:** $0.
