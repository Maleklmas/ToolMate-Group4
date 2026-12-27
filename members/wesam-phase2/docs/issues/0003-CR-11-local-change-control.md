---
number: 3
title: "[CR] CR-11 Local change control while the group repository is unavailable"
labels: type:change-request, toolchain, ccb:approved
status: Closed
opened: 2026-12-21 by Wesam Al Naimat
---
## Requested change
The group GitHub repository is not reachable, and the instructor asked the group to
commit locally until the repository is published at the end of the semester. Implement
the change-control design of SQA plan 6.5 and 10.6 locally:

- git hooks in `.githooks/`: `pre-commit` blocks direct commits to `main` and `.env`;
  `commit-msg` enforces Conventional Commits; `pre-merge-commit` runs lint and tests
  before any merge into `main`.
- `scripts/merge-pr.sh` acts as the pull request: it runs the five required checks,
  saves the log as evidence and merges with `--no-ff` only when all pass.
- Issue records in `docs/issues/` (same fields as the GitHub issue forms) and a board
  generated from them (`docs/board.md`).
- All GitHub files (`CODEOWNERS`, issue forms, PR template, labels, Dependabot,
  workflow) are kept ready, so the repository works on GitHub once pushed.

## Reason / linked objective, risk or feedback
Instructor instruction (no group repository URL). Keeps QR-08 (unreviewed change reaches
main) and QR-09 (secret committed) mitigated without GitHub.

## Configuration items affected
CI-07, CI-10, CI-11, CI-13, CI-16; new `.githooks/`, `scripts/`.

## Impact assessment
Deviation from the design: the approving review by another group member cannot be
recorded until the repository is on GitHub (deferred). Rollback: none needed; on push,
GitHub branch protection takes over (`docs/repository-settings.md`).

## CCB decision
Approved (instructor instruction).
