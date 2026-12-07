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
`SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `QUOTE_TO_EMAIL`, `MAIL_FROM`
