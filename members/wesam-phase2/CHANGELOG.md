# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog 1.1.0](https://keepachangelog.com/en/1.1.0/) and the project
uses [Semantic Versioning 2.0.0](https://semver.org/).

## [Unreleased]

## [1.1.0] - 2026-12-21
Personal product baseline (Phase 2), Wesam Al Naimat.

### Added
- F2 Tool Listing: create, edit and delete listings with field validation (CR-04, TC-10, #1).
- F6 Return Inspection: condition, 1-5 rating, dispute on damage; tool back to Available (CR-05, TC-11, #2).
- Local change control: git hooks, local pull-request script with required checks,
  issue forms, PR template, labels, CODEOWNERS and generated board (CR-11, #3).
- Multi-stage non-root Docker image, Compose stack (api, mongo, sonarqube, sonar-db) with
  health checks and volumes, Trivy image scan (CR-12, #4).
- SonarQube set-up script, ToolMate JS profile, ToolMate Gate, new-code definition and
  scanner script with quality-gate wait (CR-12, #4).
- Quality pipeline workflow (5 required checks) and Dependabot for npm, Docker and Actions (CR-12, #4).
- End-to-end smoke test of F1-F6 against the Compose stack, traceability matrix with
  evidence links, configuration audit script.
### Fixed
- SonarQube Compose health check used `wget`, which the image does not contain (#5).

## [1.0.0] - 2026-12-21
### Added
- Functional baseline from SQA plan v1.1: F1 Resident Verification, F3 Catalog Search,
  F4 Booking & Conflict Engine, F5 PIN Handover, with tests TC-01 to TC-09.

[Unreleased]: ../../compare/v1.1.0...HEAD
[1.1.0]: ../../compare/v1.0.0...v1.1.0
[1.0.0]: ../../releases/tag/v1.0.0
