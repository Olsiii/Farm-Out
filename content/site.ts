/**
 * Site-wide settings. Every `[PLACEHOLDER]` here must be confirmed by the client
 * before launch (see docs/placeholders.md).
 */
export const site = {
  name: "Farm Out",
  tagline: "People beyond borders.",
  /** [PLACEHOLDER: domain] — used for canonical URLs and Open Graph. */
  url: "https://farmout.example",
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
