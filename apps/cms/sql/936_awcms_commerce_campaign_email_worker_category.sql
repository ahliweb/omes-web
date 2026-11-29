-- ahliweb/omes-web#17 (upstream sync of 29 November 2026) — let the commerce
-- campaign dispatcher enqueue its e-mail from the `awcms_worker` role.
--
-- `commerce:campaigns:dispatch` (`scripts/commerce-campaigns-dispatch.ts`) runs
-- on `getWorkerDatabaseClient()` and fans a campaign out into the same e-mail
-- outbox the request path writes to, in the derived category
-- `derived.commerce_campaign`. Since upstream's sql/302 and, now, sql/410
-- (Issue #1277, ADR-0164), a trigger on `awcms_email_messages` refuses an
-- INSERT by a member of `awcms_worker` unless the category is a row of
-- `awcms_email_worker_categories`. This repository's category was never a row,
-- so after the sync every e-mail campaign recipient insert from the job would
-- have been refused with `EMAIL_WORKER_CATEGORY_NOT_ALLOWED`.
--
-- The row is the whole change: the module descriptor declares the category with
-- `workerInsert: true`, and `bun run extension-points:check` requires that flag
-- and this seed to agree. The function body is not touched (no migration after
-- sql/410 may re-issue it). Request-path inserts do not depend on the row, so
-- the OTP and conversation-reply categories need none.
--
-- Idempotent and forward-only; no earlier migration file is touched.

INSERT INTO awcms_email_worker_categories (category) VALUES
  ('derived.commerce_campaign')
ON CONFLICT (category) DO NOTHING;
