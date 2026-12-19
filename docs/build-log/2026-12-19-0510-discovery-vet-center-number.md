# 2026-12-19: Discovery: the Vet Center page prints its call center number two ways

- **Considered:** the blind second check on #2357 noted that the Morgantown Vet Center page shows the 24/7 call center number as 877-927-8737 in one place and 877-927-8387 elsewhere. The build session read the page and found both, and the national call center page gives 8387.
- **Chose:** log it in `docs/discoveries/`, as CLAUDE.md asks for official sources that disagree. The site already uses 877-927-8387, so no card changes. Cost: $0.
- **Shipped:** `docs/discoveries/2026-12-19-vet-center-call-center-number.md`.
- **Scoreboard:** discoveries logged rise by one.
