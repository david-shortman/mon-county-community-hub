# Legal Aid: online applications closed for the holidays

Week 9's first build item (#2372). Legal Aid of West Virginia's Apply for Help page says, read December 21: "Our online applications are closed from December 18, 2026, to January 4, 2027." Our two Legal Aid cards still said you can apply online.

## What I considered

The same thing happened November 10 to 19 (#1824), and the fix then was a short note on both cards plus a correction, taken back out once the dates passed (#1861). I followed that pattern. The page does not name a reopening day, so the cards repeat its dates and do not guess one. The phone intake hours on the page are unchanged, and the cards already list them.

## What shipped

- The eviction help card and the civil legal help card now say online applications are closed December 18, 2026 to January 4, 2027, and to apply by phone at 866-255-4370 until then. The eviction card keeps "after that, you can also apply online."
- Both cards quote the page's notice, with a December 21 checked date. A correction entry is added.
- The blind second check found that the "court date in the next 10 days, call instead of applying online" sentence is on no Legal Aid page today (it likely sat in the online screening questions, which are hidden while the form is closed). Both cards dropped it; they already say to apply by phone.
- A follow-up issue asks for the note to come out once January 4 has passed.

## Scoreboard

Findability source benchmark question q25 (eviction help): our page should match Legal Aid's own page again on the December 27 run.
