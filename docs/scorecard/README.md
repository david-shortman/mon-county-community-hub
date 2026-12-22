# Weekly scorecard

One table a week that shows whether the site is better than what residents have today, and what moved since last week. Each file is one week: `YYYY-Www.md` to read, and `YYYY-Www.json` that the next week compares against. Asked for in #1052; design in the [scorecard design doc](https://claude.ai/artifact/QeSvygH6YKeXpVNyLcnAyv).

## How it is made

The [Scorecard workflow](../../.github/workflows/scorecard.yml) runs every Monday at 10:23 UTC, after the Sunday findability check. It builds the site, runs the slow-phone test, runs [`site/scripts/scorecard.mjs`](../../site/scripts/scorecard.mjs), and opens and merges a PR that adds only the two files here. The PR opens, but a PR opened with the workflow's own token starts no other workflows, so its required checks never run and the merge fails. The workflow then opens a `for:code` issue that names the PR. A session merges `main` into the PR's branch and pushes, which starts the checks, then merges it with `scripts/safe-merge.sh` (#2191). If the workflow cannot open the PR at all, the issue holds both files instead, and a session adds them by hand.

It costs nothing: about 10 minutes of a free GitHub runner a week. It uses no accounts, no keys and no data about people.

To make one by hand, in `site/` after `npm run build`:

```
node scripts/lighthouse.mjs --json /tmp/lighthouse.json
node scripts/scorecard.mjs --lighthouse /tmp/lighthouse.json
```

GitHub reads use the `gh` command on a hand run. Add `--no-github` to skip them.

## Where each number comes from

| Lane | Measures | Source |
|---|---|---|
| Information | High-stakes PRs waiting, and how many are older than 2 days (#1056) | Open PRs, checked with the same rules as the High stakes check (`site/scripts/high-stakes.mjs`) |
| Information | "Not out yet" lines and typed phone numbers no record has, on high-stakes pages (#1056) | `site/scripts/check-typed-facts.mjs` |
| Information | Checked dates within 30 and 90 days, oldest checked date | Every `checked:` date in `content/` |
| Information | Broken, moved and phone-not-found sources | The open Source check issue |
| Information | Corrections, Help wanted gaps | `content/corrections/`, `content/gaps/` |
| Information | Answer pages, reach outside Morgantown | `content/findability/score.py` on the latest run, `content/findability/reach.py` |
| Presentation | First page, words before the answer, must call | The latest source benchmark (`content/findability/benchmark/`) |
| Presentation | Reading grade, resource card lines above grade 9 | `dist/reading-grades.json` from `check-reading.mjs`. Since 2026-11-03 only prose counts: button rows, source lines and date chips are left out (#1621). Since 2026-11-03 a sentence that ends in a quote mark or bracket counts as one (#1665): 19 pages' full-text grade dropped 0.1 to 0.6, no summary number moved |
| Presentation | Contrast, accessibility fixes waiting | The build (it fails if contrast drops), `docs/accessibility.md` |
| Infrastructure | Pages, page weight | `dist/page-weight.json` from `check-weight.mjs` |
| Infrastructure | Slow 4G phone speed (#1053) | `site/scripts/lighthouse.mjs`: Lighthouse 13.5.0 mobile test on five pages of the live site, one run each |
| Infrastructure | Health failures this week, live feeds | Health issues opened in the last 7 days, `/api/v1/feed-health.json` on the live site |
| Infrastructure | Page files added this week | git history of `site/src/pages/` |
| Outcomes | Findability score, our pages in search, needs where we beat every source | The latest findability run and source benchmark |
| Outcomes | Page views, whole site (#1432) | The newest month in `content/use/visits.yaml`, copied by hand from the visit counter (no script may read it) |

"Today's sources" means the other sources in the latest source benchmark (the county resource guide PDF, the city page and official pages), where a number can be compared. A number that could not be read says "not read", never zero.

## Reading the Move column

- **better** or **worse**: the number moved more than its noise, in a good or bad direction.
- **about the same**: it moved, but within the noise. Noise: findability 2 points, reading grade 0.3, page weight 1 KB, main content time 0.3 seconds, blocking time 50 ms, layout shift 0.02. Everything else: any change counts.
- **up** or **down**: a count with no good direction, like corrections logged.

## Limits

- "High-stakes PRs waiting" counts changes that are written but not live. It cannot see a change in the world that nobody has written up yet.
- The two typed-text counts are hints, not errors. A "not out yet" line is right until the source posts the date; the list is there so a person re-checks each one. This is the gap that let last season's LIEAP line stay on `/utility-bills/` after its record was fixed (#1056).
- Lighthouse runs once per page from a GitHub server, after one warm-up run that is thrown away, so the time moves a little from week to week. The first GitHub run (2026-W44) had no warm-up, and its 536 ms of blocking time on the home page was most likely Chrome starting up. The goal from #1053 is under 2.5 seconds for the main content on every page.
- Visits are not measured. That waits on a choice by David.
