#!/usr/bin/env bash
# Squash-merge a PR only when it is safe to merge without David.
# Usage: scripts/safe-merge.sh <pr-number>
# Exit codes: 0 merged and main checked (pr-wait.sh main's result), 4 refused
#             (labeled for:david, labeled high-stakes with no passing second
#             check, High stakes check not finished or not green,
#             Claude review not finished or not green on a site/ or content/
#             PR, PR closed), 5 GitHub refused the merge.
# Why: the High stakes check adds the for:david label a minute or two after a
# PR opens or gets a new commit. On 2026-10-31 three for:david PRs (#712, #787,
# #906) were merged with a raw `gh api ... /merge` before or without looking at
# the label. This script waits for that check on the PR's current head commit
# and re-reads the labels right before merging. See
# docs/operations/merge-conflicts.md.
# A PR that changes site/ or content/ also waits for the "Claude review" check
# on the same commit and is refused when it is red or missing (review gate in
# docs/process/pipeline.md, section 5; #1763).
# A PR labeled high-stakes (#2100, #2134) also needs an independent second
# check: a comment that starts with "## Second check", posted by a different
# session, and a passing `second-check.mjs verdict` (docs/playbook/second-check.md).
# It must also sit inside an initiative David approved (docs/COORDINATION.md):
# its milestone's plan in docs/initiatives/ on main says "Status: approved".
set -uo pipefail
PR="${1:?usage: scripts/safe-merge.sh <pr-number>}"
REPO="${PR_WAIT_REPO:-repos/david-shortman/mon-county-community-hub}"
refuse() { echo "REFUSED: PR #$PR: $1"; exit 4; }

pr=$(gh api "$REPO/pulls/$PR" --jq '"\(.state)|\(.merged)|\(.head.sha)"' 2>/dev/null) || refuse "not found"
IFS='|' read -r state merged sha <<<"$pr"
[ "$merged" = "true" ] && refuse "already merged"
[ "$state" = "open" ] || refuse "not open (state: $state)"

labels() { gh api "$REPO/issues/$PR/labels" --jq '[.[].name] | join(",")'; }
case ",$(labels)," in *,for:david,*) refuse "labeled for:david. It waits for David (docs/COORDINATION.md, \"When a PR waits for David\"). Do not merge it." ;; esac

# The newest High stakes run for this exact head commit. Asking the workflow's
# own list means other workflows' runs on the same commit can never crowd it out.
hs=$(gh api "$REPO/actions/workflows/high-stakes.yml/runs?head_sha=$sha&per_page=10" --jq '[.workflow_runs[] | select(.name=="High stakes")][0] | "\(.status)|\(.conclusion)"' 2>/dev/null)
case "$hs" in
  completed\|success) ;;
  ""|null\|null) refuse "the High stakes check has not started for head commit ${sha:0:7}. Wait with scripts/pr-wait.sh $PR, then try again." ;;
  completed*) refuse "the High stakes check for ${sha:0:7} ended '${hs#*|}', so the for:david label may be missing. Re-run it, then try again." ;;
  *) refuse "the High stakes check for ${sha:0:7} is still running (${hs%%|*}). Wait with scripts/pr-wait.sh $PR, then try again." ;;
esac

# The review gate: only PRs that change what residents see. If the file list
# cannot be read, refuse rather than guess the PR needs no review.
files=$(gh api --paginate "$REPO/pulls/$PR/files?per_page=100" --jq '.[].filename' 2>/dev/null) || refuse "could not list the changed files, so cannot tell if it needs the Claude review. Try again."
if grep -qE '^(site|content)/' <<<"$files"; then
  rv=$(gh api "$REPO/actions/workflows/claude-review.yml/runs?head_sha=$sha&per_page=10" --jq '[.workflow_runs[] | select(.name=="Claude review")][0] | "\(.status)|\(.conclusion)"' 2>/dev/null)
  case "$rv" in
    completed\|success) ;;
    ""|null\|null) refuse "it changes site/ or content/, and the Claude review has not started for head commit ${sha:0:7}. Wait with scripts/pr-wait.sh $PR, then try again." ;;
    completed\|failure) refuse "the Claude review for ${sha:0:7} found blockers. Fix them and push, or label the PR for:david if a blocker is wrong (docs/process/pipeline.md, section 5)." ;;
    completed*) refuse "the Claude review for ${sha:0:7} ended '${rv#*|}'. Re-run it once; if it fails again, label the PR for:david." ;;
    *) refuse "the Claude review for ${sha:0:7} is still running (${rv%%|*}). Wait with scripts/pr-wait.sh $PR, then try again." ;;
  esac
