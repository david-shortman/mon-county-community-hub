# 2026-11-28: Mental health page back under the 50 KB urgent budget

- **Considered:** trimming more words from the DBSA WV card, or dropping the repeated `options` list.
- **Chose:** remove `options` from `dbsa-wv-support-groups.yaml`. It repeated the three `meetings` entries line for line, so no fact is lost.
- **Shipped:** `/mental-health/` is 49.8 KB (was 50.0 KB). The Site build on main failed `check-weight` after #2126. Health issue #2130.
- **Scoreboard:** Health check `actions-main` should read OK on the next run.
