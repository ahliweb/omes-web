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
- `check-cms` is now red until the failures it was hiding are fixed; the ones fixed in this change are the stale generated inventories and the commerce OpenAPI rate-limit / `Idempotency-Key` declarations. The rest are listed in the pull request.
