#!/usr/bin/env bash
# sonarqube-quality-gate (SQA plan 10.1): runs tests for the LCOV report, then
# SonarScanner with qualitygate.wait so the step fails when "ToolMate Gate" fails.
# Runs on the SonarQube host (self-hosted runner in CI, the developer machine locally).
set -euo pipefail
cd "$(git rev-parse --show-toplevel)"
if [ -f .env ]; then
  # shellcheck disable=SC1091
  source .env
fi
: "${SONAR_TOKEN:?SONAR_TOKEN missing (GitHub secret in CI, .env locally)}"
export MSYS_NO_PATHCONV=1

if [ ! -f coverage/lcov.info ] || [ "${SKIP_TESTS:-0}" != "1" ]; then
  npx jest --ci --coverage --silent
fi

# Host-side Windows paths in lcov.info are rewritten to the scanner's /usr/src mount.
sed -i -E 's#^SF:.*[\\/](src[\\/].*)$#SF:\1#; s#\\#/#g' coverage/lcov.info

network="${SONAR_DOCKER_NETWORK:-toolmate_sonar}"
host_url="${SONAR_SCANNER_HOST_URL:-http://sonarqube:9000}"
docker run --rm --network "$network" \
  -e SONAR_HOST_URL="$host_url" -e SONAR_TOKEN="$SONAR_TOKEN" \
  -v "$(pwd):/usr/src" sonarsource/sonar-scanner-cli:latest \
  -Dsonar.qualitygate.wait=true -Dsonar.qualitygate.timeout=300 \
  ${SONAR_EXTRA_ARGS:-}
