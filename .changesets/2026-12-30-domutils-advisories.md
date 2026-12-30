---
bump: patch
type: dependency
impact: internal
---

# Require domutils 4.1.0 or later

`bun audit` reported `domutils@3.2.2`, reached through `astro > svgo > css-select`, with two high advisories (GHSA-42h4-gpjh-8xhf, GHSA-67qx-9g9r-35qr), both fixed in 4.1.0. `css-select` declares `^3.2.2`, so an `overrides` entry `"domutils": ">=4.1.0"` in the root and `apps/cms` manifests moves both lockfiles to 4.1.2, the same way the upstream template does.

- `domutils` 4 no longer re-exports `isTag`, so the built-in default adapter of `css-select` 6 throws with it. `svgo`, the only dependent here, passes its own adapter to every `css-select` call. Do not call `css-select` directly without an `adapter` while this override is in place.
- Drop the override once `svgo` and `css-select` depend on `domutils@^4.1.0` themselves.
