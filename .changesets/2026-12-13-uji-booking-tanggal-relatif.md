---
bump: patch
type: fix
impact: internal
---

# Two `apps/cms` tests no longer depend on the calendar or on runner speed

- `booking-stay.integration.test.ts` (T11) used the fixed check-in 2026-12-10. Once that day passed, `check-cms` failed for every pull request. The file is now upstream's version (ahliweb/awcms#2014), which computes the nights relative to today.
- `payroll-mutation-masking-and-catalog-job-1095.test.ts` takes upstream's 60 s limit for the test that traces every job's imports; 5 s timed out on a busy runner.

Both changes are upstream's own text, so the next subtree sync brings the same content. No application code changes.
