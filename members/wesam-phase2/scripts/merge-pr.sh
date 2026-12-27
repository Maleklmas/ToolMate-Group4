#!/usr/bin/env bash
# Local pull request: runs the five required checks of SQA plan 10.1 against a
# branch, records the result as evidence, and merges into main only when every
# check passes. Stand-in for GitHub branch protection while the project has no
# remote (CR-11).
#
# Usage: scripts/merge-pr.sh <branch> <pr-number>
#   The branch must contain docs/pull-requests/PR-<n>.md (the filled PR template).
set -uo pipefail

branch="${1:?branch required}"
pr="${2:?pull request number required}"
root="$(git rev-parse --show-toplevel)"
cd "$root"
log="docs/evidence/pr-${pr}-checks.log"
body="docs/pull-requests/PR-${pr}.md"

fail() { echo "merge-pr: $*" >&2; exit 1; }

[ "$branch" != "main" ] || fail "cannot open a pull request from main"
git diff --quiet && git diff --cached --quiet || fail "working tree not clean"
git switch -q "$branch" || fail "unknown branch $branch"
[ -f "$body" ] || fail "missing $body (fill the pull-request template first)"

status=0
results=()
run_check() {
  local name="$1"; shift
  echo "===== $name =====" | tee -a "$log"
  if "$@" >>"$log" 2>&1; then
    results+=("$name: pass")
  else
    results+=("$name: FAIL")
    status=1
  fi
}

mkdir -p docs/evidence
{
  echo "Local pull request #${pr}: ${branch} -> main"
  echo "Head commit: $(git rev-parse --short HEAD)  Date: $(date -u +%Y-%m-%dT%H:%M:%SZ)"
  echo
} >"$log"

run_check "commit-convention" node scripts/check-commits.js "main..${branch}"
run_check "build-and-test" bash -c "npx eslint . && npx jest --ci --coverage"
if [ -f sonar-project.properties ]; then
  run_check "sonarqube-quality-gate" bash scripts/sonar-scan.sh
fi
if [ -f Dockerfile ]; then
  run_check "docker-build-and-scan" bash scripts/docker-scan.sh
fi
if ! git diff --quiet main "$branch" -- package-lock.json; then
  run_check "dependency-review" npm audit --omit=dev --audit-level=high
else
  results+=("dependency-review: pass (no dependency change)")
fi

{
  echo
  echo "===== summary ====="
  printf '%s\n' "${results[@]}"
} | tee -a "$log"

git add -f "$log" || fail "could not stage $log"
git commit -q -m "docs(evidence): record required checks for local PR #${pr}" || fail "could not commit $log"

if [ "$status" -ne 0 ]; then
  echo "merge-pr: required checks failed, PR #${pr} is BLOCKED (see $log)" >&2
  exit 1
fi

title="$(head -n 1 "$body" | sed 's/^# *//')"
git switch -q main
TOOLMATE_PR_CHECKS_PASSED=1 git merge --no-ff "$branch" \
  -m "Merge pull request #${pr} from ${branch}" \
  -m "${title}" \
  -m "$(printf '%s\n' "${results[@]}")" || fail "merge failed"
echo "merge-pr: PR #${pr} merged into main"
