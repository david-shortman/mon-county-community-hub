# 2026-12-28: "I can't pay a different bill" now shows the hospital programs

- **Considered:** leaving the picker as is (Call 211 only), or adding a hospital step to the "different bill" choice.
- **Chose:** add the two hospital bill steps (`wvu-bill`, `mon-health-bill`) ahead of Call 211 in the `bill` situation in `content/doors/this-month.yaml`, so someone with a hospital bill sees that help from either choice. No new facts: both steps already exist and were second-checked.
- **Shipped:** `content/doors/this-month.yaml`. `check-content` and `build` pass.
- **Left open from #2444:** The Rack reopening (due Jan 4), the winter bus notice (due Jan 11), 988 menu options as a record, abuse hotline numbers as records, Text/Print/Share rows on single `/stay-tonight/` listings, WV election-day holidays. Tracked in a follow-up issue.
- **Scoreboard:** none directly.
