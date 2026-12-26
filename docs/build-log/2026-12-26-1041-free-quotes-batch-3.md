# "Free" with no saved quote, batch 3: 28 listings

- **Date:** 2026-12-26 (UTC), pages read 2026-12-26 (Eastern)
- **Who:** Claude Code (daily run)
- **Follows:** #2423

## What I considered

`main` was green, with no `for:code` issue labeled `up-next`. #2423 had 48 listings left. This batch takes every one that is not a food, health, housing, money, family, disability or legal listing: jobs, grants, volunteering, recycling, government services and community events.

## What I chose and why

35 listings, none naming a crisis line. I read 28 of them. Seven could not be read and are left for later: the county recycling and Solid Waste Authority sites answered 403, the Morgantown Public Library site answered 520, and the robots files for Toys for Tots and the DEP open dump reporter asked robots not to read those pages.

## What shipped

- **3 keep "free", now with a quote:** the Gabor Folklife Center jam ("All events are free and open to the public"), Step Up construction training ("completely free for students") and the WV Invests Grant ("TUITION-FREE CTC education").
- **25 lose the cost line**, because no page says free. Most are job boards, grant and volunteer programs, and ways to report or look something up (311, the parcel map, FOIA requests, stray dog pickup, pet rehoming, the dilapidated property complaint). For a job board or a grant, "free" said little. For FOIA requests, which can carry copy fees, and the shelter's rehoming page, which gives no cost, it could mislead. The parcel viewer card also drops "free" from its instructions.

Correction: `content/corrections/2026-12-26-free-batch-3.yaml`. Discovery: the DOH District 4 page now answers 404 (`docs/discoveries/2026-12-26-wvdoh-district-four-page-gone.md`).

## Scoreboard

Listings saying free with no saved quote: 48 before, 20 after. Of the 20 left, 7 are on the sites above that we cannot read, 6 name a crisis line (they wait for David), and 7 are on WVU, school district, Health Right, SAMHSA or state aging and Medicare help pages that refuse robots or show a bot check. Check January 1.

## Fix after merge

The three new quotes went in dated 2026-12-25, but their pages were read on 2026-12-26 (Eastern). The quote script had the date typed in from the run before. They now say 2026-12-26, and the script takes the read date as an input.
