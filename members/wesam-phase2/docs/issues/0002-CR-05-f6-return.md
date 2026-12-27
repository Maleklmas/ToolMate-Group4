---
number: 2
title: "[CR] CR-05 Add QO-07 and TC-11 for F6 Return"
labels: type:change-request, feature:f6, ccb:approved
status: Closed
opened: 2026-12-21 by Wesam Al Naimat
---
## Requested change
Add objective QO-07 (recorded returns) and test TC-11, then implement F6 Return
Inspection: only the borrower or the owner can mark a checked-out tool returned; the
return records the condition (Good / Damaged) and a 1-5 rating; damage needs a note and
opens a dispute; the tool goes back to Available and the booking closes.

## Reason / linked objective, risk or feedback
Phase 2 feature split (CR-01): F6 is owned by Wesam. F6 had no objective or test in
SQA plan v1.0. Accountability (ISO/IEC 25010 security) for the lender.

## Configuration items affected
CI-01 `src/routes/returns.js`, `src/validation/returnInspection.js`; CI-02
`tests/f6.return.test.js`; CI-14 SQA plan sections 3, 7, 12.

## Impact assessment
Effort about 1 day. Depends on F5 (a CheckedOut booking). Risk: wrong state transition
could free a tool that is still on loan, covered by state-transition tests. Rollback:
revert the merge commit.

## CCB decision
Approved (feature split plan of 17 Dec 2026).

## Resolution
Implemented in PR #6. Verified by TC-11 and the end-to-end run. Released in v1.1.0.
