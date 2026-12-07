# Farm Out Website: Next.js Build Prompt

**PROJECT NAME:** Farm Out website  **CLIENT:** Farm Out (customer support outsourcing, Prishtina)

This follows the Trekuartista project starter prompt. Discovery is **already answered** below, so do not ask the discovery questions again. Read this whole document, then build in the four milestones at the end, in order, and confirm each one is done before moving on. Where something is marked `[PLACEHOLDER]`, leave it visibly as a placeholder and list it at the end of each milestone. Do not invent facts, numbers, client names or testimonials.

---

## 1. Discovery (answered)

**Client / brand**
- Farm Out is a new customer support outsourcing company based in Prishtina, Kosovo. It hires, trains and manages dedicated support and sales agents who work for one client each, inside that client's tools and in that client's brand voice.
- Audience: small and mid-sized companies in the UK, Germany, Switzerland, Austria and the US that need roughly 2–15 agents. English- and German-speaking markets.
- Tone: calm, warm, dependable, corporate but human. "A partner you trust with your own customers, not a call-centre vendor." Short sentences, specifics over adjectives, no hype, no emoji, no exclamation marks.
- Tagline: **People beyond borders.** Campaign line (hero): **Global talent. Real impact.** Careers line: **Local talent. Global opportunities.**
- Design references: oci.madebybuzzworthy.com (main reference), techspeed.com and odinaut.com (secondary). The full design is already done (see section 3). Build that design, do not redesign it.

**Pages**
- `/` Home
- `/services`: list page for the 3 services, plus a detail page for each: `/services/[slug]` (component `SinglePageOfService`)
  - `customer-support`, `technical-helpdesk`, `sales-support`
- `/careers`: careers page with an "open roles" list (static for now, `[PLACEHOLDER]` roles)
- `/contact`: "Get a quote" page with the quote form (+ embedded map, per house convention)
- `/privacy`: simple privacy policy page `[PLACEHOLDER copy]`
- English only for launch. Structure copy so German can be added later (keep all copy in `content/` files, not hard-coded across components).
- Content is developer-maintained. **No admin panel / CMS** for launch.

**Visual assets** (copy into the repo from `~/Desktop/Hustle/Farm out/`)
- Logos: `Brand Guide/Logo Set/SVG/` → copy to `public/brand/`. Use:
  - Header: `farmout-logo-horizontal-reversed.svg` (sits on a deep green box)
  - Footer / big mark: `farmout-icon-reversed.svg`
  - Light grounds: `farmout-logo-horizontal-color.svg`
  - Favicon / app icon: `farmout-app-icon.svg`
  - Strip the `<metadata>` block from each SVG when copying. Inline the mark as a React component (`components/brand/Mark.tsx`) so its two leaf colours can be set by props; the logo wordmark is artwork, never retype "Farm Out" in a font to fake it.
- Logo animation videos: `Logo Animations/farmout-logo-animation-dark.mp4` / `-light.mp4` (optional first-load intro, once per session).
- Photos: **none yet**. Use the dotted "halftone" placeholder blocks described below with a visible label like `[Photo: the Prishtina team at work]`. Real team/office photos come later, warm and slightly muted, under a green-900 overlay when text sits on them. No stock call-centre photos (headsets, forced smiles, globes, handshakes).
- Fonts: **Lora** (display serif) and **Plus Jakarta Sans** (everything else). Both are on Google Fonts, so load them with `next/font/google`.

**Technical**
- Marketing site only. No accounts, no login, no database for launch.
- Contact/quote form → email via **nodemailer** (SMTP credentials in `.env.local`). No database.
- Image storage: local `public/` (static assets only).
- Domain: bought, `[PLACEHOLDER: domain]`. Deploy on Vercel.
- Contact email: `hello@[PLACEHOLDER: domain]`. Book-a-call link: `[PLACEHOLDER: Calendly URL]`.

**Security**
- Only personal data collected: name, work email, company, country, free-text message on the quote form, plus email for newsletter. GDPR applies (EU/UK/CH clients): add a short consent line under the form linking to `/privacy`; do not store submissions anywhere except the email that gets sent.

---

## 2. Stack & conventions (house defaults, unchanged)

