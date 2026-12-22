# 2026-12-07: Site search: "county commission" finds Who decides

- **Considered:** no issue was labeled `for:code` and `up-next`. Down the week 6 table: #939 has nothing left that can merge without David, and the crime numbers on #772 cannot be read any more (the FBI Crime Data Explorer's robots.txt answers 403, so under `docs/operations/automated-reads.md` nothing on it is read; noted on #772). #1676 had one ranking miss left that is not a content gap or a crisis-word question: "county commission" did not put `/who-decides/` in the top 3, though that page lists "county commission" as an "Also called" word.
- **Chose:** fix the cause in `site/src/lib/search-plan.mjs`. "county" is a filler word, so the typed words were cut to "commission" before being compared with the "Also called" entries, and the exact entry never matched. Now an entry that is word for word what was typed always counts, place words included. The shorter rule from wave 20 stays: "county taxes" still does not match "where county taxes go".
- **Shipped:** the one-line rule in `search-plan.mjs` (used by both the search page and the test), and a unit test in `site/test/search-plan.test.mjs`.
- **Scoreboard:** site search test (`npm run search-test`): **328 of 331** in the top 3, up from 327. No query that passed before fails. The 3 left are "snap benefits stolen" and "AA meetings" (pages wait in #1823 and #1836) and "abuse" (crisis words, David). Check on the next findability run, 2026-12-13.
- **Cost:** $0.

Checked 2026-12-13: the site search test is 327 of 331 (98.8%) on main, not 328. One of the expected wins is not on main yet or another query slipped.
