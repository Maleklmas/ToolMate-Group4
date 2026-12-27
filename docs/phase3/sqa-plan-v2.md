# ToolMate — Software Quality Assurance Plan v2

## Document Control

| Field | Value |
|---|---|
| Document | Software Quality Assurance Plan |
| Version | 2.0 |
| Project | ToolMate — Group 4 |
| Course | Software Quality Assurance |
| Prepared by | Malek |
| Peer reviewer | Wesam |
| Date | 2026-12-27 21:51 +03:00 |
| Status | Draft — group review required |

## 1. Purpose

This plan defines the quality assurance approach for ToolMate Phase 3. It establishes the project testing strategy, quality gates, defect lifecycle, audit activities, evidence requirements and continuous-improvement process.

## 2. Scope

In scope:

- ToolMate application source code and API behavior.
- Unit and integration tests.
- Input validation, authentication and authorization.
- Database integration and Docker-based execution.
- Git branching, pull requests and repository governance.
- CI build, test, dependency and container scanning.
- SonarQube static analysis and quality gate.
- Configuration and security audits.
- Defect and change-request tracking.
- Quality metrics and continuous improvement.

A successful local test does not by itself establish production deployment readiness.

## 3. Quality Objectives

1. All required automated tests pass before merge.
2. ESLint reports no blocking errors.
3. Jest coverage meets the configured thresholds: lines at least 80%, branches at least 70%.
4. SonarQube new-code quality gate requires at least 80% coverage, duplication no greater than 3%, and zero new violations.
5. Pull requests receive peer review and pass the required PR Quality Gate.
6. Defects have reproducible steps, expected and actual results, an owner, regression tests and linked resolution evidence.
7. Security and dependency findings are recorded and triaged rather than silently ignored.
8. Evidence and report figures are taken from actual test, scan and repository results.

## 4. Roles and Responsibilities

| Role | Responsibility |
|---|---|
| Malek | SQA coordination, test evidence, documentation and change-request implementation |
| Wesam | Peer review and review of shared deliverables |
| Feature owners | Maintain and test their owned feature areas |
| Group members | Review changes, record defects and maintain evidence |

Product Owner and Scrum Master assignments must follow the actual team rotation recorded in Azure Boards. Do not retrospectively invent role assignments or meeting records.

## 5. Toolchain

| Tool | Purpose |
|---|---|
| GitHub Repositories | Source control, branches, issues and pull requests |
| GitHub Actions | Continuous integration and quality checks |
| Jest and Supertest | Automated tests |
| ESLint | JavaScript static linting |
| Docker and Docker Compose | Reproducible application/test environment |
| SonarQube Community Build | Static analysis and quality gate |
| Trivy | Container, dependency and configuration scanning |
| Dependabot | Dependency update proposals |
| Azure Boards | Scrum work tracking and team process evidence |

## 6. Testing Strategy

### Automated testing

- Unit tests for validation and utility logic.
- API integration tests for registration, listing, search, booking, handover and return operations.
- Regression tests for every confirmed defect.
- Negative, boundary and authorization test cases.
- Full test execution with `npm run test:ci`.

### Local verification

1. Install dependencies using `npm ci`.
2. Run `npm run lint`.
3. Run `npm run test:ci`.
4. Validate Docker configuration and runtime where the change affects Docker or deployment configuration.

### CI verification

The pull-request workflow runs build/test, Docker build and scan, dependency audit, commit convention checks and the aggregate PR Quality Gate.

SonarQube analysis is configured for pushes to `main`; its skipped status in pull-request runs is intentional in this Community Build workflow.

## 7. Change and Defect Control

Every change request must include:

- Description and rationale.
- Acceptance criteria.
- Owner and priority.
- Recorded decision.
- Implementation or documentation reference.
- Peer review and resolution evidence.

Every defect must include:

- Reproduction steps.
- Expected and actual behavior.
- Affected component.
- Regression test.
- Fix and verification.
- Linked pull request and issue closure.

No issue is marked complete solely because a code change was written.

## 8. Pull Request and Release Controls

- Work on a dedicated feature or fix branch.
- Link relevant issues in the pull request.
- Require peer review.
- Require the configured PR Quality Gate.
- Resolve review conversations before merge.
- Merge only after required checks and review succeed.
- Record release tags and changelog entries when preparing the final release.

## 9. Audit and Security

Configuration and security audits are recorded in `audit-checklists.md`.

Findings must have evidence, severity or priority, an assigned owner, corrective action and closure status. Historical scan findings must not be described as current without a fresh scan.

## 10. Evidence and Reporting

The evidence index is maintained in `evidence-index.md`.

Quality metrics are recorded in `quality-metrics-report.md`. Each value must identify its source and measurement date. Missing Phase 1 baselines, timestamps or scan details remain explicitly pending.

## 11. Continuous Improvement

The project uses a Plan-Do-Check-Act cycle. The documented Phase 3 cycle focuses on shift-left regression testing: write a regression test, reproduce the failure, implement the fix, rerun the relevant and full suites, and retain CI evidence.

## 12. Document Change History

| Version | Date | Change |
|---|---|---|
| 1.0 | Phase 2 | Previous project quality plan |
| 2.0 | 2026-12-27 21:51 +03:00 | Phase 3 workflow, quality gates, audit, metrics, defect control and PDCA process |

## 13. Approval

| Role | Name | Decision | Evidence |
|---|---|---|---|
| Prepared by | Malek | Submitted for review | CR #16 |
| Peer reviewer | Wesam | Pending PR review | To be recorded |
| Group acceptance | Group 4 | Pending | To be recorded |