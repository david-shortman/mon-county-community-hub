# The explaining pages

Eight pages say what this site is and how it works. They are for a busy person who runs a program, reads on a phone, and may be wary of AI. They speak for the project, so every change waits for David.

| Page | The reader's question | The eye goes | One action |
|---|---|---|---|
| `/about/` | What is AI doing here, and what isn't it? | Town photo, headline, four lists | What's in it for my group |
| `/how-it-works/` | How does it get made and checked? | Six numbered steps, then "It can miss" | Tell us |
| `/fast-answers/` | What can my project borrow? | Three numbered ideas, two phone pictures, a live clock | See the code |
| `/learning-from-others/` | Do you know about the others doing this? | "To be clear" box, 82% and 36% | Tell us |
| `/one-mistake/` | Does the checking really happen? | Dates, crossed-out line, fixed line | Read our mistakes |
| `/partners/` | What do you want from me? | What you get, what we won't do, the button | Find my group |
| `/hard-questions/` | What are you not telling me? | Big short answers | Tell us |
| `/who-is-david/` | Who answers for this? | His own words | Send David a note |

`/the-idea/` now forwards to `/about/`, and `/how-we-check/` to `/how-it-works/` (`site/src/lib/moved.mjs`).

## Rules

- **Limits in plain sight.** Every page says what we can't do or don't know at full size, never in small print.
- **Real examples only,** with a date and a link. If an example stops being true, date it or swap it.
- **Don't make the oversight sound stronger than it is.** David does not regularly review the AI's changes. A second AI check is not a person.
- **No first-person words for David.** `/who-is-david/` holds his own, moved unchanged from the old About page.
- **No partners, quotes, or claims of being first or best.**
- **One yellow button per page,** in the teal block.
- **Numbers come from the data files** when they change over time (fixes, visits, groups, listings, group requests). A number from one test run carries its date.

## The look

Used only on these pages, through `ExplainPage.astro` and `src/styles/explain.css`. White page, Fraunces 800 headings, Atkinson Hyperlegible Next text, teal (#0f4c5c) and yellow (#ffd166) in one block. Both fonts are open (SIL Open Font License), cut to basic Latin, and served from this site. Dark mode has its own colors. `npm run check-contrast` holds every text color to 7 to 1.

## Where each example comes from

| Line | Proof |
|---|---|
| Legal Aid's closed form, the second check and the line taken out | Issue 2372, pull request 2384 |
| The fix was stopped once for saying "today" | Site run 50862547916, `check-time-words`, December 21, 2026 |
| Two closing times for the recycling center | `content/resources/mon-county-recycling-drop-off.yaml` |
| Office hours no page backed up | `docs/build-log/2026-12-21-2341-drop-unsourced-text-and-hours.md` |
| Two "last checked" dates for one shelter, and long pages | `docs/reviews/2026-12-07-site.md` |
| 74 of 76, and 0 of 74 | `docs/scoreboard.md`, December 20, 2026 run |
| Some listings re-read at random most weeks | `docs/scorecard/spot-checks/`, then `content/accuracy/` |
| About 50 listings re-read, one out of date, two with a detail not backed up, and more that it missed | `docs/scorecard/spot-checks/` (five runs, November 1 to December 19, 2026), issue 2378, and the second check on pull request 2419 |
| Real searches pick the work from January 2027 | `docs/plans/2027-q1-experiments.md` |

## Where each example on `/fast-answers/` comes from

| Line | Proof |
|---|---|
| 14% and 69% on 108 sentences, nearly 1 in 3 still wrong | `node scripts/say-test.mjs --final`, December 22, 2026: 13.9% and 68.5%. Not the practice half, which the settings were chosen on |
| Only three listings show open or closed now | `/vote/`, `/drivers-license/` and `/recycling/`: `PlaceCard` with `opening_hours` |
| Two offices would have said "Open now" on Christmas Day | The second check on pull request 2437, fixed in 2439 |
| Money page, about 15 phone screens to 5 | Pull request 2434, measured at 390 by 844 |
| Mental health, before and after | Pull request 2436. The pictures are in `site/public/explain/` |
| The line about suicide that got cut, and caught | The first `## Second check` on pull request 2436 |
| The food pantry shown open during its break | Pull request 2435, `content/corrections/2026-12-22-the-rack-winter-break.yaml` |
| "Now we ask about holidays" | The holiday line in `docs/playbook/second-check.md` |
| The live clock | The same rule as `AfterHours.astro`. Change both together. |

## Rules for `/learning-from-others/`

- **Never read as a partnership.** The "To be clear" box stays near the top.
- Name a group only for something on its own public page, or in a named report. Say what it does well. Never rank or criticize.
- Every "Where we could be useful" is something we can already do, or a dated line in [the quarter plan](../plans/2027-q1-experiments.md).
- If a group asks to come off, take it off the same day.
- TheLink is left off until David has written to its makers. He writes that himself.

## Check these when they change

- The January to March 2027 steps with others: `/learning-from-others/`.

- The sentence search, the after-hours box or the open badges: `/fast-answers/`.

- The rules on who approves what (`docs/COORDINATION.md`): About, Hard questions, How it works, Who is David.
- The January, February and March 2027 experiments: step 6 of How it works.
- The first resident test, call to a group, or screen reader test: "Nobody, yet" on About, steps 5 and 6, and Hard questions.
