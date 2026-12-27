# ToolMate Phase 3 — Software Quality Metrics Report

**Measurement date:** 2026-12-27 21:51 +03:00
**Current branch under measurement:** `main`
**Evidence:** `22-current-tests.txt`, `10-sonarqube-metrics.json`, historical scan records.

## 1. Current Jest Results

| Metric | Current measured result |
|---|---|
| Test suites | Test Suites: 7 passed, 7 total |
| Tests | Tests:       55 passed, 55 total |
| Statements | Statements   : 96.95% ( 350/361 ) |
| Branches | Branches     : 95% ( 190/200 ) |
| Functions | Functions    : 98.57% ( 69/70 ) |
| Lines | Lines        : 97.67% ( 294/301 ) |
| ESLint | PASS |

The current values above are from a fresh local run on the updated `main` branch. Retain the raw output in the evidence folder.

## 2. Test Trend

| Snapshot | Suites | Tests | Statements | Branches | Functions | Lines |
|---|---:|---:|---:|---:|---:|---:|
| Initial imported baseline | 7 | 46 | 97.12% | 94.47% | 98.50% | 97.60% |
| After DEF-03 / DEF-04 regression additions | 7 | 51 | 96.90% | 94.73% | 98.55% | 97.63% |
| Current main measurement | 7 passed, 7 total | 55 passed, 55 total | 96.95% ( 350/361 ) | 95% ( 190/200 ) | 98.57% ( 69/70 ) | 97.67% ( 294/301 ) |

Adding regression tests increased the number of tests. A change in coverage percentage must be interpreted alongside the changed test denominator; a small percentage decrease is not automatically a quality regression.

## 3. Historical SonarQube Snapshot

The previously captured SonarQube assessment recorded:

| Metric | Historical result |
|---|---:|
| Coverage | 96.4% |
| Branch coverage | 94.5% |
| Duplications | 0% |
| Bugs | 0 |
| Vulnerabilities | 0 |
| Code smells | 0 |
| Security hotspots | 0 |
| SQALE technical debt | 0 |
| Lines of code (ncloc) | 522 |

This is a historical snapshot from the existing evidence files, not a fresh scan performed by this documentation change. Refresh it from the current main-branch analysis before final submission.

The previously captured quality gate used these new-code conditions: coverage at least 80%, duplication no greater than 3%, and zero new violations. The recorded gate passed.

## 4. Historical Security and Dependency Scan Results

| Scan | Historical result | Interpretation |
|---|---|---|
| Trivy container scan | 78 vulnerabilities | Requires current rescan and severity triage |
| Trivy misconfiguration scan | 0 findings | Historical result only |
| Trivy secrets scan | 0 findings | Historical result only |
| npm audit | 18 moderate, 0 high/critical | Previously associated with transitive testing dependencies; rerun before sign-off |

Do not interpret the Trivy or npm audit results as a current security clearance.

## 5. Defect Summary

The six tracked defects were:

| Issue | Classification | Resolution |
|---|---|---|
| #2 | Configuration / setup | Closed |
| #3 | Repository configuration | Closed |
| #10 | Application validation | Closed |
| #11 | Application validation | Closed |
| #13 | Application validation | Closed |
| #14 | Application validation | Closed |

Four of the six were application-level defects. Two were repository/setup configuration defects.

## 6. Provisional Defect Density

For a consistent application-code measure, use the four application-level defects rather than mixing them with repository configuration defects.

Historical denominator: 522 ncloc = 0.522 KLOC.

Provisional calculation:

`4 application defects / 0.522 KLOC = 7.66 application defects per KLOC`

This figure is provisional because the denominator comes from a historical SonarQube snapshot. Recalculate using the current main-branch ncloc before final sign-off.

## 7. Mean Time to Repair (MTTR)

MTTR is calculated as:

`Average of (issue closed timestamp - issue created timestamp)`

The exact created and closed timestamps for all six GitHub issues have not yet been collected into this report. Therefore MTTR is **not calculated** here. Do not substitute estimated durations.

Before final submission, collect the timeline timestamps from Issues #2, #3, #10, #11, #13 and #14, calculate each duration, and report the average. If a timestamp is unavailable, state the limitation.

