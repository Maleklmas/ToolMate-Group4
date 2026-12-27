# ToolMate Phase 3 — Evidence Index

| Evidence ID | Evidence file / source | Purpose |
|---|---|---|
| E-CR01 | `sqa-plan-v2.md` | SQA Plan v2 and document control |
| E-CR02 | `audit-checklists.md` | Configuration/security audit and findings |
| E-CR03 | `quality-metrics-report.md` | Current and historical quality metrics |
| E-CR04 | `pdca-improvement.md` | PDCA cycle and measured change |
| E-TEST01 | `22-npm-ci.txt` | Dependency installation |
| E-TEST02 | `22-current-lint.txt` | Current lint result |
| E-TEST03 | `22-current-tests.txt` | Full test run and coverage |
| E-TEST04 | `22-regression-tests.txt` | Targeted validation regression tests |
| E-TEST05 | `20-before-fix.txt` | Pre-fix regression failures |
| E-SONAR01 | `10-sonarqube-metrics.json` | Historical SonarQube metrics |
| E-SONAR02 | `10-sonarqube-quality-gate.json` | Historical quality gate conditions |
| E-DOCKER01 | `07-repository-docker-verification.txt` | Historical Docker configuration validation |
| E-DOCKER02 | `08-docker-runtime-verification.txt` | Historical Docker runtime verification |

Screenshots still required for final submission:

- Main branch protection ruleset.
- GitHub Actions successful PR and main runs.
- SonarQube current main-branch dashboard and quality gate.
- Current runner status.
- Audit findings after current Trivy and npm audit scans.
- GitHub issue and PR review/merge history.

The evidence folder is maintained locally at:

`C:\Users\malek\Desktop\ToolMate-Phase3-Evidence`
| E-AUDIT01 | `final-audit-results.md` | Consolidated final audit results and limitations |
| E-AUDIT02 | `26-trivy-summary.txt` | Current Trivy SARIF summary |
| E-AUDIT03 | `25-defect-timestamps.csv` | Actual issue lifecycle timestamps and MTTR |
| E-AUDIT04 | `26-npm-vulnerability-details.csv` | Current npm audit package findings |
| E-AUDIT05 | GitHub Actions run `52156600559` | Latest inspected main pipeline run |

| E-WESAM01 | `members/wesam-phase2/docs/Wesam-Phase2-Individual-Implementation-Note.docx` | Wesam's Phase 2 individual implementation note |
| E-WESAM02 | `members/wesam-phase2/docs/evidence/` | Original Phase 2 CI, audit, SonarQube and Docker evidence |
| E-WESAM03 | `members/wesam-phase2/` | Imported source code and test suite |
| E-WESAM04 | `wesam-integration.md` | Group integration and shared CI design |
