# Following one matter across meetings

- **Date:** 2026-12-08
- **Decided by:** the 14-day rule in `docs/COORDINATION.md`, as step 3 of the meeting records proposal that applied on December 7 (#2084). Same basis as [2026-12-07-1800](2026-12-07-1800-agenda-item-topics.md). David can reverse it on #2084 at any time.
- **Decision:** a "matter" is one case, project, contract or ordinance that comes back across meetings: a variance that is tabled and heard again, an ordinance with two readings, a bid that is opened and then awarded. Each matter is a file in `content/matters/<slug>.yaml` with a `name`, one neutral `line`, and `match`: the words the records themselves use for it. An agenda item or a minutes action links to it with `matters: [slug]`. Each matter has a page, `/meetings/matters/<slug>/`, that lists every linked step oldest first, and each linked item says "Follow it across meetings".
- **Rules:**
  1. **Same words only.** A record links to a matter only when one of the matter's `match` words appears, word for word, in that record's number, title, sub-items, line or motion. `npm run check-content` checks this. Two items that seem related but use different names stay apart (for example, the Van Voorhis Road lift station in Star City's minutes and MUB's Van Voorhis sewer extension).
  2. **At least two records.** A matter needs two or more linked records, or it is not followed across anything. The check fails one with fewer.
  3. **Describe the path, never the outcome.** The page lists what was scheduled and what the minutes record, in date order. It never says what will happen next, whether a step was good, or why something was tabled or delayed.
  4. **The name and line come from the records.** The name uses the records' own names and numbers. The line says what kind of thing it is and which body handles it, with no judging words (the same word check as agenda guides).
  5. **No ranking.** The list of matters is sorted by the date of the latest step, not by importance.
- **Why:** David asked how items move across meetings (#2084). Today a resident has to open several agendas and minutes to see that a tabled case came back, or that a bid led to an award. Linking only on the records' own words keeps the links checkable and avoids guessing.
- **Not decided here:** any count or ranking beyond date order (step 5 of #2084, a question for David).