## 8. Phase 1 Objective Comparison

Source document:

`members/malek-phase2/docs/603490-ToolMate-Group4-Phase1.docx`

Relevant extracted passages:

- 603490 Software Quality Management & Process Improvement
- Software Quality Assurance Plan v1.1 (Phase 1: Analyse and Design)
- Abdullah Ismail (202311184) — SQA, Audit & SCM Lead
- Malik Sari (202311156) — Test & Defect Lead
- Wesam Al Naimat (202010924) — Toolchain & CI Lead
- Set-up A — SonarQube Community Build + PostgreSQL in Docker (justified in 2.5)
- Abdullah: full revision against the Phase 1 feedback. Malik and Wesam: review of sections 3–4, 7, 9 and 8, 10, 12 respectively [confirm after review].
- Full ISO/IEC 25010:2023 analysis; GQM table mapped to tool metrics; added QO-06, QO-07, QO-08
- Separate likelihood and impact; OWASP Top 10 and CWE Top 25 references; process risks; each mitigation linked to a design element
- Feature ownership reassigned by difficulty; reviewer rotation
- Reviews and audits with timing, owner, entry and exit criteria; test levels, techniques, coverage, Docker test environment; TC-08 to TC-11
- Severity and priority scales, lifecycle, response targets, verifier, SonarQube-to-issue flow
- Pipeline, gate, profile, Docker architecture and board designs; Node 20 → 22
- Feedback plan with frequency and form; AI-use log with checks and decisions
- The returned feedback for Group 4 states that the submitted file was a concept brief. The file we submitted was SQA plan v1.0 (ToolMate); we have asked Dr. Meridji to check that the correct file was graded. Version 1.1 answers every rubric element in the feedback, as shown below.
- Environment table with versions and Docker images; 16 configuration items; Set-up A chosen and justified against Set-up B
- AN2 — ISO/IEC 25010:2023 requirements, measurable objectives, GQM, tool metrics
- Characteristic-by-characteristic analysis (incl. safety, interaction capability, flexibility); 8 objectives, each with a GQM chain, a target and the tool that measures it
- AN3 — rated risk register, OWASP/CWE, mitigations that feed the design
- 14 product and process risks, likelihood and impact rated separately, OWASP Top 10:2021 and CWE references, each mitigation pointing to a design section
- DE2 — reviews, audits, test strategy with entry/exit criteria
- IEEE 1028 review/audit table; ISO/IEC/IEEE 29119 test levels, techniques, coverage targets, Docker test environment, entry/exit criteria
- DE3 — defect management design
- Template, severity S1–S4, priority P1–P3, lifecycle diagram, response targets, verifier rule, SonarQube-to-GitHub-issue flow
- Pipeline diagram and failure rules, gate table, profile changes, Docker architecture, board design; matrix ends in the enforcing tool setting
- Documents and records table; feedback frequency and form; AI-use log with checks and decisions; document control and change log
- This plan defines how Group 4 assures the quality of ToolMate over the 10-week project: what quality means for the product (analysis), and the configuration management, reviews, tests, defect workflow and automated toolchain that enforce it (design). Every objective is measurable and, where possible, checked automatically by GitHub, Docker or SonarQube.
- Out of scope: online payment (deposits are paid in cash in person), delivery, mobile apps and a graphical front end (the API is the product under test).
- References: IEEE Std 730-2014 (SQA processes); IEEE Std 828-2012 (configuration management); IEEE Std 1028-2008 (reviews and audits); ISO/IEC/IEEE 29119-2 and -3 (test processes and documentation); ISO/IEC 25010:2023 (product quality model); Basili's Goal–Question–Metric (GQM); OWASP Top 10:2021; CWE Top 25 (2024); Semantic Versioning 2.0.0; Conventional Commits 1.0.0; Keep a Changelog 1.1.0; course 603490 SQA Project Brief.
- Main quality concern
- Security (confidentiality), functional correctness of F5/F6
- Performance efficiency, functional correctness of F4
- Security (authenticity, accountability)
- Development / SQA team (Group 4)
- Clean, tested, reviewable code; reproducible environment
- Docker image
- MongoDB 7.0, official Node.js driver 7
- Tests
- Jest 30, Supertest 7, coverage in LCOV
- test stage of the Dockerfile
- CI
- GitHub Actions (ubuntu-latest) + one self-hosted runner for SonarQube
- Dependabot, GitHub dependency review, Trivy image scan
- aquasecurity/trivy-action
- Windows 11 / macOS with Docker Desktop (≥ 4 GB for Docker)
- CI-01
- CI-02
- Automated tests
- tests/
- Test & Defect Lead
- CI-03
- Toolchain & CI Lead
- CI-04
- Lint and test configuration
- Toolchain & CI Lead
- CI-05
- Dockerfile and .dockerignore
- Toolchain & CI Lead
- CI-06
- Docker Compose stack and .env.example
- docker-compose.yml
- Toolchain & CI Lead
- CI-07
- CI pipeline
- .github/workflows/quality.yml
- Toolchain & CI Lead
- CI-08
- Toolchain & CI Lead
- CI-09
- SonarQube quality profile and gate
- SQA Lead
- CI-10
- CI-11
- Test & Defect Lead
- CI-12
- Toolchain & CI Lead
- CI-13
- CI-14
- SQA plan and reports
- SQA Lead
- CI-15
- CI-16
- Defect board and labels
- Test & Defect Lead
- 2.5 SonarQube set-up decision: Set-up A
- We choose Set-up A: SonarQube Community Build and PostgreSQL in Docker, run on each member's machine in Phase 2 and on one agreed machine in Phase 3.
- Custom quality profile and gate (needed for our gate design, section 10.2)
- No native PR analysis; we run the scan inside the PR pipeline on a self-hosted runner, so a failed gate fails a required check and blocks the merge
- v1.0 already placed SonarQube in Docker Compose
- Would change the Docker design
- Justification. Our objectives QO-05 (complexity ≤ 10, coverage ≥ 80 %, duplication ≤ 3 %) need a custom gate and profile, which the SonarQube Cloud free plan does not provide (SonarQube Cloud documentation, "Managing custom quality gates" and "Understanding quality profiles", checked 17 Dec 2026). Set-up A provides both, and the self-hosted runner removes its main weakness by turning the gate into a required pull-request check. Accepted risk: the runner machine must be on for merges (QR-12).
- 3. Analysis: quality requirements and objectives (ISO/IEC 25010:2023, GQM)
- 3.1 Quality characteristics
- Performance efficiency (time behaviour)
- JSON REST API with standard HTTP codes for a future web client
- Security (confidentiality, integrity, authenticity, accountability, resistance)
- Maintainability (modularity, analysability, testability)
- Safety (operational constraint, risk identification)
- 3.2 Measurable objectives (GQM)
- Each goal is refined into a question and a metric with a target that a tool checks automatically (section 12 shows the enforcing setting).
- Metric and target
- 100 % of BVA and conflict tests pass; 0 double bookings
- Jest (TC-01–TC-05), build-and-test
- 0 exposed PII fields; 0 new vulnerabilities; 100 % hotspots reviewed
- Jest (TC-06); SonarQube security rating A, hotspots
- Jest timing test (TC-09)
- Maintainable, tested code (maintainability, F1–F6)
- Is new code tested, simple and free of duplication?
- Coverage ≥ 80 % (new code); duplication ≤ 3 %; maintainability A; reliability A (0 new bugs); complexity ≤ 10 per function
- Reproducible environment (installability)
- docker compose up passes all health checks; image has 0 fixable critical CVEs
- Docker health checks; Trivy
- 4. Analysis: quality risk analysis
- Risk
- Overlap check + serialised creation (F4); TC-05 and concurrency test → 7.3, 10.1
- Allow-list public view (F3); TC-06; gate: security A, hotspots 100 % → 10.2
- Untested changes lower coverage below 80 %
- Jest threshold + gate coverage ≥ 80 %; required checks → 10.1, 10.2
- npm ci from lockfile; Dependabot; dependency-review (fail on high) → 10.1, 10.7
- Unreviewed change reaches main
- Type checks on every field; equality-only queries; SonarQube rules → 8, 10.3
- Ownership by difficulty with reviewer rotation; every member builds the full toolchain → 5
- Untested area: server start-up and MongoDB connection have no unit tests
- Excluded from unit coverage with reason; covered by Compose health checks → 7.3
- Schedule pressure leads to skipped reviews or tests
- Required checks cannot be skipped; weekly quality report → 11
- Features are owned by difficulty, ranked by the highest risk score of each feature (CR-01). Every member still builds and can explain the whole toolchain (Phase 2 is individual).
- SQA role
- Reviews PRs of
- SQA, Audit & SCM Lead
- Test & Defect Lead
- Test strategy and test cases; triages defects and sets severity/priority; owns the defect board; weekly quality report
- Toolchain & CI Lead
- Pipeline, Docker, SonarQube configuration, Dependabot; keeps the runner and SonarQube host healthy
- Independence rules. No member approves their own pull request or verifies their own fix. The verifier of a defect is the fixer's reviewer from the rotation above. The SQA Lead's own work is audited by the Test & Defect Lead.
- Branches: feat/f<n>-<topic>, fix/def-<issue>-<topic>, test/<topic>, ci/<topic>, docs/<topic>.
- Issues: [CR] … for change requests, [DEF] … for defects. Test cases: TC-nn in the test name.
- SQA plan, F1–F6 code and tests, group repository
- Integrated toolchain, SQA plan v2, reports
- Figure 1 — Change-control flow: change request → issue → branch → pull request → review → merge
- CODEOWNERS is the change control board. Every path has at least two code owners (2.4 owner plus the reviewer from the rotation), and "Require review from Code Owners" is on, so no change merges without an approval from someone other than its author. Changes to .github/, Docker and SonarQube files need the Toolchain & CI Lead or SCM Lead. The CCB triages new change requests within 2 working days (labels Approved / Rejected / Deferred in the issue form).
- Weekly: the quality report (Appendix D) lists open/closed change requests and defects, the current baseline and any deviation.
- SQA Lead + Test & Defect Lead
- Every objective in section 12 has a passing test or gate condition; no open S1/S2 defects
- SCM Lead + Toolchain & CI Lead
- Tag, CHANGELOG, package.json and sonar version match; every CI in 2.4 exists; no secrets in the repo; branch protection unchanged
- 7. Design: evaluations, reviews, audits and test strategy
- 7.1 Reviews and audits (IEEE 1028)
- Code review (technical review)
- Reviewer from rotation (code owner)
- PR review
- SQA plan review (management review)
- All members; SQA Lead leads
- Pipeline green on main; gate demo PR exists
- SQA Lead with Test & Defect Lead
- 7.2 Test levels and techniques (ISO/IEC/IEEE 29119)
- All pass; line coverage ≥ 80 %, branch ≥ 70 %
- State transition (booking lifecycle), decision tables (permissions), error guessing, concurrency
- Jest + Supertest
- Smoke test: health checks; test stage in Docker
- Docker, Compose
- All services healthy; test stage passes
- Coverage report available
- Quality gate passes
- Security scanning
- Dependencies and image
- Dependency review, Dependabot, Trivy
- 0 new high dependencies; 0 fixable critical CVEs
- Test environment. Tests run in Node 22 on the GitHub runner and again inside the Dockerfile test stage, so the same tests pass in a clean container. Integration tests use an in-memory test double of the MongoDB collection API; the real database is exercised by the Compose stack (QR-13).
- 7.3 Test cases
- Test
- Objective / risk
- Security check
- Decision table
- 8. Design: standards, practices and conventions
- Secure coding (OWASP): validate the type of every request field; equality-only database filters; allow-list response views; random values from node:crypto; no stack traces in error responses; framework header removed.
- Commits and versions: Conventional Commits 1.0.0 (checked in CI and by a local git hook); Semantic Versioning 2.0.0; Keep a Changelog.
- Tests: each test name starts with its TC ID where one exists; every fixed defect gets a regression test.
- 9. Design: defect reporting, tracking and corrective action
- Security leak, double booking, data loss, service down
- Response target
- Severity is set by the reporter and confirmed at triage; priority is set by the Test & Defect Lead at triage.
- Figure 2 — Defect lifecycle (New → Triaged → In progress → In review → Verified → Closed / Rejected)
- Report (Defect form, Appendix A)
- Anyone; SonarQube findings by the Test & Defect Lead
- Test & Defect Lead
- Fix on fix/def-<id>-… with a regression test; PR Closes #id
- Verify: re-run the regression test on main, confirm behaviour
- The fixer's reviewer (never the fixer)
- Issues on overall code with severity Blocker or High, and every security hotspot marked "To review", are raised by the Test & Defect Lead as a Defect issue with the label sonarqube, the SonarQube issue link in the Source field, and the severity mapped Blocker → S1, High → S2, Medium → S3, Low/Info → S4.
- Every S1/S2 defect gets a one-line root cause in the issue before closing. If the same root cause appears twice in an iteration, the SQA Lead opens a change request on the process (for example a new lint rule or test) — the PDCA "Act" step.
- 10. Design: quality toolchain
- 10.1 Pipeline
- Figure 3 — CI quality pipeline (.github/workflows/quality.yml), triggered on push to main and on every pull request
- build-and-test
- checkout → npm ci → ESLint → Jest with coverage → upload LCOV
- Lint error; any failed test; line coverage < 80 %
- sonarqube-quality-gate
- checkout (full history) → download LCOV → SonarScanner with qualitygate.wait
- docker-build-and-scan
- build test stage → build runtime image → Trivy report → Trivy gate
- Test stage fails; fixable CRITICAL CVE
- dependency-review
- Compare dependencies with base branch
- 10.2 Quality gate "ToolMate Gate" (new code)
- Objective / risk it enforces
- Security rating
- Security hotspots reviewed
- Coverage
- QO-05, QR-04 (test strategy target)
- New-code definition: Previous version (sonar.projectVersion, bumped with each release tag). The brief's example uses coverage ≥ 70 %; we set 80 % because v1.0 committed to 80 %.
- 10.3 Quality profile "ToolMate JS" (copy of Sonar way)
- QO-05 small, testable functions
- 10.4 Docker architecture
- Figure 4 — Docker Compose services, networks and volumes
- Community Build supports only its latest release, so the tag follows it
- 10.5 Defect board
- GitHub Projects board "ToolMate Defects" with columns New, Triaged, In progress, In review, Verified, Closed, Rejected (one per lifecycle state). Issues are auto-added as New; closing an issue moves it to Closed. Labels: severity:S1–S4, priority:P1–P3, type:defect, type:change-request, feature:f1–f6, sonarqube, ai-assisted.
- Protected main: pull request required; 1 approval; stale approvals dismissed; code-owner review required; conversation resolution required; the 5 checks in 10.1 required and up to date; no bypass, no force push, no deletion.
- Secret scanning with push protection; Dependabot alerts and security updates; fork PR workflows need approval (protects the self-hosted runner).
- Issue forms (defect, change request) and a pull-request template with the review checklist.
- Dependabot weekly for npm, Docker and GitHub Actions; dependency review on every PR; Trivy on every image.
- The Dockerfile test stage proves the tests pass in a clean container, not only on the runner.
- 11. SQA documents, records and feedback to the team
- SQA plan (v1.1 → v2)
- SQA Lead
- SQA Lead
- Weekly quality report
- Test & Defect Lead
- Feedback to the team. (1) Immediately, on every pull request: check results and the SonarQube gate status. (2) Weekly: the quality report — metrics against each objective, open defects by severity, gate failures, one PDCA action — discussed in a 15-minute Sunday meeting. (3) Per audit: findings sent within 1 day and corrective actions opened as issues within 2 days.
- 12. Traceability matrix: objective / risk → metric → tool setting
- Objective / risk
- Metric and target
- Test
- 100 % BVA + conflict tests pass; 0 double bookings
- build-and-test (required); Jest fails on any failing test
- 0 exposed PII; security A; hotspots 100 %
- build-and-test; ToolMate Gate: security rating A, hotspots reviewed 100 %
- build-and-test (required)
- build-and-test (required)
- requireVerified middleware; build-and-test
- build-and-test
- build-and-test
- Coverage ≥ 80 %; duplication ≤ 3 %; maintainability A; reliability A; complexity ≤ 10
- ToolMate Gate; ToolMate JS (S1541 = 10); ESLint complexity 10; Jest coverageThreshold 80 %
- docker-build-and-scan: Trivy gate CRITICAL, ignore-unfixed; Compose health checks
- 0 new high/critical dependencies
- dependency-review (fail-on-severity: high); Dependabot
- Input type validation; ToolMate Gate security rating A
- Appendix A — Defect report template (GitHub issue form)
- Feature (F1–F6, toolchain) · Severity S1–S4 · Priority P1–P3 · Source (test ID, SonarQube link, review, user) · Steps to reproduce · Expected vs actual · Environment / version · Regression test that will prove the fix.
- Requested change · Reason / linked objective, risk or feedback · Configuration items affected (2.4) · Impact assessment (effort, risk, tests, rollback) · CCB decision (Pending / Approved / Rejected / Deferred).
- [ ] Every closed defect has a regression test and a verifier other than the fixer
- Appendix D — Weekly quality report
- Week · Tests passed / total · Line coverage % · SonarQube bugs / vulnerabilities / hotspots / smells and ratings · Gate failures this week and cause · Open vs closed defects by severity · Change requests opened / closed · Objective status (met / not met) for QO-01–QO-08 · PDCA action for next week.
- Decision
- Online card escrow and SMS notification metrics
- Whether they fit a Docker-only, self-contained test environment
- CI innovation
- Husky pre-commit hook and a PR coverage-comment bot
- Extra dependencies and value for reviewers
- Changed in v1.1: plain git hook in .githooks (no dependency); coverage shown by SonarQube instead of a bot
- Rejected: in-process serialisation of booking creation + overlap check, proven by a concurrency test
- Every TC against the test code (36 tests run and pass). [To confirm before submission: each OWASP/CWE ID against owasp.org and cwe.mitre.org; each rule key in our SonarQube.]
- Docker base image (Claude)
- [v1.0 sections written; v1.1 review of sections 3, 4, 7, 9]
- [v1.0 sections written; v1.1 review of sections 8, 10, 12]

