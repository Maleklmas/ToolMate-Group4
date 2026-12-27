# feat(f2): tool listing create, edit and delete with validation

## Summary
Implements CR-04: F2 Tool Listing for verified residents. POST /api/tools validates name,
category and deposit (required) and description (optional); invalid input returns 400 with
the failing fields (TC-10, QO-06). PUT and DELETE are limited to the owner; a listing with an
active booking cannot be deleted (409). All fields are type-checked (QR-10).

Closes #1

## Review checklist (SQA plan 7.1)
- [x] Linked issue approved (#1, CR-04)
- [x] Commits follow Conventional Commits
- [x] Tests added; test names start with their TC ID
- [x] Coverage on new code is at least 80 % (run 1 blocked at 74.5 %, fixed in run 2)
- [x] No secrets in the diff
- [x] Input fields are type-checked; queries use equality only (QR-10)

## Review
Approving review (Abdullah Ismail) deferred until the repository is on GitHub (CR-11).

## Quality gate history
- Run 1 (`docs/evidence/pr-5-checks-run1-blocked.log`, `pr-5-gate-failed.json`): BLOCKED,
  `new_coverage` 74.5 % < 80 % (edit and delete paths had no tests). All other conditions OK.
- Fix: tests for edit, delete, permissions, boundary values and type checks added.
- Run 2 (`docs/evidence/pr-5-checks.log`): see summary.
