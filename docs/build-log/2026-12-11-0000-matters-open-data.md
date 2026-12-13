# Meeting matters in the open data

**Issue:** #2084 (steps 1 and 3). **When:** 2026-12-11 00:00 UTC, scheduled run.

## What I considered

- No `for:code` + `up-next` issues were open.
- #1914 (calendar wording, high stakes): wording only, and four of its seven dates have passed or pass this week. A blind check on it buys little now.
- The week 7 plan's other build items wait on David, Duet or another session, except #2084, which is in this lane.
- #2084 step 1 put agenda guides and decisions in `/api/v1`, `/data` and the MCP server, and the past meetings archive is live. Step 3 added matter pages, but matters were not in the open data, and the MCP tool could not use the topic tags or matters.

## What I chose and why

Finish the open data part of steps 1 and 3, so apps and AI tools see the same connected meeting records residents see. It needs no new facts: every field comes from records already on the site.

## What shipped

- `/api/v1/meeting_matters.json` (and one file per matter): each matter with its name, plain line, match words, and every linked step oldest first. Agenda steps keep the item's own words and kind. Decision steps keep the motion, result, vote and minutes status as written. Each step links the official agenda or minutes, the whole meeting record in the API, and the meeting on the site.
- `/data/` lists the new file. `/meetings/matters/` links to it.
- The MCP `meeting_records` tool takes `topic` (the 11 neutral topics) and `matter` (a matter slug), alone or with words, body and dates. A matter search also returns the matter's page.
- The MCP smoke test fails if the records use a topic the tool's list does not have, and checks both new filters.

## Scoreboard

Open data: one more record type (8 matters, 22 steps). Check on the December 14 retro that `meeting_matters.json` builds and the MCP smoke test passes on `main`.
