# 2026-12-31: safe-merge honors a passed takedown on its last label check

- **Considered:** David approved merging #2522 (takedowns skip the second check) and then #2520 (a takedown) on 2026-12-31. #2522 merged. safe-merge then printed "Takedown: yes" for #2520 and still refused it. Right before merging, safe-merge reads the labels again in case the High stakes check added `high-stakes` late, and that last line ran the second check whenever none had passed. It never looked at the takedown result. My bug, from #2522.
- **Chose:** a one-line fix in `scripts/safe-merge.sh`. The last label check now skips the second check when the takedown check passed. If `high-stakes` shows up only at that point, it runs the takedown check first and the second check only when that fails.
- **Shipped:** the fix. #2520 merges with it next.
- **Scoreboard:** takedowns merge without a second check, as David decided on 2026-12-28. Check when #2520 merges.
- **Cost:** $0.
