---
bump: patch
type: docs
impact: internal
---

# Add the input validation and sanitization standard

Adds `docs/input-validation-and-sanitization.md` (with its Indonesian mirror), a copy of the internal cross-portfolio input validation and sanitization standard (DL-190), lists it in the docs index, and points to it from `AGENTS.md`.

- Documentation only: no runtime, dependency, or workflow change.
- The audit of existing code against the standard is tracked in the gap issue linked from the pull request; fixes are not part of this change.
