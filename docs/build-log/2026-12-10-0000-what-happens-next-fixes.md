# 2026-12-10: "What happens next" on four cards, second check fixes (#1831)

- **Considered:** no `up-next` or agenda issue. First I opened #2260 and #2261 for the two calls the last runs left without an issue (the Child Care Resource Center toll-free number, and whether DoHS still takes old stolen-SNAP claims). Then #1831, a ready help PR (what happens next on the Legal Aid eviction, VITA, Summer EBT and Section 8 cards), blocked by five second-check rows and a merge conflict.
- **Chose:** fix each row to what the owner pages say, merge `main`, then a fresh blind check:
  - **Legal Aid eviction card:** the conflict was the old November closure note, already removed on `main` in #2180. I kept `main`'s line plus this PR's new "what to bring" and "what happens" fields.
  - **Section 8 and public housing card:** "free to apply" is on no FMHA page, so it is gone. The hours line said Monday to Thursday with a noon to 1 p.m. lunch, but FMHA's pages give different hours for the Morgantown office. It now says the two offices keep different hours, so call before you go.
  - **Summer EBT card:** "free" is on no owner page. "Watch for the 2027 application in the spring" is on no owner page either. It now gives the 2026 dates and says to check the state's Summer EBT page for news about next summer.
- **Later rounds:** the next check found two more lines no owner page states. One was the Section 8 card's "not quick help for rent that is due now", which now says applicants go on a waiting list first. The other was the Legal Aid card's "free forms ... for appealing to Circuit Court": Legal Aid has a guide to appealing, and says the forms are at the Magistrate Court Clerk's Office. That line was also live on `main` and is fixed.
- **Shipped:** on the PR's branch, `content/resources/fmha-section-8-and-public-housing.yaml`, `wv-summer-ebt.yaml`, and the merge of `legal-aid-wv-eviction-help.yaml`.
- **Scoreboard:** high-stakes help PRs ready to merge: one fewer blocked. Check on 2026-12-14.
- **Cost:** $0.
