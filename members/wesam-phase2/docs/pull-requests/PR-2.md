# ci(docker): multi-stage non-root image, Compose stack and Trivy scan

## Summary
Implements the Docker part of CR-12 (SQA plan 10.4): multi-stage Dockerfile on
node:22-alpine (deps, test, prod-deps, runtime) running as `node`, with npm removed and OS
packages upgraded; Compose stack api + mongo + sonarqube + sonar-db with health checks and
persistent volumes; secrets from git-ignored `.env`; `scripts/docker-scan.sh` (Trivy gate:
fixable CRITICAL fails). Also fixes DEF #5 (SonarQube health check used wget) and makes the
local PR script commit its evidence log.

Refs #4 · Closes #5

## Review checklist (SQA plan 7.1)
- [x] Linked issues approved / triaged (#4, #5)
- [x] Commits follow Conventional Commits
- [x] Tests pass in the Dockerfile test stage
- [x] No secrets in the diff (`.env` ignored and blocked by pre-commit)
- [x] CHANGELOG `[Unreleased]` updated

## Evidence
docs/evidence/compose-stack.log, docs/evidence/image-scan-comparison.md

## Review
Approving review (Abdullah Ismail) deferred until the repository is on GitHub (CR-11).
