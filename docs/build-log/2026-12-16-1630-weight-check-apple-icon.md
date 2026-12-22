# 2026-12-16: Build failed on the page weight check, not the food bank feed (#2329)

- **Considered:** PR #2328 (one watch list file) failed its build twice at "Run npm run build". The log shows the build itself finished. The last step to fail was `check-weight`: "1 page(s) over budget", with `mental-health/` at 50.0 KB against the 50 KB urgent budget. The food bank feed was not the cause. A build of plain `main` fails the same way, so the next build on `main` would have failed too, whatever it changed.
- **Cause:** the check counted `apple-touch-icon.png` (5.2 KB) as part of a first visit. Browsers fetch that icon only when someone adds the page to a home screen. The mental health page had crept up to the line as content was added, and #2327 landed just under it.
- **Chose:** make the check match its own rule ("everything the page loads on a first visit") and stop counting the home screen icon. The budgets stay at 50 KB and 150 KB. Cost: $0.
- **Shipped:** `site/scripts/check-weight.mjs` counts only `stylesheet`, `preload`, `modulepreload` and the plain `icon` links. `mental-health/` now weighs 45.0 KB; all 1113 pages are within budget.
- **Heads up:** other urgent pages sit close to the line (the magistrate court page was 49.9 KB before this change, 44.9 KB after). The next trim should come from the 69 KB of shared inline styles, not from page content.
- **Not known:** why the build on #2327 passed with the same icon counted. It likely landed a few hundred bytes under the budget.
