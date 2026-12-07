import "server-only";

const REQUIRED = ["SMTP_HOST", "SMTP_PORT", "SMTP_USER", "SMTP_PASS", "QUOTE_TO_EMAIL", "MAIL_FROM"] as const;
type EnvKey = (typeof REQUIRED)[number];

/** Reads required mail env vars. Throws (no fallbacks) if any is missing. */
export function mailEnv(): Record<EnvKey, string> {
  const missing = REQUIRED.filter((k) => !process.env[k]);
  if (missing.length) throw new Error(`Missing required env vars: ${missing.join(", ")}`);
  return Object.fromEntries(REQUIRED.map((k) => [k, process.env[k] as string])) as Record<EnvKey, string>;
}
