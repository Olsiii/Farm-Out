/**
 * Site-wide settings. Every `[PLACEHOLDER]` here must be confirmed by the client
 * before launch (see docs/placeholders.md).
 */
function siteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");
  const vercel = process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}

export const site = {
  name: "Farm Out",
  tagline: "People beyond borders.",
  /**
   * Public site URL for canonical links, sitemap and Open Graph.
   * Set NEXT_PUBLIC_SITE_URL in Vercel once the domain is connected
   * ([PLACEHOLDER: domain]); until then it falls back to the Vercel
   * production URL, and to localhost in development. Not a secret.
   */
  url: siteUrl(),
  domainLabel: "[YOUR-DOMAIN]",
  email: "hello@[YOUR-DOMAIN]",
  /** [PLACEHOLDER: Calendly URL] */
  bookingUrl: "#book-a-call",
  /** [PLACEHOLDER: LinkedIn URL] */
  linkedinUrl: "#linkedin",
  /** [PLACEHOLDER: Instagram URL] */
  instagramUrl: "#instagram",
  location: "Prishtina, Kosovo",
  copyright: "© 2026 Farm Out · People beyond borders",
  description:
    "Farm Out builds and manages dedicated customer support and sales teams in Prishtina for companies in the UK, DACH and the US.",
} as const;