fi

# High-stakes PRs merge only after the second check. Run with the site's
# packages installed (npm ci in site/), since the verdict reads the records.
second_check() {
  # Only a check posted after the head commit counts, so an old check does not
  # cover changes pushed after it.
  since=$(gh api "$REPO/commits/$sha" --jq '.commit.committer.date' 2>/dev/null) || refuse "could not read the date of head commit ${sha:0:7}. Try again."
  n=$(gh api --paginate "$REPO/issues/$PR/comments?per_page=100" --jq "[.[] | select((.body | startswith(\"## Second check\")) and .created_at > \"$since\")] | length" 2>/dev/null | awk '{s+=$1} END {print s+0}')
  [ "${n:-0}" -gt 0 ] || refuse "labeled high-stakes, and no \"## Second check\" comment is posted after head commit ${sha:0:7}. A different session posts it (docs/playbook/second-check.md)."
  v=$(cd "$(dirname "$0")/../site" && node scripts/second-check.mjs verdict --pr "$PR" 2>&1) || refuse "labeled high-stakes, and the second check does not pass: $(tr '\n' ' ' <<<"$v")"
  checked_second=1
}
# High-stakes PRs merge only inside an initiative David approved. The PR's
# milestone names the initiative; its plan on main must say "Status: approved"
# (docs/initiatives/README.md). #1829 and #2144 merged before any plan was
# approved because nothing checked this.
initiative_check() {
  ms=$(gh api "$REPO/issues/$PR" --jq '.milestone.title // ""' 2>/dev/null) || refuse "could not read the PR's milestone. Try again."
  [ -n "$ms" ] || refuse "labeled high-stakes, and it is in no initiative milestone. File it under one (docs/initiatives/README.md)."
  slug=$(tr 'A-Z ' 'a-z-' <<<"$ms")
  status=$(gh api "$REPO/contents/docs/initiatives/$slug.md?ref=main" --jq '.content' 2>/dev/null | base64 -d 2>/dev/null | grep -m1 '^Status:')
  case "$status" in
    "Status: approved"*) ;;
    *) refuse "labeled high-stakes, and its initiative \"$ms\" has no approved plan (docs/initiatives/$slug.md says: ${status:-no plan file}). It merges once David approves that plan." ;;
  esac
}
checked_second=0
# A takedown (it only deletes or hides records, or drops whole sentences,
# fields or list items) needs no second check: COORDINATION.md says taking
# down a wrong item merges at any stakes level (David, 2026-12-28, #2520).
takedown=0
takedown_check() {
  t=$(cd "$(dirname "$0")/../site" && node scripts/second-check.mjs takedown --pr "$PR" 2>&1) && { takedown=1; echo "$t"; }
}
case ",$(labels)," in *,high-stakes,*) initiative_check; takedown_check; [ "$takedown" = 1 ] || second_check ;; esac

# The head must not have moved while we checked, and the label is read once more
# right before the merge, since the label step runs at the end of that check.
now=$(gh api "$REPO/pulls/$PR" --jq .head.sha)
[ "$now" = "$sha" ] || refuse "a new commit (${now:0:7}) landed while checking. Wait for its checks, then try again."
case ",$(labels)," in *,for:david,*) refuse "labeled for:david. It waits for David. Do not merge it." ;; esac
# A takedown that already passed needs no second check here either (#2520:
# this line ran the check again and refused a takedown that had passed).
case ",$(labels)," in *,high-stakes,*) [ "$checked_second" = 1 ] || [ "$takedown" = 1 ] || { initiative_check; takedown_check; [ "$takedown" = 1 ] || second_check; } ;; esac

# sha= makes GitHub refuse the merge if the head changed in the last second.
if ! out=$(gh api -X PUT "$REPO/pulls/$PR/merge" -f merge_method=squash -f sha="$sha" --jq .sha 2>&1); then
  echo "GitHub refused the merge of #$PR: $out"; exit 5
fi
echo "Merged #$PR (head ${sha:0:7}) as ${out:0:7}. Checking main..."
# Pass the merge commit, so pr-wait.sh follows that build, not whatever main
# showed a second ago.
exec "$(dirname "$0")/pr-wait.sh" main 25 "$out"
