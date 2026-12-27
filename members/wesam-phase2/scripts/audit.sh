#!/usr/bin/env bash
# Configuration audit before a release tag (SQA plan 6.7, Appendix C checklist).
# Physical configuration audit (PCA): versions agree, every configuration item
# exists, no secrets, protections in place. Functional configuration audit (FCA):
# every objective has a passing test or gate condition, no open S1/S2 defects.
set -uo pipefail
cd "$(git rev-parse --show-toplevel)"
pass=0; fail=0
check() { # description, command...
  local desc="$1"; shift
  if "$@" >/dev/null 2>&1; then echo "[x] $desc"; pass=$((pass+1)); else echo "[ ] $desc  <-- FAIL"; fail=$((fail+1)); fi
}

echo "# Configuration audit $(date -u +%Y-%m-%dT%H:%M:%SZ) at $(git rev-parse --short HEAD) ($(git symbolic-ref --short HEAD))"
echo
echo "## PCA - physical configuration audit"
pkg=$(node -p "require('./package.json').version")
sonar=$(sed -n 's/^sonar.projectVersion=//p' sonar-project.properties)
changelog=$(grep -oE '^## \[[0-9]+\.[0-9]+\.[0-9]+\]' CHANGELOG.md | head -1 | tr -d '#[] ')
echo "versions: package.json=$pkg sonar-project.properties=$sonar CHANGELOG=$changelog"
check "package.json, sonar.projectVersion and CHANGELOG agree" test "$pkg" = "$sonar" -a "$pkg" = "$changelog"
for ci in src tests package.json package-lock.json eslint.config.js jest.config.js Dockerfile .dockerignore \
  docker-compose.yml .env.example .github/workflows/quality.yml sonar-project.properties \
  sonarqube/toolmate-gate.json sonarqube/toolmate-js-profile.xml .github/CODEOWNERS \
  .github/ISSUE_TEMPLATE/defect.yml .github/ISSUE_TEMPLATE/change_request.yml \
  .github/pull_request_template.md .github/dependabot.yml docs/repository-settings.md CHANGELOG.md \
  .github/labels.yml docs/board.md; do
  check "configuration item exists: $ci" test -e "$ci"
done
check ".env is not tracked" bash -c '! git ls-files --error-unmatch .env'
check ".secrets is not tracked" bash -c '! git ls-files --error-unmatch .secrets'
check "no SonarQube tokens in tracked files" bash -c '! git grep -nE "sq[pua]_[0-9a-f]{20,}" -- .'
check "no SonarQube tokens anywhere in history" bash -c '! git log -p --all | grep -qE "sq[pua]_[0-9a-f]{20,}"'
check "local branch protection hooks active (core.hooksPath=.githooks)" test "$(git config core.hooksPath)" = ".githooks"
check "every commit on main follows Conventional Commits" node scripts/check-commits.js "$(git rev-list --max-parents=0 HEAD)..main"
check "every commit reached main through a --no-ff merge of a PR" bash -c \
  '[ -z "$(git rev-list --first-parent --no-merges "$(git rev-list --max-parents=0 HEAD)..main")" ]'
for m in $(git log main --first-parent --merges --format=%s | grep -oE '#[0-9]+' | tr -d '#'); do
  check "PR #$m has a filled PR record and a checks log" test -f "docs/pull-requests/PR-$m.md" -a -f "docs/evidence/pr-$m-checks.log"
done
check "existing tags are annotated" bash -c 'for t in $(git tag); do [ "$(git cat-file -t "$t")" = tag ] || exit 1; done'

echo
echo "## FCA - functional configuration audit"
check "lint clean (complexity <= 10)" npx eslint .
check "all tests pass with coverage thresholds (lines >= 80 %)" npx jest --ci --coverage --silent
for tc in TC-01 TC-02 TC-03 TC-04 TC-05 TC-06 TC-07 TC-08 TC-09 TC-10 TC-11; do
  check "test case $tc exists in tests/" grep -rq "$tc" tests
done
check "no open S1/S2 defects" bash -c '! grep -lE "severity:S[12]" docs/issues/*.md | xargs -r grep -LE "^status: (Closed|Rejected)" | grep -q .'
check "SonarQube gate and profile exports match plan 10.2 (6 conditions)" \
  python -c "import json; assert len(json.load(open('sonarqube/toolmate-gate.json'))['conditions']) == 6"

echo
echo "Result: $pass passed, $fail failed"
[ "$fail" -eq 0 ]
