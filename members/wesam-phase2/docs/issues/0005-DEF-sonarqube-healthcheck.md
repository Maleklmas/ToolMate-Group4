---
number: 5
title: "[DEF] SonarQube container never becomes healthy"
labels: type:defect, toolchain, severity:S3, priority:P2
status: Closed
opened: 2026-12-21 by Wesam Al Naimat
---
## Feature
Toolchain (docker-compose.yml, CI-06)

## Severity / priority
S3 Minor (SonarQube works, but `docker compose ps` reports it as unhealthy, so QO-08
"all health checks pass" fails) / P2.

## Source
Smoke test of the Compose stack during PR #2.

## Steps to reproduce
1. `docker compose up -d`
2. Wait 5 minutes; `docker compose ps`

## Expected vs actual
Expected: sonarqube `(healthy)`. Actual: `(health: starting)` for ever; health log shows
`/bin/sh: 1: wget: not found`. The `sonarqube:community` image ships `curl`, not `wget`.

## Environment / version
sonarqube:community 26.12.0.136340, Docker Desktop, v1.0.0 + PR #2.

## Regression test that will prove the fix
`docker compose ps` shows all four services healthy (docs/evidence/compose-stack.log).

## Root cause
Health check copied from a busybox-based image; the command was not checked against the
image's contents.

## Resolution
Health check changed to `curl -fs .../api/system/status`. Verified: sonarqube healthy.
