/**
 * Single flight on the `commerce` admin forms that used to bind their own
 * `submit` listener (omes-web; the upstream audit, Issue #1224, would not let
 * them stay). The helper's behaviour — a second submit while the handler is
 * pending sends nothing — is proved in `admin-single-flight.test.ts`; this
 * file proves these pages go THROUGH the helper, and that the point-of-sale
 * sale cannot be posted twice by a double submit.
 */
import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const read = (file: string) => readFileSync(path.join(ROOT, file), "utf8");

/** The text of the `onSubmit("<id>", ...)` call, up to the next top-level `});`. */
function handlerOf(source: string, formId: string): string {
  const start = source.indexOf(`onSubmit("${formId}"`);

  expect(start).toBeGreaterThan(-1);

  const end = source.indexOf("\n  });", start);

  expect(end).toBeGreaterThan(start);

  return source.slice(start, end);
}

describe("commerce POS checkout", () => {
  const source = read("src/pages/admin/commerce-pos.astro");
  const handler = handlerOf(source, "pos-checkout-form");

  test("binds through onSubmit, never its own submit listener", () => {
    expect(source).not.toMatch(/addEventListener\(\s*["']submit["']/);
    expect(source).toMatch(
      /import\s*\{[^}]*\bonSubmit\b[^}]*\}\s*from\s*"\.\.\/\.\.\/lib\/ui\/admin-form-client"/
    );
  });

  test("posts the sale exactly once per submission, inside the guarded handler", () => {
    expect(handler.match(/\/api\/v1\/commerce\/pos\/orders/g)?.length).toBe(1);
    expect(source.match(/\/api\/v1\/commerce\/pos\/orders/g)?.length).toBe(1);
  });

  test("mints a fresh Idempotency-Key per submission, inside the handler", () => {
    expect(handler).toContain("crypto.randomUUID()");
    expect(handler).toContain('"Idempotency-Key"');
    expect(source.match(/crypto\.randomUUID\(\)/g)?.length).toBe(1);
  });

  test("keeps the busy label on the submit button through lockElement", () => {
    expect(handler).toContain("lockElement(submit");
  });
});

describe("commerce settings forms", () => {
  const source = read("src/pages/admin/commerce-settings.astro");

  test("neither form attaches its own submit listener", () => {
    expect(source).not.toMatch(/addEventListener\(\s*["']submit["']/);
  });

  for (const [formId, endpoint] of [
    ["store-settings-form", "/api/v1/commerce/store-settings"],
    ["commerce-features-form", "/api/v1/tenant/modules/commerce/settings"]
  ] as const) {
    test(`${formId} binds through onSubmit and sends its request once`, () => {
      const handler = handlerOf(source, formId);

      expect(handler.match(new RegExp(endpoint, "g"))?.length).toBe(1);
      expect(handler).toContain("lockElement(");
      expect(handler).toContain("unlock()");
    });
  }
});
