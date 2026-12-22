# Plain language cards, round 11 (#1660)

## Considered

The week 7 build queue had no `up-next` issues left. Of the table, #1660 (plain language on low-stakes cards) was the next item not already in an open PR. Graded every resource card's "Who it's for" opening (first two sentences, Flesch-Kincaid, the same `grade()` as `site/scripts/check-reading.mjs`): 53 of 454 above grade 9.

## Chose

Ten low-stakes cards in work, records, veterans, growing and community topics, with no Spanish translation and in no open PR. Wording only: no fact, number, name, date, phone or link changed, and every official quote is kept word for word.

Skipped on purpose: Special Olympics and Disability Rights of WV (the disability terms set the grade), vehicle inspection (a plainer version changed what the rule covers), WVU Extension garden help (the program names set the grade), and all high-stakes cards (they need a second check).

## Shipped

New "Who it's for" wording on: PCs for People, Social Security death reports, conservation help for farmers (AgEP), the Huntington VA benefit office, West Virginia National Cemetery, the FTC Funeral Rule, the library's digital navigator, Federal Bonding, the library's job and computer help, and WV SBDC coaching. Their openings went from grade 9.1 to 10.7 down to 5.8 to 8.9.

## Scoreboard

Cards above grade 9 by this count: 53 to 43. The scorecard's `cards_above_9` (from `dist/reading-grades.json`) should drop by about 10 in the week 51 scorecard, checked December 20.
