---
bump: patch
type: fix
impact: internal
---

# Align the pins and mirrors that several merged changes touched at once

Integrating the open pull requests of wave 1 into one branch exposed three places where two changes each made sense alone but disagreed together. No runtime behaviour changes.

- `governance.yml`, `keamanan.yml` and `omes-release-verify.yml` pinned Bun `1.4.2` while the toolchain upgrade moved `packageManager` to `1.4.4`, which `tests/versi-toolchain.test.mjs` rightly refuses. All root workflows now name `1.4.4`.
- `repo-settings-policy.mjs` no longer lists `Analyze (javascript-typescript)` among the required contexts: the CodeQL workflow that produced it is gone, so `tests/repo-settings-policy.test.mjs` could not find a job by that name.
- `docs/fastplaz-concepts.md` gained its Indonesian mirror, and every `i18n-source-hash` marker was recomputed against the merged English source.
- `bun audit --audit-level=low` started failing on three new advisories (an `astro` attribute-injection XSS and an `@astrojs/node` image-endpoint file read, both fixed in later releases). `bun audit fix` moved only `bun.lock`, within the existing ranges: `astro` 7.3.5 to 7.4.7 and `@astrojs/node` 11.1.6 to 11.1.12. No `package.json` changed, and no advisory is ignored.
