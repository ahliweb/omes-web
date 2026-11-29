/**
 * The `derived.commerce_*` e-mail categories the `commerce` module owns, as
 * pure constants (ADR-0164).
 *
 * They live in `domain/` rather than beside the code that enqueues each mail
 * because the module descriptor (`../module.ts`) must declare them in
 * `emailTemplateCategories`: a declaration is what makes the category known to
 * `email:dispatch` and the other processes, which a call to
 * `registerDerivedEmailTemplateCategory` at import time never did (that call is
 * process-local, and `extension-points:check` refuses it). Importing the
 * application files from the descriptor would pull the whole directory layer
 * into module registration, so the constants are here and those files re-export
 * them under their existing names.
 */

/** Customer e-mail OTP; `template_key` doubles as the category. */
export const CUSTOMER_OTP_TEMPLATE_KEY = "derived.commerce_customer_otp";

/** The only variables the OTP template may interpolate. */
export const CUSTOMER_OTP_TEMPLATE_VARIABLES = [
  "code",
  "expiresInMinutes",
  "storeName"
] as const;

/** Reply notification for a storefront conversation. */
export const CONVERSATION_REPLY_TEMPLATE_KEY =
  "derived.commerce_conversation_reply";

/** The only variables the reply template may interpolate. */
export const CONVERSATION_REPLY_TEMPLATE_VARIABLES = [
  "name",
  "subject",
  "storeName",
  "link"
] as const;

/** Pass-through shell for a campaign: subject and body ARE the variables. */
export const CAMPAIGN_EMAIL_TEMPLATE_KEY = "derived.commerce_campaign";
export const CAMPAIGN_EMAIL_TEMPLATE_VARIABLES = ["subject", "body"] as const;
