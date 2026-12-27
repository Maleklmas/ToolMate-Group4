# feat(f6): return inspection with condition, rating and dispute

## Summary
Implements CR-05: POST /api/bookings/:id/return. Only the borrower or the owner can mark a
checked-out tool returned (403 otherwise, 409 if the booking is not CheckedOut). The return
records condition (Good / Damaged) and a whole-number rating 1-5; a damaged return needs a
note and closes the booking as Disputed, a good return as Completed. The tool goes back to
Available and the booking records who returned it and when (TC-11, QO-07).

Closes #2

## Review checklist (SQA plan 7.1)
- [x] Linked issue approved (#2, CR-05)
- [x] Commits follow Conventional Commits
- [x] Tests added (TC-11: state transitions, permissions, BVA on rating, note rules)
- [x] Coverage on new code at least 80 %
- [x] Complexity <= 10 (ESLint caught 13 before commit; refactored, see evidence)
- [x] No secrets in the diff

## Review
Approving review (Abdullah Ismail) deferred until the repository is on GitHub (CR-11).
