# Typed phone numbers: the Red Cross disaster line gets a sourced record

- **Date:** 2026-12-24 (UTC)
- **Who:** Claude Code (daily run)
- **Follows:** #2298

## What I considered

`main` was green, with no `for:code` issue labeled `up-next`. The rolling re-check (#2303) passed the week 9 goal: 76% of high-stakes records read within 30 days. The next plan items:
- **#2280 Emergency LIEAP dates:** the BFA LIEAP page still says "Emergency LIEAP opening will be announced," and the DoHS news page has nothing newer than November 30.
- **#2298 the last 3 typed phone numbers:** at the start of this run, three numbers typed into high-stakes pages had no record. Red Cross on `/after-a-storm/`, FEMA on `/after-a-storm/`, and American Legion Post 174 on `/veterans/`.

## What I chose and why

#2298. Last time, redcross.org could not be read. This time its robots.txt allows reading. Its West Virginia page (https://www.redcross.org/local/west-virginia.html, read 2026-12-24) says: "If you have experienced a disaster we can help. Please call 1-800-RED-CROSS ( 1-800-733-2767 )". That matches the number and the use on `/after-a-storm/`.

The other two stay as they are:
- **FEMA Helpline (1-800-621-3362):** fema.gov refuses robots.txt, and disasterassistance.gov and ready.gov answered 403, so nothing more was read on those sites. The state emergency management home page does not list the number.
- **Legion Post 174 (304-291-4676):** the Legion's WV locator loads its posts by script and shows no post details.

## What shipped

- `content/orgs/american-red-cross-central-appalachia.yaml`: phone 1-800-733-2767, sourced to the West Virginia Red Cross page with a quote.

## Scoreboard

Typed phone numbers on high-stakes pages with no record: 3 to 2. Check again at the next weekly scorecard.
