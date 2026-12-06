---
bump: patch
type: fix
impact: internal
---

# `check-cms` no longer reports green when its gate chain fails

The two `check-cms` steps that pipe `bun run check` and `bun test tests/integration/` through `tee` ran under GitHub's default `bash -e` without `pipefail`, so the pipeline's status was `tee`'s. Main run 46252021995 went green with `repo:inventory:check` failed — typecheck, `bun run test` and `build` of `apps/cms` had never run in CI since the `feb9332b` sync.

- Both steps start with `set -o pipefail`; the `tee`'d logs are kept.
- The `DATABASE_URL`, migrate and integration steps run with `if: !cancelled() && install succeeded`, so one run reports quality-gate and integration failures together; the job is still red if any fails.
- The job-summary step says "not computed" instead of comparing skip counts when an earlier step ended the job before both logs existed.
- Failures the gate was hiding, fixed in this change: the stale generated inventories; the commerce OpenAPI `429` / `Retry-After` / `Idempotency-Key` declarations; `deps:license:check` (patched to read the isolated-linker layout and the root `bun.lock`, and to count every workspace member's dependencies; it now audits the storefront too); the provider register (the commerce Fonnte, Meta WhatsApp, Midtrans and RajaOngkir adapters, `lastReview: null`); the single-flight contract (the commerce POS checkout and the two commerce settings forms now bind through `onSubmit`); and the `whatsapp-sender-routing` queue-ownership pattern (excludes `awcms_commerce_`). Each upstream-owned file touched has a row in AGENTS.md's divergence list.
- Still open: `APP_BUDGET_BYTES` (`build:asset-budget:check`), pending a measured CI build.
