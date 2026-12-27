---
number: 1
title: "[CR] CR-04 Add QO-06 and TC-10 for F2 Listing"
labels: type:change-request, feature:f2, ccb:approved
status: Closed
opened: 2026-12-21 by Wesam Al Naimat
---
## Requested change
Add objective QO-06 (valid listings) and test TC-10 to the SQA plan, then implement
F2 Tool Listing: create, edit and delete listings. Creating a listing without the
required fields (name, category, deposit), or with a negative deposit, fails with
HTTP 400 and names the failing fields.

## Reason / linked objective, risk or feedback
Phase 2 feature split (CR-01): F2 is owned by Wesam. F2 had no objective or test in
SQA plan v1.0. QR-10 (NoSQL injection) also applies to every listing field.

## Configuration items affected
CI-01 `src/routes/listings.js`, `src/validation/listing.js`; CI-02 `tests/f2.listing.test.js`;
CI-14 SQA plan sections 3 (objectives), 7 (tests), 12 (traceability).

## Impact assessment
Effort about 1 day. Risk low: new routes only, the public catalog view (F3) is
unchanged. Tests: TC-10 plus permission tests. Rollback: revert the merge commit.

## CCB decision
Approved (Toolchain & CI Lead; group review recorded in the feature split plan of 17 Dec 2026).

## Resolution
Implemented in PR #5 (blocked once by the quality gate on new-code coverage 74.5 %, fixed,
merged). Verified by TC-10 and the end-to-end run (`docs/evidence/e2e-compose-smoke.log`).
Released in v1.1.0.
