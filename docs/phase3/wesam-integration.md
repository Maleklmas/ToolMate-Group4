# Wesam Phase 2 — Group Integration

## Attribution

- Contributor: Wissam Hussein Rajab Al-Naimat (202010924).
- Individual Phase 2 document: `members/wesam-phase2/docs/Wesam-Phase2-Individual-Implementation-Note.docx`.
- Imported implementation: `members/wesam-phase2/`.

## Features

| Feature | Owner | Implementation |
|---|---|---|
| F2 Tool Listing | Wesam | `src/routes/listings.js`, `src/validation/listing.js` |
| F6 Return Inspection | Wesam | `src/routes/returns.js`, `src/validation/returnInspection.js` |

Malek's application remains independently preserved in `members/malek-phase2/`. Wesam's application is not copied over or substituted for Malek's implementation.

## Local Verification

The extracted Wesam project was independently tested before group import.

| Check | Result |
|---|---|
| npm ci | Passed |
| ESLint | Passed |
| Test suites | 8/8 |
| Tests | 66/66 |
| Statements | 100% |
| Branches | 96.7% |
| Functions | 100% |
| Lines | 100% |

The local machine used Node 22.14.0. Dependency installation reported engine warnings for packages requiring Node >=22.18.0. Group CI therefore configures Node 22.18.0 for this project.

Dependency installation reported 18 moderate findings. The workflow applies `npm audit --audit-level=high`. Moderate findings are documented as unresolved/deferred, not fixed.

## Group CI Integration

The root `.github/workflows/quality.yml` is the single group workflow.

Wesam jobs:

- `wesam-build-and-test`: install, lint, Jest, dependency audit and coverage artifact.
- `wesam-docker-build-and-scan`: Docker test stage, runtime build and Trivy image scan.

The aggregate PR Quality Gate requires both Wesam jobs, both Malek jobs, dependency audit and commit-convention validation to succeed.

## Repository Configuration

Group-level GitHub settings remain at the repository root. Wesam's individual nested GitHub configuration and local hooks are retained only as reference where included in his documentation; they are not activated as nested group controls.

Wesam's Phase 2 docs, scripts, traceability data, and historical evidence are preserved within `members/wesam-phase2/`.

## SonarQube Scope

Wesam's SonarQube setup scripts, profile export, quality-gate export and Phase 2 analysis evidence are preserved. The existing group SonarQube job continues to analyze Malek's project. A separate active SonarQube analysis for Wesam's project is not claimed as completed by this integration.

## Integration Acceptance

The local source test and lint results are recorded above. Final integration acceptance requires the new Wesam CI and Docker jobs to pass in the group pull request, followed by peer review and merge.