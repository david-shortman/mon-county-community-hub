# 2026-12-10: Health coverage by income, the ladder (waits for David, under the #403 hold)

- **Considered:** David asked for a simple answer to "which health coverage should I be on at income X", with a few common situations to tap. The site had the pieces on separate pages (no insurance, dentist, Medicaid 2027) but no side-by-side view of the income limits. #403 (an eligibility checker) is on `hold: legal`; David asked for research on what is reasonable to publish and how to word the disclaimer.
- **Chose:** a page that compares an income with each program's published limit and never says who qualifies. It has a ladder table for 1 to 4 people, four common situations worked out at build time (no script needed), and a try-it tool that runs on the phone and saves nothing. The words follow the screeners WV DoHS, HealthCare.gov and KFF publish: "may qualify", "not an application", only the agency decides, and an apply link on every result.
- **Shipped:** `site/src/pages/coverage-by-income.astro`, `site/src/components/CoverageLadder.astro`, `site/src/lib/coverage-ladder.mjs`, seven fact records in `content/facts/coverage/` (all read 2026-12-09), two discoveries.
- **Left off:** HRSA's sliding fee rule for health centers (hrsa.gov blocked our reader), whether WVU's student dental clinic takes adult Medicaid, and whether emergency dental counts toward the $2,000 limit. Each is in a needs-verification issue.
- **Scoreboard:** new page; findability question to add once it merges.
- **Cost:** $0.
