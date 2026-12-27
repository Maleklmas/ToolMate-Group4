# ToolMate Phase 3 — PDCA Quality Improvement

**Improvement cycle:** Shift-left regression testing
**Date:** 2026-12-27 21:51 +03:00
**Related defects:** #10, #11, #13 and #14
**Status:** Implemented; final team sign-off pending.

## 1. Plan

The defect work exposed validation edge cases that were not covered by the existing regression suite.

For DEF-05 and DEF-06, the pre-fix reproduction run recorded:

- 2 test suites failed.
- 4 test cases failed.
- 23 tests passed.
- 27 tests were executed in the two affected test files.

The reproduced failures were:

1. Email local part with consecutive dots: returned HTTP 201 instead of 400.
2. Email local part beginning with a dot: returned HTTP 201 instead of 400.
3. Email local part ending with a dot: returned HTTP 201 instead of 400.
4. Non-string listing description: returned HTTP 200 instead of 400.

Improvement objective:

Make regression tests part of defect correction before a fix is accepted, so the issue is reproduced by an automated test and the test passes only after the correction.

## 2. Do

The process was applied to the two defects:

- Added regression tests before changing source code.
- Ran the affected test suites and recorded the failing result.
- Implemented the email local-part validation and listing-description type validation.
- Ran lint and the full test suite.
- Submitted the correction through a reviewed pull request.
- Merged the correction and closed Issues #13 and #14.

Trend adopted: shift-left testing / regression-first defect correction.

The new regression checks are included in the normal Jest test suite and therefore execute during CI.

## 3. Check

### Before the change

Evidence: `20-before-fix.txt`

- Test suites: 2 failed.
- Failing test cases: 4.
- Passing tests in the affected suites: 23.
- Total tests in the affected suites: 27.

### After the change

Evidence: `22-regression-tests.txt` and `22-current-tests.txt`

Targeted regression output:

Test Suites: 2 passed, 2 total
Tests:       27 passed, 27 total

Current full-suite output:

Test Suites: 7 passed, 7 total
Tests:       55 passed, 55 total

The intended measurable result is zero failures among the four previously failing regression cases. The captured test output must be retained with the submission.

## 4. Act

The following process rule is adopted for future defect work:

1. Record reproduction steps in a GitHub issue.
2. Add a failing regression test before changing application code.
3. Confirm that the regression test reproduces the reported behavior.
4. Implement the smallest appropriate fix.
5. Run lint, targeted tests and the full suite.
6. Require PR review and passing CI before merge.
7. Close the defect only after the merged change is verified.

This rule is incorporated into SQA Plan v2.

## 5. Impact and Limitations

The cycle detected four failing regression cases before the fixes were merged. The current regression and full-suite logs provide the post-change check.

This is one improvement cycle on a small academic project. It demonstrates a measured process change but does not establish a statistically significant long-term defect reduction.

## 6. PDCA Evidence

| Evidence | Purpose |
|---|---|
| `20-before-fix.txt` | Pre-fix failures |
| `22-regression-tests.txt` | Post-fix targeted regression results |
| `22-current-tests.txt` | Current full-suite result and coverage |
| GitHub Issues #13 and #14 | Defect traceability |
| Merged defect PR | Review and integration evidence |
| `sqa-plan-v2.md` | Updated process rule |
## Final Measurement Update — 2026-12-27

The full post-change regression suite passed 55/55 tests.

The pre-fix evidence recorded four failing targeted cases across the two affected test suites. The corrections were merged after peer review and successful CI.

This provides a measured before/after outcome for the regression-first testing improvement. It does not establish a statistically significant long-term reduction in defects.
