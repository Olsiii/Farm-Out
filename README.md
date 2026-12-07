# Farm Out website

Marketing site for Farm Out (customer support outsourcing, Prishtina). Next.js App Router, TypeScript, Tailwind v4, Framer Motion, nodemailer.

Build spec: `docs/build-prompt.md`. Open placeholders: `docs/placeholders.md`.

## Develop

```bash
cp .env.example .env.local   # fill in SMTP settings (all required, no fallbacks)
npm install
npm run dev
```

## Structure
- `content/` — all copy (services, process, home, contact, careers, privacy, nav, site settings)
- `components/pages/HomePage.tsx` — home sections composed in order; `app/page.tsx` only renders it
- `components/home/` — `Banner`, `AboutUsOnHomePage`, `ServicesOnHomePage`, `ProcessOnHomePage`, `WhyFarmOut`, `SplitCta`
- `components/pages/SinglePageOfService.tsx` — service detail pages (`/services/[slug]`)
- `components/contact/` — `ContactForm`, `Map`
- `components/layout/` — `Header` (menu overlay), `Footer`, `ScrollToTopButton`
- `components/motion/` — OCI-style motion (Framer Motion + Lenis):
  - `SmoothScroll` (Lenis), `PinnedSection` (hero pins, page slides over it)
  - `MaskedLines` (letter-by-letter headline rise), `RevealText` (word rise), `ScrambleText` (label decode)
  - `DrawLine` (grid rules draw in), `PixelReveal` (blocky image reveal), `StepTransition` (staircase between colour sections)
  - `ParallaxMark`, `AnimatedMark`, `FadeUp`; `components/layout/Preloader.tsx` (once per session)
  - Everything respects `prefers-reduced-motion`
- `app/api/quote`, `app/api/newsletter` — zod validation, honeypot, per-IP rate limit (5 / 10 min), email via nodemailer

## Env vars
| Name | Required | Notes |
|---|---|---|
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` | yes | SMTP account that sends the form emails (port 465 = SSL, 587 = STARTTLS) |
| `QUOTE_TO_EMAIL` | yes | Inbox that receives quote requests and newsletter sign-ups |
| `MAIL_FROM` | yes | Sender, e.g. `Farm Out <hello@your-domain>` (must be allowed by the SMTP provider) |
| `NEXT_PUBLIC_SITE_URL` | after domain | e.g. `https://farmout.com`; falls back to the Vercel production URL |

The site builds and runs without the SMTP vars; only the two forms need them (they show a generic error until set).

## Deploy on Vercel
1. vercel.com → **Add New… → Project** → import `Olsiii/Farm-Out`. Framework is detected as Next.js; keep the default build settings.
2. **Settings → Environment Variables**: add the SMTP vars, `QUOTE_TO_EMAIL` and `MAIL_FROM` (Production + Preview).
3. Deploy. Every push to `main` redeploys production; other branches get preview URLs (previews are `noindex` via `robots.txt`).
4. **Settings → Domains**: connect the domain, then set `NEXT_PUBLIC_SITE_URL` to it and redeploy.
5. Send a real test quote and a newsletter sign-up from the live site.

Notes: Node ≥ 20.9 (`engines`). Security headers are set in `next.config.ts`. The form rate limit is in-memory per server instance (fine for launch; move to a shared store such as Upstash if abuse appears).