The final comparison must map each explicit Phase 1 quality objective to the corresponding Phase 3 result. Do not invent a Phase 1 target where the source document does not define one.

| Phase 1 objective | Phase 1 target / baseline | Phase 3 result | Assessment |
|---|---|---|---|
| Objective 1 | Extract from Phase 1 source | Use current test/CI/audit evidence | Complete after mapping |
| Objective 2 | Extract from Phase 1 source | Use current test/CI/audit evidence | Complete after mapping |
| Objective 3 | Extract from Phase 1 source | Use current test/CI/audit evidence | Complete after mapping |

## 9. Interpretation and Limitations

- The test count increased from the original 46-test baseline as regression scenarios were added.
- Current Jest results must be interpreted using the current test run, not historical percentages.
- SonarQube, Trivy and npm audit values shown above are historical until refreshed.
- Provisional defect density uses a historical source-code size.
- MTTR requires exact issue timestamps.
- Phase 1 comparison requires mapping the original document's objectives to the Phase 3 evidence.

## 10. Evidence References

- `22-current-lint.txt`
- `22-current-tests.txt`
- `22-regression-tests.txt`
- `10-sonarqube-metrics.json`
- `10-sonarqube-quality-gate.json`
- Previous Trivy and npm audit reports in the evidence folder
- GitHub Issues #2, #3, #10, #11, #13 and #14
## Final Evidence Update — 2026-12-27

Latest measured Jest results:

- 7/7 suites passed.
- 55/55 tests passed.
- Statements: 96.95%.
- Branches: 95.00%.
- Functions: 98.57%.
- Lines: 97.67%.

Issue lifecycle MTTR: 10.84 minutes, calculated from six actual GitHub creation/closure timestamp pairs. This is elapsed lifecycle time and not active developer repair time.

Provisional application defect density: 7.66 defects/KLOC, using four application defects and historical SonarQube ncloc of 522. A current Sonar ncloc export is needed for final confirmation.

Trivy SARIF: zero CRITICAL/HIGH results within configured report scope. It is not an all-severity result.

npm audit: 18 moderate, zero high and zero critical. Findings remain unresolved/deferred for a separate compatible Jest upgrade.

The latest inspected main Actions run completed build-and-test, docker-build-and-scan and sonarqube-quality-gate successfully.
