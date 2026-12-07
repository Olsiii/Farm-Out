# Open placeholders (for the client)

Everything below is visible on the site as `[PLACEHOLDER …]` or a placeholder link, and must be confirmed before launch.

## Site settings — `content/site.ts`
- Domain: set `NEXT_PUBLIC_SITE_URL` in Vercel once connected; update the `hello@[YOUR-DOMAIN]` email in `content/site.ts`
- Calendly / book-a-call URL (`bookingUrl`)
- LinkedIn URL, Instagram URL

## Copy
- Process timeline: "Most teams go live within a few weeks." — `content/process.ts`
- Reply time: "We reply within one working day" — `content/contact.ts` (also used in the success message)
- Service detail pages: longer body text for each service, and the short item descriptions (drafted from the approved one-liners) — `content/services.ts`
- Careers: intro line and the three "why work here" items (drafted from approved copy) — `content/careers.ts`
- Careers: real open roles (title, type, location, apply email) — `content/careers.ts`
- Privacy policy: full copy and "last updated" date — `content/privacy.ts`
- Terms page: does not exist yet; the footer "Terms" link points to `/privacy`

## Photos
- Hero band: "the Prishtina team at work, green duotone"
- Services: "agent on a call"
- Careers hero: "the team in the Prishtina office"

## Not built (optional)
- Logo intro: `farmout-logo-animation-dark.mp4` plays as the first-visit intro (once per session, ~2s, skippable)
- German translation (all copy lives in `content/` ready for it)
