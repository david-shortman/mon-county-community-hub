# Typed phone numbers on the veterans page: two VFW posts now in sourced records

**Issue:** #2298. **When:** 2026-12-14 10:50 UTC, scheduled run.

## What I considered

- No `for:code` + `up-next` issues were open, `main` was green, and no new weekly plan had posted yet.
- #2298 had 5 typed numbers left: Red Cross and FEMA on `/after-a-storm/`, and three post numbers on `/veterans/`. Red Cross and FEMA's own sites still refuse automated reads, so they stay as they are.

## What shipped

The VFW post finder (vfw.org, robots allowed) answered a search for ZIP 26505 in a headless browser on 2026-12-14. Two new org records, each with a quote from that result:
- `vfw-post-548`: Gen. Daniel Morgan Post, 304-292-3927, meets at 494 Spruce Street, 8 p.m. on the 1st and 3rd Thursday.
- `vfw-post-9916`: John L. Frazier Post, 304-296-5981, 340 Holland Avenue, 7 p.m. on the 1st Thursday.

Both match what `/veterans/` shows; no page changed. The finder also lists post officers by name; those are left out.

**Left:** American Legion Mountaineer Post 174 (304-291-4676). The Legion's state locator did not connect from here on 2026-12-14, and no other Legion page found states the post's phone. Red Cross and FEMA, as above.

## Scoreboard

"Phone numbers typed on high-stakes pages that no record has": 5 should drop to 3 on the next scorecard (2026-W51, December 20).