- Next.js App Router, TypeScript only, Tailwind CSS (`@tailwindcss/postcss`), ESLint (`eslint-config-next`).
- **Project folder:** `~/Desktop/Hustle/farm-out-website` (this prompt file sits in it). Brand files live next door in `~/Desktop/Hustle/Farm out/`. create-next-app refuses a folder with unknown files in it, so: move this file out temporarily, scaffold into the folder, then put it back as `docs/build-prompt.md`:
  ```bash
  cd ~/Desktop/Hustle/farm-out-website
  mv farm-out-nextjs-build-prompt.md /tmp/
  npx create-next-app@latest . --typescript --tailwind --eslint --app --no-src-dir --import-alias "@/*"
  mkdir -p docs && mv /tmp/farm-out-nextjs-build-prompt.md docs/build-prompt.md
  ```
- Animation: **Framer Motion + react-intersection-observer**. No GSAP.
- Icons: **react-icons**, using the Lucide set only (`react-icons/lu`) at stroke width 1.5. No other icon set, no emoji, no filled icons.
- Email: nodemailer.
- Structure:
  - Homepage = stacked full-width sections composed in `components/pages/HomePage.tsx`; `app/page.tsx` only renders it.
  - Hero section component is named **`Banner`**.
  - Shared `Header` and `Footer` wrap every page (in `app/layout.tsx`).
  - Floating **`ScrollToTopButton`** on every page.
  - Intro section on home = **`AboutUsOnHomePage`**.
  - Services list + **`SinglePageOfService`** detail pattern.
  - Contact = `ContactForm` + `Map` component (embed Prishtina, Kosovo; a static Google Maps embed is fine).
- Metadata (title + description) filled in for every page, plus Open Graph image. No "Create Next App" leftovers.
- Secrets only in `.env.local`, required with no fallback values.

---

## 3. Design spec (build exactly this)

### 3.1 Tokens

Put these in Tailwind v4 `@theme` in `app/globals.css`:

| Token | Hex | Use |
|---|---|---|
| `green-900` | `#122423` | Deep Green: primary. Text on sand, dark bands, primary buttons, footer |
| `green-800` | `#1B3331` | Raised surfaces / dividers / tone-on-tone mark watermark on green-900. Never text |
| `sage-300` | `#A3AFA2` | Muted text on green |
| `sage-500` | `#869485` | Sage: accent. Lower leaf, rules, "For talent" card ground. **Never text on sand** (fails contrast) |
| `sage-700` | `#5E6C5D` | Muted text on sand (eyebrows, captions, second half of headlines) |
| `sand-100` | `#F5F2ED` | Default page ground; text on green |
| `sand-200` | `#E9E5DD` | Alternate section ground, hairlines on sand |
| `white` | `#FFFFFF` | Only for form fields and the process cards |

Rules: no gradients, no drop shadows, no glows, no other hues. Separate things with space, ground colour or a 1px rule.

**Type**
- Display (Lora 400, sentence case, tight tracking `-0.02em`): hero `clamp(64px, 10.4vw, 156px)` / line-height 0.98; section giants `clamp(72px, 11vw, 168px)` / 0.92; section headings `clamp(36px, 4vw, 56px)`; card titles 26–44px.
- Body: Plus Jakarta Sans 400, 15–20px, line-height 1.55–1.65.
- **Eyebrow / label** (used everywhere, OCI-style): Plus Jakarta Sans 600, 11–12px, uppercase, letter-spacing `0.16em`, colour `sage-700` on sand / `sage-300` on green. Prefix section eyebrows with numbers: `01 — Who we are`, `02 — Services`, `03 — How it works`.
- Never put two serif sizes next to each other or set a serif paragraph.

