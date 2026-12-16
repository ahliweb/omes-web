🇬🇧 English (source) · 🇮🇩 [Bahasa Indonesia](ai-quality-adoption.id.md)

# AI output quality and external concept adoption

## Metadata

- Version: `v1.0.1`
- Last updated: `2026-12-16`
- Changeset: `Corrected scope (product-owned CMS), repository gate wording and concept-only licence wording; added the Indonesian mirror.`

## Scope and status

omes-web is the public OMES product website, its product-owned AWCMS CMS and database (`apps/cms`, an upstream subtree that this profile does not modify) and the Astro storefront (`apps/storefront`). This profile is documentation only and changes no code, dependency or runtime. Follow AGENTS.md and existing ADRs. Edits under `apps/cms` follow AGENTS.md "The subtree embed"; this profile adds no obligation there. This document is self-contained: it neither depends on nor grants any procedure or permission outside this repository.

## Applicable procedure

Review Astro product landing pages, factual marketing copy, real CTAs, accessibility, visual references and responsive behavior. For API and cloud work, including `apps/cms`, apply step 2 below. No unsupported benchmark or agent capability claims.

1. Define task, user, acceptance criteria, approved stack and authority. For UI require design direction and real controls; check keyboard, accessibility, responsive layout, loading/empty/error/permission states and truthful claims. For comments preserve rationale, legal notices and invariants; no executable edits in comment-only review.
2. For API/cloud tasks use current contracts, input validation, authorization, isolation, retries/timeouts, secret handling and negative tests. Do not apply visual style rules to backend/data/infra/test-only work.
3. For learning/media/knowledge tasks verify facts, rights, data classification, provenance, reproducibility and human review. No copying protected expression, paid compute or external execution without authorization.
4. Record PASS / FAIL / NOT RUN / N/A per applicable check, evidence, environment, severity and remediation; justify N/A. Required FAIL/NOT RUN blocks readiness. Run native checks without weakening them; independent review and mandatory CI precede merge. No production or runtime change.

Future implementation remains subject to gates 9 and 15 of this repository's product development flow (AGENTS.md), the `audit:*` gates, and the required review. This document approves no gate and records no UAT or legal authorization.

## Sources and licensing

Concept-only adoption; nothing imported.

- Anti-Slop (https://github.com/miqdadbadjuber/anti-slop), MIT, Copyright (c) 2026 Miqdad Badjuber, checked 2026-12-16: its seven skills were read as concepts only. No file, rule text, prompt or asset was copied or imported.
- Repositories of the public account davidalfasunarna (list: https://github.com/davidalfasunarna?tab=repositories, checked 2026-12-16) were read as concepts only; nothing was imported. 3d-engineering-video-claude-skills is GPL-3.0: no code, prompt or skill text may be copied here. Repositories with no declared licence grant no right to copy. social-media (MIT) is cited only as a concept reference. http-deep-linking is an empty repository and is not evidence of any implementation.
- [WCAG 2.2](https://www.w3.org/TR/WCAG22/) and [OWASP ASVS](https://owasp.org/www-project-application-security-verification-standard/) are used as vocabulary and checklists. ISO/IEC 25010 and ISO/IEC 27001/27002/27005 are named only as vocabulary. This document claims no mapping, conformance or certification and reproduces no ISO text.
- Before any future vendor import: pin the revision, audit dependencies and licence, retain notices and record provenance.

## Changelog

### 2026-12-16 - v1.0.1

- Corrected scope, gate wording and licence wording; added the Indonesian mirror and index rows.

### 2026-12-16 - v1.0.0

- Add task-specific evidence-first quality guidance.
