# ci(sonarqube): project, ToolMate JS profile, ToolMate Gate and scanner

## Summary
Implements the SonarQube part of CR-12 (SQA plan 10.2, 10.3): `scripts/sonar-setup.sh`
configures the local SonarQube Community Build idempotently (admin password, project,
"ToolMate JS" profile copied from the built-in default, rule changes S1541=10, S138=60,
S1067=3, S1135 off; "ToolMate Gate" with the six new-code conditions; new-code definition
"previous version"; analysis token kept in `.env`). `scripts/sonar-scan.sh` runs the
SonarScanner (Docker) with `qualitygate.wait=true`. Exports of the profile, gate and new-code
definition are committed in `sonarqube/`. Adds `.gitattributes` (LF line endings).

Refs #4

## Review checklist (SQA plan 7.1)
- [x] Linked issue approved (#4)
- [x] Commits follow Conventional Commits
- [x] No token in the diff (only in `.env`)
- [x] First analysis: gate PASSED (docs/evidence/sonar-first-analysis-gate.json)
- [x] CHANGELOG `[Unreleased]` updated

## Deviation
SonarQube 26.12 names its built-in JavaScript default "Sonar way core"; the plan says
"copy of Sonar way". The copy is taken from the built-in default. The instance runs in
MQR mode, so the gate uses the software-quality ratings (same A thresholds).

## Review
Approving review (Abdullah Ismail) deferred until the repository is on GitHub (CR-11).
