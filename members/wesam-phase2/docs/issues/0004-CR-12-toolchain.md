---
number: 4
title: "[CR] CR-12 Implement the SQA plan section 10 toolchain in the personal repository"
labels: type:change-request, toolchain, ccb:approved
status: Closed
opened: 2026-12-21 by Wesam Al Naimat
---
## Requested change
Implement the toolchain designed in SQA plan v1.1 section 10: multi-stage Dockerfile
(node:22-alpine, non-root), Compose stack (api, mongo, sonarqube, sonar-db) with
persistent volumes and health checks, Trivy image scan, SonarQube project with the
"ToolMate JS" profile and "ToolMate Gate", the quality pipeline workflow and Dependabot.

## Reason / linked objective, risk or feedback
Phase 2 brief IM2-IM4; Phase 1 feedback DE4 (answered in v1.1 change log: Node 20 to 22,
CR-08 and CR-10).

## Configuration items affected
CI-04 to CI-09, CI-12.

## Impact assessment
Effort 2 days. Needs about 4 GB of memory for SonarQube. Rollback: revert per PR.

## CCB decision
Approved.

## Resolution
PR #2 (Docker), PR #3 (SonarQube), PR #4 (pipeline). Released in v1.1.0.
