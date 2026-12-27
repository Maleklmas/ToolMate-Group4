#!/usr/bin/env bash
# docker-build-and-scan (SQA plan 10.1): build the test stage, build the runtime
# image, write a Trivy report and fail on any fixable CRITICAL vulnerability.
set -euo pipefail
cd "$(git rev-parse --show-toplevel)"
TRIVY_IMAGE="aquasec/trivy:0.77.0"
IMAGE="toolmate-api:local"
export MSYS_NO_PATHCONV=1

docker build --target test -t toolmate-api:test .
docker build --target runtime -t "$IMAGE" .

trivy() {
  docker run --rm -v /var/run/docker.sock:/var/run/docker.sock \
    -v toolmate-trivy-cache:/root/.cache "$TRIVY_IMAGE" image --quiet "$@" "$IMAGE"
}
echo "--- Trivy report (HIGH, CRITICAL) ---"
trivy --severity HIGH,CRITICAL --format table --table-mode detailed
echo "--- Trivy gate: CRITICAL with a fix available ---"
trivy --severity CRITICAL --ignore-unfixed --exit-code 1 --format table --table-mode detailed
echo "Trivy gate passed: 0 fixable critical vulnerabilities"
