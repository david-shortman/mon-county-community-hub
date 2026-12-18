# 2026-12-18: Shot pages stop calling Vaccines for Children "free" (#2345)

- **Considered:** #2345. A blind second check on #2344 found no Health Department page that calls Vaccines for Children shots "free"; its page calls VFC "a federally funded program." #2344 fixed the two shot cards. `/flu-shots/` still said "free" in three places, and `/school-shots/` in two. CDC's VFC pages cannot be read (its robots.txt answers 403), and the state's immunization page returned 404, so no readable official page backs "free."
- **Chose:** match the cards. Each line now says children who qualify can get shots through Vaccines for Children, a federally funded program, with the same eligibility list. The pages do not say what families pay, since no source we can read says. Cost: $0.
- **Shipped:** `/flu-shots/` (description, lede, the children's cost line) and `/school-shots/` (description, lede). The flu page's source line now lists the Health Department's shots page (read 2026-12-17). One correction entry.
- **Still open:** #2345 stays open for the real answer: whether families pay anything for VFC shots here. That needs CDC's page in a browser or a call to the clinic.
- **Scoreboard:** unsourced claims on health pages go down by five lines. Check the next fact spot check (#1055).
