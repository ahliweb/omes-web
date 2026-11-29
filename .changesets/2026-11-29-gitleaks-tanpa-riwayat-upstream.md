---
bump: patch
type: fix
impact: internal
---

# gitleaks no longer rescans `ahliweb/awcms` history brought in by a subtree sync

The `keamanan` workflow's gitleaks step now subtracts every commit reachable from `ahliweb/awcms` `main` from the PR or push range (owner decision, 29 November 2026). The `feb9332b` sync put 403 upstream commits into the PR range and gitleaks flagged 14 test-token fixtures and contract digests in them, none from an omes-web commit. The upstream commit graph is fetched straight from GitHub (commits only), not read from `ops/awcms-subtree.json` in the PR head, so a PR cannot exclude its own commits; omes-web's own commits, the sync merge commit included, are still scanned, and a failed fetch fails the step. Docs now also record that `keamanan / sast-rahasia-dependensi` replaced `Analyze (javascript-typescript)` as a required check on `main`.
