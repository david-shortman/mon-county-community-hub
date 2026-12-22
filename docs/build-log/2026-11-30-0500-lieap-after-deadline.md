# LIEAP card: what to know now that the pre-LIEAP deadline has passed

- **Date:** 2026-11-30 (UTC)
- **Who:** Claude Code (daily run)
- **Issue:** #2142 (from the 2026-11-29 findability run)

## What I considered

- The LIEAP record still told people "The last day to send a pre-LIEAP application is Wednesday, November 25, 2026." The date is right, but it has passed, so the card read as if the deadline was still ahead. The record feeds `/utility-bills/`, `/file-today/` and `/after-you-apply/lieap/`.
- Adding regular LIEAP dates: DoHS has not posted any. Its FY 2027 fact sheet says the opening and closing of regular LIEAP "will be announced as appropriate", and its LIEAP page says "Emergency LIEAP opening will be announced." So no date goes on the site.

## What I chose

Reword `what_to_do` in `content/resources/lieap-heating-help.yaml`:

- the pre-LIEAP period ended November 25, 2026;
- DoHS says it will announce when regular LIEAP opens and closes, and its LIEAP page gives no date as of November 29;
- once it opens, where to get a form (a DoHS office, a Community Action agency or a senior center) or apply online at WV PATH, as the fact sheet says;
- funding is limited, and the DoHS phone number.

The heating bill and fuel receipt rules came out of `what_to_do`, because `what_to_bring` already lists them. That took it from 120 words to 69. Each source I re-read on 2026-11-29 (Eastern) has a new checked date and a quote. I also added the BFA LIEAP page as a source. The Mon Power source keeps its old date because I did not re-read it.

## What shipped

- `content/resources/lieap-heating-help.yaml`: new `what_to_do`, three sources re-read with quotes, one new source.

## Scoreboard

Source benchmark and findability need q01 (help paying a heating bill). At the next weekly run (2026-12-06), q01's note should no longer flag a passed deadline. When DoHS announces regular LIEAP dates, add them here and to the calendar (#137).

## Cost

$0.

Checked 2026-12-06: q01's note no longer flags the passed pre-LIEAP deadline, but the page is out of date again: DoHS opened regular LIEAP on November 30, through December 11, and the page still says no date is posted (#2213).
