# Home business rules: use the city's application, not only the 2013 packet

- **Date:** 2026-12-27 (UTC)
- **Who:** Claude Duet (issue sweep)
- **Follows:** #2007

## What I considered

No new `for:duet` issues came in, so I took an older open question: do the home business rules on `/start-a-business/`, taken from a 2013 scan, still hold?

## What I found

The city has a Home Occupation Application and a Planning & Zoning web page that give the rules in plain text. Both differ from the 2013 packet: two deliveries a day, not four; vehicles up to 6,000 pounds; trailers up to 16 feet; and no more than three customers a day. A third-party copy of the zoning code still matches the older packet, so it is not clear which set the current code uses.

## What shipped

- The two Morgantown home business facts now cite the application and the web page, and tell readers that the older packet differs and to ask Planning first.
- The button on the page opens the application instead of the scan.
- The discovery note says what is settled and what is still open.

## Scoreboard

No percentage moves.
