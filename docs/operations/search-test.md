# Site search test

Does the site's own search box (`/search/`, built with [Pagefind](https://pagefind.app/)) find the right page for the words residents actually type? This test answers that with a fixed set of queries, so we can see whether a change made search better or worse. Started in #529 (wave 6).

It costs nothing: it runs in Node on the index the build already makes, with no outside service.

## What it checks

- **The queries:** [`content/findability/search-queries.yaml`](../../content/findability/search-queries.yaml). About 250 searches, each with the page or pages that answer it. They are plain words and slang ("food stamps", "shut off notice", "dentist cheap"), short forms ("EBT", "LIEAP", "DMV"), common misspellings ("medicade", "narcain") and full questions, many from the [findability question set](../../content/findability/questions.yaml).
- **A hit** is a query whose expected page is in the **top 3** results. The score is hits out of all queries, also broken out by kind (everyday, short, misspelled, question), plus how many queries got no results at all.
- **The same code as the page.** The search page and this test both run `find` from [`site/src/lib/search-plan.mjs`](../../site/src/lib/search-plan.mjs) (#1286): fix common misspellings, drop filler words (including small words in a full question like "but", "have" and "there", #1676), swap words our pages say another way ("rehab" becomes "treatment", in `SAME`), search, put pages with more of the reader's words first (in a question of 4 or more words, the whole sentence as typed counts for less than its topic words, #1676), put a page first when one of its "Also called" entries is exactly what was typed, or when every topic word of a longer entry (three or more) was typed (#1676), and put printouts, helper pages and group pages whose name does not match after the guides. The page gets this code as an inline script from `inlineSource()`, so one change moves both. A test checks that the page's copy gives the same answers as the module. In saved runs, `count` is how many results were shown, up to 10.

## Crisis words and pins (#1647)

Two rules in `search-plan.mjs` are about safety, not ranking. David chose both on November 3, 2026.

- **The line always shows (December 2026).** The 911 and 988 line is above the results on every search. A list cannot catch the many ways people say they are in danger: in a test of 80 unseen danger sentences, these words and patterns caught 13.
- **`CRISIS` and `CRISIS_SAID`:** exact words ("suicide", "kill myself", "overdose") and sentence patterns ("i cant take it anymore", "he hits me"). They decide which page goes first, not whether the line shows. `test/search-danger.test.mjs` holds examples that must match and look-alikes that must not. Passing it does not mean the search understands danger.
- **`PIN`:** the page that goes first. Violence patterns: `/life-events/leaving-an-unsafe-home/`. Overdose patterns: `/drugs-and-alcohol/`. Suicide and self harm words and patterns: `/mental-health/`. Violence is checked first. For violence (`hush`), words typed in our box never go in the address, so the browser does not save them. A link that already has the words is cleaned on opening, which can be too late for the history.

A query marked `first: true` in the test set must have its first expected page as the very first result, not just in the top 3. "suicide", "suicidal", "kill myself" and "sucide" use it.

Pins are a new kind of rule that overrides the order, so keep them to crisis words. Adding a pin or a crisis word changes what residents see about crisis help, so it waits for David ([`docs/COORDINATION.md`](../COORDINATION.md)). The box's words come from the crisis line, never from the search code.

The queries are written by us. The site never logs, counts or stores what visitors search for (see the [privacy page](../../site/src/pages/privacy.astro)), and this test does not change that.

## Sentence search (December 2026)

People often type what is happening, not a topic: "we dont have enough to eat til payday". The word search is poor at that, so [`site/src/lib/say.mjs`](../../site/src/lib/say.mjs) also compares what was typed with example sentences for each page in [`content/say/sentences.yaml`](../../content/say/sentences.yaml).

- **How it matches:** it drops small words, then compares the words, word pairs and four-letter pieces that are left. The pieces forgive typos. Rare words count more. A page scores by its best few sentences. There is no AI model, and nothing typed leaves the phone.
- **How the two are put together:** short searches lean on the word search. Long sentences, and ones no page has every word of, lean on the example sentences. The word search's first result always stays in the top 3. A crisis search keeps its own order.
- **When it loads:** when someone starts typing or searches. If it fails to load, the word search works alone.
- **On a weak signal:** the sentences arrive long before the word search. A clear match, or a crisis page, shows right away, and the rest is added underneath so nothing moves under a person's thumb.
- **Privacy:** when the closest page is about leaving an unsafe home or protective orders, the words are kept out of the address.
- **The exam:** `npm run say-test` in `site/` (after a build) runs the practice half of [`content/say/exam.yaml`](../../content/say/exam.yaml) and shows misses. `-- --final` runs the final half and shows totals only. A different agent wrote the exam without seeing the sentences. Never copy exam questions into the sentences; a test checks. When the final half has been used for many choices, have a new one written.
- **Adding a page:** give it 15 or more sentences that differ from each other, in words residents use. Never paste in a real person's words.

## Running it

```sh
cd site
npm ci
npm run build                          # or let the test build just the pages and index
npm run search-test                    # print the score
npm run search-test -- --show-misses   # also list every miss and what came back instead
npm run search-test -- --save          # save content/findability/search-runs/<date>-<time>.json
npm run search-test -- --plain         # raw words with no plan, the way search worked before #529
npm run search-test -- --build         # rebuild the pages and index first (skips the other build checks)
```

`--summary <file>` writes the Markdown report to a file. CI uses it.

## In CI

The Site workflow runs the test after every build and adds the report to the run's summary page (open the run, then scroll to "Site search test"). It is **never a gate**: a low score does not fail the build. Look at it when a PR changes page wording, page structure, `content/also-called.yaml` or the search code.

## Saved runs

Dated results go in [`content/findability/search-runs/`](../../content/findability/search-runs/), one JSON file per run: the date, the mode (`plan` or `plain`), the score by kind, and for each query its top 3 pages, the rank of the expected page and whether it was a hit. Save a run when you change search on purpose, so the next session can compare. Do not save one for every PR.

## Improving a score

Work through the misses (`--show-misses`) and pick the fix that also helps someone reading the page:

1. **The page never uses the word people search for.** Add a short entry to [`content/also-called.yaml`](../../content/also-called.yaml). It shows a visible "Also called: ..." line at the end of the page, weighted like a page title in search. Only add words for what the page really covers. Never hide text for search.
2. **A misspelling or run-together word.** Add it to `SPELLING` in `site/src/lib/search-plan.mjs`. The search page says "Showing results for ..." so the fix is never silent.
3. **The right page is there but lower.** Usually a page with many repeated listings is crowding it out. Mark repeated parts with `data-pagefind-ignore` (the "Also check" links and the Make a list place list already are). Do not ignore a page's own content.
4. **No page answers it.** That is a content gap, not a search problem. Open an issue, or leave the miss in the report as a reminder.
5. **The expected page was wrong.** Fix the query's `expect` list, and say why in the PR.

Tuning Pagefind's ranking settings (`termFrequency`, `pageLength`, `termSaturation`) was tried on 2026-11-01. No setting moved the score by more than one query, so the defaults stay.

Changes to `content/also-called.yaml` for pages about shelter, crisis help, food or benefits wait for David, like any change to what those pages show ([`docs/COORDINATION.md`](../COORDINATION.md)).