**Shapes**
- Buttons: pills (`rounded-full`), 16px × 28px padding, 15px/600, min height 48px. Primary = green-900 fill + sand text (on sand) or sand fill + green text (on green). Secondary = transparent with 1px border.
- Cards / hero box: `rounded-xl` (12px). Header blocks, inputs and the big "View all services" bar: `rounded` (4px).
- Thin 1px vertical and horizontal rules are a core part of the look (OCI grid lines): green-900 rules on sand for section tops, `green-800` rules on green, `sand-200` rules between columns.
- Focus: 2px solid ring, 2px offset (green-900 on sand, sage-300/sage-500 on green). Never remove it.
- **Halftone placeholder** utility (stands in for OCI's dithered duotone photos until real photos exist):
  ```css
  .halftone      { background-color:#1B3331; background-image:radial-gradient(#869485 1.1px,transparent 1.3px); background-size:7px 7px; }
  .halftone-sand { background-color:#E9E5DD; background-image:radial-gradient(#A3AFA2 1.1px,transparent 1.3px); background-size:7px 7px; }
  ```
  When real photos arrive, render them as a green duotone (CSS `filter`/`mix-blend-mode` over green-900, or pre-processed images) so they keep this feel.

Layout: max content width 1408px with 16px page padding (the whole site has a 16px "frame" around the big coloured boxes, like OCI and Odinaut). Sections separated by ~112–128px on desktop, ~80px on mobile.

### 3.2 Header (`Header`): sticky, floats over content

- Sticky at top, 16px inset, `pointer-events: none` on the bar with `auto` on its two children, so it floats over the hero.
- **Left:** green-900 box (4px radius, 16px × 24px padding) holding the reversed horizontal logo at 28px tall, links to `/`.
- **Right:** a joined button pair (OCI style):
  - `MENU` sand-100 button (uppercase 12px label, min-height 56px). Opens the full-menu overlay; label switches to `CLOSE`.
  - `GET A QUOTE →` green-900 block with sand text + arrow icon, links to `/contact`.
- **Menu overlay:** fixed, full screen, green-900 at 72% opacity backdrop; a sand panel (max 560px wide, 4px radius) slides/fades in on the right, top-offset under the header. Inside: big Lora 52px links: Home, Services, How it works (`/#process`), Careers, Contact. Bottom row with a hairline above: `COMPANY` eyebrow + email, LinkedIn, "Prishtina, Kosovo". Close on link click, on backdrop click and on `Esc`; trap focus while open; `aria-expanded` on the MENU button.
- Mobile: same pattern; the GET A QUOTE block collapses to just the arrow icon (keep `aria-label="Get a quote"`).

### 3.3 Home: sections in order

**1. `Banner` (hero)**: green-900 rounded box inside the 16px frame (Odinaut-style rounded hero, OCI colour block)
- Top padding clears the floating header (~136px).
- Huge tone-on-tone mark (green-800 both leaves) absolutely positioned, cropped off the right edge, `clamp(320px, 46vw, 680px)` wide.
- A 3-column label row with 1px green-800 rules (top + between columns), eyebrow style, sage-300: `CUSTOMER SUPPORT OUTSOURCING` | `PRISHTINA, KOSOVO · CET` | `ENGLISH · GERMAN`.
- H1, two lines, each in its own overflow-hidden mask: **"Global talent."** (sand) / **"Real impact."** (sage-500).
- Row under it (wraps on mobile): paragraph (20px, sage-300, max 520px): *"We build and manage dedicated customer support and sales teams in Prishtina for companies in the UK, DACH and the US. Your customers only hear your brand."* and two buttons: `Get a quote →` (sand pill) and `Book a call` (outlined pill).
- Full-bleed bottom band inside the box, 300px tall, `.halftone`, with a label chip bottom-left: `[Photo: the Prishtina team at work, green duotone]`.

**2. `AboutUsOnHomePage`**: sand ground
- Two-column row: left eyebrow `01 — WHO WE ARE`; right a large sans statement `clamp(28px, 3.4vw, 48px)`, line-height 1.22. First sentence in green-900, the rest in sage-700:
  *"Farm Out is a customer support partner from Prishtina."* / *"We hire, train and manage agents who work only for you, in your tools and in your tone. You get a full team without the cost of building one at home."*
- 96px below: 3-column strip with a 1px green-900 top rule and sand-200 vertical rules between columns. Each column: Lora 26px title + 15px sage-700 text:
  - **Dedicated agents**: Each agent works for one client. They learn your product and stay with it.
  - **Your brand, your tools**: Zendesk, Intercom, HubSpot or your own system. Your customers never see us.
  - **Central European time**: Working hours that overlap the UK, DACH and the US East Coast.

**3. `ServicesOnHomePage`** (`id="services"`): sand-200 ground (OCI "Our Services" split)
- Two columns divided by a 1px green-900 vertical rule.
- **Left:** eyebrow `02 — SERVICES`, then giant Lora two-line heading **"Our"** / **"services."** (second line sage-700). Below, a 340px-tall `.halftone-sand` photo placeholder (max 420px wide) labelled `[Photo: agent on a call]`.
- **Right:** accordion of the 3 services, pushed to the bottom of the column. Each row: 1px green-900 top rule, button with small number (`01`) + Lora `clamp(30px, 3vw, 44px)` title, and a `+` on the right that rotates 90° on hover and becomes `−` when open. One open at a time; the first is open by default. Open panel (indented ~40px): paragraph (17px) + `[ LEARN MORE → ]` link to the service page on the left, and a list of 4 items with arrow icons and sage-300 hairlines on the right.
  - **Customer Support**: "Phone, email and chat support in English and German, answered in your brand's voice and inside your own tools." Items: Inbound calls · Email and tickets · Live chat · Orders, returns and accounts
  - **Technical Helpdesk**: "First- and second-line help for your software or devices, with clean hand-offs to your engineers when it matters." Items: Tier 1 and tier 2 support · Onboarding help · Troubleshooting · Ticket triage
  - **Sales Support**: "Agents who qualify leads, book meetings and look after the customers you already have." Items: Lead qualification · Appointment setting · Follow-ups · Renewals and upsell
- Under the list: a full-width green-900 bar (4px radius, 26px padding) `VIEW ALL SERVICES` → `/services`.
- Accessibility: real `<button>` with `aria-expanded` / `aria-controls`; animate height with Framer Motion `AnimatePresence`.

**4. `ProcessOnHomePage`** (`id="process"`): sand ground (OCI "Here at every step" tilted cards)
- 1px green-900 top rule across the section.
- **Left column** (sand-200 vertical rule on its right): eyebrow `03 — HOW IT WORKS`; then **sticky** (top ~120px) giant Lora heading **"Here at / every step."** + paragraph (16px, sage-700, max 380px): *"From the first call to a team that knows your product. Most teams go live within a few weeks. [PLACEHOLDER: confirm timeline]"*
- **Right column:** a 1px green-900 vertical line down the centre, with 4 white cards (max 480px wide, 28px padding, no radius, no shadow) stacked over it with 56px gaps, each slightly rotated: −3°, 2.5°, −2°, 3°. Card: Lora 34px title left + Lora number right (sage-700), green-900 rule under, then the body in 13px/600 uppercase with 0.08em tracking.
  - 01 **Discovery**: A short call about your customers, volumes, languages and hours.
  - 02 **Hiring**: We recruit and screen agents for your role. You meet the shortlist.
  - 03 **Training**: Your product, your tools, your tone. Learned before day one.
  - 04 **Go live**: Your team starts answering. A team lead reports to you every week.
- Hover: the card straightens to 0° and lifts 4px.

**5. `WhyFarmOut`**: green-900 band (TechSpeed "Why we're different" card)
- One card, 12px radius, max 1280px, two parts in a row:
  - **Main (sand-100):** H2 Lora `clamp(36px,4vw,56px)` *"Why companies farm out to Prishtina."* Below, a row: left paragraph (17px) *"Kosovo has one of the youngest workforces in Europe, and many people speak fluent English and German. We hire the best of them and give them a career, not a shift."* + `Book a call →` primary pill; right a checklist with sage-300 hairlines and check icons, bold lead + sage-700 rest:
    - **English and German speakers.** Fluent agents for UK, DACH and US customers.
    - **Central European time.** Your business hours are our business hours.
    - **Dedicated to you.** Your brand, your tools, your team.
    - **Lower cost.** A full team for less than hiring at home.
    - **One point of contact.** A team lead and a weekly report.
  - **Side strip (sage-500, ~160–220px wide):** the mark (top leaf green-900, lower leaf sage-300) at ~220px, cropped off the bottom edge. On mobile the strip goes under the card at 200px tall.

**6. `SplitCta`** (`id="careers"` anchor): sand ground (Odinaut's two audience cards)
- Two equal cards, 16px gap, 12px radius, min-height 340px, 48px padding, whole card is a link:
  - **For companies** (green-800 ground, sand text): eyebrow `FOR COMPANIES`, Lora heading *"Build your support team in Prishtina."*, bottom `Get a quote` + 44px circle arrow → `/contact`.
  - **For talent** (sage-500 ground, green-900 text): eyebrow `FOR TALENT`, Lora heading *"Local talent. Global opportunities."*, bottom `See open roles` + circle arrow → `/careers`.

### 3.4 Footer (`Footer`): green-900 (OCI big-mark footer)
- Left half: the mark in brand colours (sand top leaf, sage lower leaf) at `clamp(180px, 22vw, 320px)`, and at the bottom the eyebrow `© 2026 FARM OUT · PEOPLE BEYOND BORDERS`.
- Right half: a 2×2 grid divided by 1px green-800 rules (OCI column lines), labels in 13px/600 uppercase:
  - Links: Services · How it works · Careers · Contact
  - LinkedIn · Instagram · `hello@[domain]` (normal case)
  - `PRISHTINA, KOSOVO` (sage-300)
  - Newsletter: label `STAY IN TOUCH`, email input + arrow submit button inside a 1px sage-300 bordered box. (Wire to the same nodemailer route with `type: "newsletter"` for now.)
- Bottom bar under a green-800 rule: `PRIVACY POLICY · TERMS` left, `ENGLISH · DEUTSCH` right (Deutsch disabled / "coming soon" for now).

### 3.5 Contact page (`/contact`): "Get a quote"
- Two columns under a 1px green-900 top rule; sand-200 vertical rule between.
- **Left:** eyebrow `GET A QUOTE`, giant Lora H1 with the same masked rise: **"Let's build"** / **"your team."** (second line sage-700); paragraph *"Tell us a little about your customers and the support you need. We reply within one working day with a proposal for your team. [PLACEHOLDER: confirm reply time]"*; a "What happens next" numbered list (Lora numbers in sage-700, hairlines): 01 We read your request and reply by email. 02 A 30-minute call to understand your volumes and hours. 03 A written proposal with your team and monthly price. Then two small blocks: Email (mailto) and "Prefer to talk? Book a 30-minute call →" (Calendly placeholder). Then the `Map` (Prishtina), 4px radius, greyscale/sepia filter so it sits in the palette.
- **Right (`ContactForm`):**
  - 2×2 grid: Your name · Work email · Company · Where are your customers? (select: United Kingdom, Germany, Switzerland, Austria, United States, Somewhere else)
  - "What do you need?": multi-select pill toggles: Customer Support · Technical Helpdesk · Sales Support · Not sure yet (`aria-pressed`; selected = green-900 fill)
  - "Languages": English · German pill toggles
  - "How many agents?": 4-segment single select (1–2 · 3–5 · 6–15 · 15+), Lora 20px numbers, 1px green-900 border with dividers
  - Textarea "Anything else we should know? (Optional)", placeholder "Volumes, opening hours, tools you use"
  - Footer row: consent line (13px sage-700) linking to `/privacy` + `Send request →` primary pill.
  - Inputs: white, 1px sage-700 border, 4px radius, 14×16px padding, visible labels (never placeholder-only).
  - Success state replaces the form: green-900 box (12px radius) with the mark, eyebrow `SENT`, Lora 44px *"Thank you. We'll be in touch within one working day."* and a `Send another request` outline pill.
  - Error states: use words + an icon ("Please check this field"), not red/green colour alone.
- Pre-select the service when arriving from a service page: `/contact?service=technical-helpdesk`.

### 3.6 Services, service detail, careers, privacy
Not designed yet. Build them in the **same system** (sand ground, 1px rules, eyebrow labels, giant Lora headings with masked rise, halftone placeholders):
- `/services`: the giant "Our services." heading + the 3 services as large rows (number, Lora title, one-line description, arrow), each linking to its detail page.
- `SinglePageOfService`: Banner-style green box with the service name, the description, the 4 items expanded into short blocks, a "How it works" mini version of the 4 steps, and the green "For companies" CTA card. Content from `content/services.ts` (`slug`, `title`, `short`, `body`, `items[]`). Use `generateStaticParams`.
- `/careers`: hero "Local talent. Global opportunities." on sage-500 with green-900 text; why-work-here 3-column strip; open roles as ruled rows `[PLACEHOLDER roles]` with `Apply →` mailto links.
- `/privacy`: plain text page, `[PLACEHOLDER copy]`.

### 3.7 Motion (Framer Motion + react-intersection-observer)
Quiet, brand-safe motion: fades and short slides, 300–1000ms, ease-out `[0.2, 0.7, 0.2, 1]`. **No** bouncing, parallax or looping. Respect `prefers-reduced-motion` (`useReducedMotion`: render final states instantly).
1. **Masked line rise** (`components/motion/MaskedLines.tsx`): each headline line sits in an `overflow-hidden` span and its inner span animates `y: "108%" → 0`, 1s, 0.12s stagger. On load for the hero H1 and contact H1; **on scroll into view** (`triggerOnce`, threshold ~0.3) for "Our services.", "Here at every step." and "Why companies farm out to Prishtina."
2. **Fade-up** (`components/motion/FadeUp.tsx`): `opacity 0→1, y 16→0`, 0.6s; hero paragraph/buttons (0.5s delay), section eyebrows, column strips, cards.
3. **Intro word reveal** (Odinaut): in `AboutUsOnHomePage`, split the statement into words; drive each word's colour from sage-300 to its final colour using `useScroll` + `useTransform` over the section's scroll progress (sentence one ends green-900, the rest ends sage-700).
4. **Process cards**: each fades up and settles from `rotate(0)` to its tilt as it enters view, 0.1s stagger; hover straightens + lifts 4px.
5. **Accordion**: height + opacity with `AnimatePresence`; `+` rotates on hover.
6. **Menu overlay**: backdrop fade, panel `opacity 0→1, y 16→0`.
7. Optional first-visit intro: play `farmout-logo-animation-dark.mp4` full-screen on green-900 for ~2s, once per session (`sessionStorage`), skippable, skipped entirely with reduced motion.

### 3.8 Responsive
- Breakpoints: build mobile-first; key layouts switch at `md` (768) and `lg` (1024).
- Two-column sections stack (left column first). Vertical rules become horizontal rules when stacked.
- Process: on mobile, drop the centre line and the rotation to ±1.5°, cards full width.
- Hero label row: stacks to one column, rules between rows.
- Touch targets ≥ 44px everywhere. Test at 375, 768, 1024, 1440.

---

## 4. Project milestones

### Milestone 1: Frontend
- [ ] Scaffold (create-next-app, TS, Tailwind v4, ESLint); tokens in `globals.css`; Lora + Plus Jakarta Sans via `next/font/google`
- [ ] Brand assets copied to `public/brand/` (metadata stripped); `Mark` + `Logo` components
- [ ] `Header` (with menu overlay) + `Footer` + `ScrollToTopButton` (green-900 circle, arrow-up icon, appears after 600px scroll)
- [ ] Home: `Banner`, `AboutUsOnHomePage`, `ServicesOnHomePage`, `ProcessOnHomePage`, `WhyFarmOut`, `SplitCta`, composed in `components/pages/HomePage.tsx`
- [ ] `/contact` (form UI + success state + `Map`), `/services`, `SinglePageOfService` ×3, `/careers`, `/privacy`
- [ ] All copy in `content/*.ts` (services, process steps, reasons, nav)
- [ ] Motion pass (section 3.7) + reduced-motion check
- [ ] Responsive pass (section 3.8)
- [ ] Metadata + OG image per page; favicon from `farmout-app-icon.svg`

### Milestone 2: Backend
- [ ] `app/api/quote/route.ts`: validate with **zod** on the server (required: name, email, company, country; arrays limited to the known options; message ≤ 2000 chars), then send via nodemailer to `QUOTE_TO_EMAIL`, with a plain-text + HTML email listing every field
- [ ] Same route (or `app/api/newsletter/route.ts`) for the footer email
- [ ] Honeypot field + basic rate limiting per IP (e.g. 5 requests / 10 min) on both routes
- [ ] Generic error messages only; log details server-side
- [ ] Env vars, required with no fallbacks: `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `QUOTE_TO_EMAIL`, `MAIL_FROM`
- [ ] Wire `ContactForm` to the route: loading state on the button, success state, field errors in words

### Milestone 3: Database
- **Skipped for launch:** marketing site, no stored data. (If careers applications or a CMS are added later, revisit: Supabase recommended.)

### Milestone 4: Launch
- [ ] `npm run build` and `npm run lint` clean; `npm audit` with high/critical fixed
- [ ] Lighthouse: accessibility ≥ 95, performance ≥ 90 on mobile
- [ ] Check contrast: no sage-500 text on sand anywhere
- [ ] `.gitignore` covers `.env*`, `.next`, `node_modules`, `.vercel`
- [ ] Deploy to Vercel, connect `[PLACEHOLDER: domain]`, set env vars in Vercel, send a real test quote
- [ ] List every remaining `[PLACEHOLDER]` for the client
