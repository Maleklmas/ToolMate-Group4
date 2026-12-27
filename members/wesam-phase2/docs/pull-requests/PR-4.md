# ci(pipeline): quality workflow and Dependabot

## Summary
Implements the pipeline part of CR-12 (SQA plan 10.1, 10.7): `.github/workflows/quality.yml`
with the five required checks (build-and-test, sonarqube-quality-gate on the self-hosted
runner, docker-build-and-scan, dependency-review, commit-convention) and
`.github/dependabot.yml` (npm, Docker, GitHub Actions, weekly). The workflow passes
actionlint and was run locally with act: push event (3 jobs green, gate PASSED) and
pull_request event (commit-convention green).

Refs #4

## Review checklist (SQA plan 7.1)
- [x] Linked issue approved (#4)
- [x] Commits follow Conventional Commits
- [x] Secrets only through `secrets.*` (masked in logs)
- [x] CHANGELOG `[Unreleased]` updated

## Problem met
act's artifact server does not accept upload-artifact@v7, and v4 is not an option because
its Node 20 runtime was removed from GitHub runners in September 2026 (actionlint error).
Artifact steps run only on GitHub; under act the SonarQube job regenerates coverage.

## Review
Approving review (Abdullah Ismail) deferred until the repository is on GitHub (CR-11).
