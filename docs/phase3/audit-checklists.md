# ToolMate Phase 3 — Configuration and Security Audit Checklists

**Audit date:** 2026-12-27 21:51 +03:00
**Auditor:** Malek
**Status:** Initial evidence-based audit; outstanding findings remain open until verified closed.

The checklists are structured around review and audit activities aligned with the assignment's IEEE 1028 requirement. They are project checklists, not a claim of formal certification.

Status meanings:

- PASS — directly supported by recorded evidence.
- HISTORICAL — previously verified; refresh before final sign-off.
- VERIFY — configuration or evidence needs a current screenshot or run record.
- OPEN — finding or corrective action is not yet closed.

## 1. Configuration Audit

| ID | Audit question | Initial status | Evidence / action |
|---|---|---|---|
| CFG-01 | Are group-level GitHub configuration files at repository root? | PASS | DEF-02 / Issue #3, merged and closed |
| CFG-02 | Is a safe `.env.example` provided for local setup? | PASS | DEF-01 / Issue #2, merged and closed |
| CFG-03 | Is the main branch protected by pull-request review and required checks? | VERIFY | Capture current ruleset screenshot |
| CFG-04 | Does the PR workflow include build, tests, Docker scan, dependency audit and aggregate gate? | HISTORICAL | `.github/workflows/quality.yml`; attach current Actions evidence |
| CFG-05 | Does the local project pass dependency installation and lint? | PASS | Current run `22-npm-ci.txt` and `22-current-lint.txt` |
| CFG-06 | Does the current full automated test suite pass? | PASS | Current run `22-current-tests.txt` |
| CFG-07 | Was Docker Compose configuration validated? | HISTORICAL | Evidence `07-repository-docker-verification.txt` |
| CFG-08 | Was the API and database runtime verified? | HISTORICAL | Evidence `08-docker-runtime-verification.txt` |
| CFG-09 | Is the SonarQube project and quality gate configured? | HISTORICAL | Evidence `09-sonarqube-ci-assessment.txt`, `10-sonarqube-quality-gate.json` |
| CFG-10 | Is the group self-hosted runner online and available for main analysis? | VERIFY | Capture current runner status |

## 2. Security Audit

| ID | Audit question | Initial status | Evidence / action |
|---|---|---|---|
| SEC-01 | Are protected operations guarded by authentication and verification checks? | HISTORICAL | Source review and F1 verification tests |
| SEC-02 | Does the public catalog use an allow-list that excludes private owner data? | HISTORICAL | `src/features/search.js`, TC-06 |
| SEC-03 | Are invalid and unauthorized API operations covered by tests? | PASS | Current full test run; test source |
| SEC-04 | Was a Trivy image/configuration/secrets scan executed? | HISTORICAL | Previous scan recorded 78 vulnerabilities, 0 misconfigurations and 0 secrets |
| SEC-05 | Were dependency audit findings reviewed? | HISTORICAL | Previous npm audit recorded 18 moderate findings and 0 high/critical findings |
| SEC-06 | Are local secrets excluded from source control and safe placeholders used in the example file? | HISTORICAL | `.gitignore`, `.env.example`, DEF-01 |
| SEC-07 | Did CI block incompatible major dependency updates? | PASS | Express 5 and ESLint 10 update proposals were rejected after CI failures |

## 3. Findings and Corrective Action Register

| Finding | Evidence | Required action | Owner | Status |
|---|---|---|---|---|
| AUD-01 | Historical Trivy image scan: 78 vulnerabilities | Re-run Trivy on the current image, record severity breakdown, prioritize and resolve or justify findings | Malek | OPEN |
| AUD-02 | Historical npm audit: 18 moderate transitive dependency findings; no high/critical findings | Re-run npm audit and document whether each finding is fixed, accepted or remains open | Malek | OPEN |
| AUD-03 | Main branch ruleset and required-check configuration were configured by the repository owner | Attach current ruleset screenshot and verify required check/reviewer settings | Malek | OPEN |
| AUD-04 | Historical self-hosted runner configuration | Capture current runner status and confirm it is available for main-branch analysis | Malek | OPEN |

## 4. Audit Closure Rules

A finding is closed only when:

1. The corrective action has been performed or an explicit risk acceptance is recorded.
2. Supporting evidence is attached.
3. A reviewer checks the evidence.
4. The finding register is updated with the final status.

A historical scan is not a substitute for a current scan. A zero-misconfiguration or zero-secrets result does not mean that all vulnerability findings are resolved.

## 5. Reviewer Sign-off

| Reviewer | Date | Decision | Comments |
|---|---|---|---|
| Wesam | Pending | Pending | To be recorded after reviewing the audit PR |
## Final Evidence Update — 2026-12-27

| Audit item | Latest evidence | Status |
|---|---|---|
| Current tests | 55/55 passed; 96.95% statements coverage | PASS |
| Main CI | Build, Docker scan and SonarQube jobs succeeded | PASS |
| Trivy image SARIF | Zero CRITICAL/HIGH results | PASS within configured scope |
| Trivy lower severities | Not included in current SARIF | NOT VERIFIED |
| Trivy misconfiguration/secrets | Not included in current image scan step | NOT VERIFIED |
| npm audit | 18 moderate, zero high/critical | OPEN / DEFERRED |
| Current branch protection screenshot | Not attached | OPEN |
| Current runner screenshot | Not attached | OPEN |
| Current Sonar metrics screenshot | Not attached | OPEN |

The previous report of 78 Trivy vulnerabilities is historical and cannot be considered resolved by a SARIF report restricted to CRITICAL and HIGH severities.

The npm audit findings remain moderate and are deferred pending a separate compatible Jest major-version upgrade.
