---
bump: minor
type: dependency
impact: internal
---

# Sync `apps/cms` from `ahliweb/awcms` `ee22dc24` (114 upstream commits) and Bun 1.4.5

Pulls upstream `main` `feb9332b` → `ee22dc24` (6 December 2026, omes-web PR #50) into the `apps/cms` subtree with a merge commit, and raises every root-owned Bun pin to `1.4.5` in the same change: `packageManager`, `engines.bun`, every `bun-version` in the ten root workflow jobs, and `apps/storefront/Dockerfile`. They had to move together: `apps/cms` now pins `bun@1.4.5` and `oven/bun:1.4.5`, and its `bun-only-launch-manifests` test compares that with the Bun that runs it.

**Migrations.** 31 new upstream files, `sql/426`–`sql/542` (OAuth and token roles for social publishing, e-mail sender verification, passkeys and session hardening, public-form challenge burn ledger, and the tenant-scoped composite foreign keys of `sql/540`–`sql/542`, validated in a separate file). None edits an applied file; `commerce` still owns `901`–`999`, next is `937`. Forward-only, as before. Operator steps are in `docs/deployment.md` ("Upstream sync of 6 December 2026"); three new jobs bring the crontab to 65.

**Local divergences re-derived.** `MODULE_CONTRACT_VERSION` is upstream's `4.19.0` again (the local dimensional-projection entry rides inside it, unnumbered); the session-free list follows upstream's central-plus-derived shape with the `commerce` entries in the central part; `APP_BUDGET_BYTES` is 454,883 (438,500 + upstream's 16,383), unmeasured; `AGENTS.md`'s "Last sync" row and divergence list are brought current.

**Fixes inside `commerce` demanded by new upstream gates.** The `commerce` OpenAPI fragment declares `429` with `Retry-After` on every rate-limited operation and `Idempotency-Key` on six admin operations (#1385); `process-singleton-registry.ts` classifies `dayFormatterCache` (#1507); the POS sidebar icon is `dashboard`, since `cart` is not in the admin icon set (#1462). Docs that named `data/seputarborneo-legacy/rubrik-redirects.json` now name `data/legacy-news-example/` (upstream renamed it, #1497).
