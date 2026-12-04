# mendalto — Website PRD

Dec 4, 2026 · @Abhijeet

This PRD specifies v1.0 of mendalto.com: a single-page, scroll-narrative marketing site whose only job is to turn a qualified visitor into a submitted brief within one visit.

| Field | Value |
| --- | --- |
| Product | mendalto marketing website, v1.0 |
| Document type | Product Requirements Document (handoff to design + engineering) |
| Status | Draft for review |
| Scope in | One long-scroll home page (6 story sections + footer), legal pages, 404, thank-you state |
| Scope out (v1) | Blog, case-study CMS, client portal, live chat, active social channels |
| Brand source of truth | Concept A · Rising Thread asset pack (logos, marks, app icon, favicon, palette) |
| Primary conversion | Contact form submission ("Start a brief") |

**Non-negotiable brand rules** (apply to every screen, every string, every asset):

- The name has two accepted forms, always one word: **mendalto** (lowercase: the logo wordmark, URLs, handles, email addresses) and **Mendalto** (capital M: running text, sentence starts, headlines, page titles). Never split or camel-case it ("mend alto", "MendAlto"). Use one form consistently within a single headline or paragraph.
- In the wordmark, "mend" is Ink (#15203B) on light or Paper (#F5F3EE) on dark; "alto" is Sunrise (#E8692A) on light and Glow (#F2A93B) on dark. In running body copy the name is set in one colour.
- Two approved brand lines, each set exactly as written:
  - **Mended, elevated.** The primary tagline, used in the logo lockups as supplied.
  - **Mendalto: Mended, Elevated!** The brand line for marketing moments: hero, footer, social and Open Graph images, email signatures. Keep its capitals, colon and exclamation mark; never mix punctuation between the two lines (e.g. not "Mended, Elevated.").
- Logo files are used as supplied; never redraw, recolour outside the palette, stretch or add effects.

## 1. Executive Summary

The site must make a stressed decision-maker feel, within 10 seconds, that mendalto can untangle their problem, and must get them to send a brief within one visit.

### Vision

mendalto is a premium B2B problem-solving firm: clients bring a stuck process, system or operation; mendalto diagnoses it, fixes the core issue and sets it up to scale. The website is the first proof of that capability. It should feel like an elite consultancy's rigour (structured argument, restraint, evidence) delivered with a product company's craft (precise motion, fast loading, flawless detail): McKinsey's clarity, Stripe's polish.

The whole site tells one story, taken directly from the logo: **a tangle (the problem) is untied (mend) and lifted to a bright point (alto)**. The visitor scrolls through that story and arrives at the contact form already convinced.

### Business goals

1. **Generate qualified inbound briefs.** The contact form is the single primary conversion.
2. **Establish premium positioning.** Visitors must read mendalto as a high-value consultancy, not a freelancer or repair shop, which supports fixed-scope pricing.
3. **Shorten the sales cycle.** Fixed-scope packages and a clear process answer "what do I get, how long, what does it cost" before the first call.
4. **Create a brand asset.** The site should be award-calibre (Awwwards / CSS Design Awards submission quality), earning referral traffic and credibility.

### Success metrics (first 90 days after launch)

| Metric | Target | Measured with |
| --- | --- | --- |
| Visit → form-start rate | ≥ 8% | Analytics event `form_start` |
| Form-start → submit rate | ≥ 45% | `form_start` vs `form_submit` |
| Overall visit → brief conversion | ≥ 3% | `form_submit` / sessions |
| Scroll depth reaching Services | ≥ 55% of sessions | Scroll-depth event at section anchor |
| Median engaged time | ≥ 75 s | Analytics engaged time |
| Lighthouse Performance (mobile) | ≥ 90 | CI Lighthouse run on every deploy |
| Core Web Vitals (field, p75) | All "Good" | CrUX / Vercel Speed Insights |
| Accessibility | WCAG 2.2 AA, zero critical axe issues | axe-core in CI + manual audit |

Targets are starting benchmarks for a new B2B site without paid traffic; revisit after 30 days of data.

## 2. Target Audience

We are talking to people who own a business outcome, are blocked by a messy process or system, and can sign a fixed-scope engagement without a long procurement cycle.

| Persona | Who they are | The tangle they describe | What convinces them | Likely objection |
| --- | --- | --- | --- | --- |
| **The Founder** (primary) | Founder / CEO of a 10–150 person startup or SME | "We grew fast and everything runs on spreadsheets, Slack threads and one person's memory." | A clear diagnosis-first process, fixed price, speed to first result | "Can a small outside team really understand my business?" |
| **The Operator** (primary) | COO, Head of Ops, Head of Product at a scaling company | "Our workflows, tools and handoffs don't connect; we keep firefighting the same issues." | Structured method, named deliverables, evidence of rigour | "Will this create more work for my team?" |
| **The Enterprise Sponsor** (secondary) | Director / VP running a team or programme inside a large company | "One bottleneck is holding up a whole programme and internal teams are at capacity." | Professionalism, discretion, scoping clarity, clean documentation | "Is this firm credible enough to bring to my stakeholders?" |
| **The Referrer** (tertiary) | Advisor, investor or past client sending someone over | — | A site they are proud to forward; instantly legible offer | — |

### Shared psychology to design for

- **They arrive stressed.** The first screen must calm, not shout: whitespace, one confident sentence, slow deliberate motion.
- **They scan before they read.** Every section needs a headline that carries the argument alone; body copy is supporting evidence.
- **They buy certainty.** Fixed scope, fixed timeline and a visible process reduce perceived risk more than adjectives do.
- **They judge craft as a proxy for competence.** A janky animation or a broken form on mobile ends the evaluation.

### Explicitly not the audience

Consumers seeking device or home repairs, job seekers, and buyers looking for the cheapest hourly freelancer. Copy and visuals must not invite these visits (e.g. avoid "repair", "fix-it" iconography such as wrenches and hammers).

## 3. User Experience (UX) Architecture

The home page is one continuous narrative that mirrors the logo: Tangle → Mend → Alto. Every section ends with a reason to keep scrolling, and the "Start a brief" call to action is reachable from every point in one click.

&#91;embedded content: home page journey · 6 sections, 1 fast track\]

Most visitors follow the story top to bottom; decided visitors skip it through the header button, and both arrive at the same form.

### Sitemap

- `/` Home (single long-scroll narrative)
  - `#top` Hero
  - `#tangle` The Problem
  - `#mend` The Solution
  - `#alto` The Elevation
  - `#services` Services / How We Work
  - `#contact` Hire Us
  - Footer
- `/privacy` Privacy policy (required: the form collects personal data)
- `/terms` Terms of use
- `/thank-you` Post-submit confirmation (also rendered inline; the route exists for analytics goals and direct links)
- `/404` Custom not-found page: a loose thread with "This page came untied" and a link home

The site does not use a multi-page menu. Navigation is a slim sticky header: wordmark (left), anchor links **Problem · Approach · Results · Services** (centre, desktop only) and a Sunrise **Start a brief** button (right). On mobile the anchors collapse into a full-screen overlay menu.

### Section-by-section blueprint

| # | Section | Background | Job of the section | Key content | Exit cue |
| --- | --- | --- | --- | --- | --- |
| 1 | Hero | Ink | Earn 10 more seconds of attention; state the promise | Thread draws itself, headline, subline, primary + secondary CTA | Scroll indicator: the thread's tail continues downward |
| 2 | The Tangle | Paper | Make the visitor recognise their own problem | Headline, 3–4 symptom statements, tangled-thread illustration | Tangle tightens as you scroll; "There's a way out." |
| 3 | The Mend | Paper | Show a method, not magic | 4-step method (Diagnose → Isolate → Mend → Hand over), thread untying in sync | Untied thread straightens into a horizontal line |
| 4 | The Alto | Ink | Show the upside: scale, momentum | 3 outcome pillars, metric counters, rising line chart motif | Line climbs off-screen toward the orange point |
| 5 | Services | Paper | Turn interest into a choosable offer | 3 fixed-scope packages, process timeline, FAQ accordion | Each card's CTA pre-selects the package in the form |
| 6 | Contact | Ink | Convert | Form, direct emails, response-time promise | Success state: thread completes and the dot lights up |
| — | Footer | Ink (deeper) | Close cleanly | Wordmark + tagline, nav, emails, legal, inactive socials | — |

Backgrounds alternate Ink and Paper so each act of the story reads as its own "chapter"; transitions between them are animated (see section 5).

### Primary user journey (landing → hire)

1. **Land** on the hero (from referral, LinkedIn, search or a forwarded link). The thread draws itself; the headline lands. Fast-track visitors hit **Start a brief** immediately and jump to `#contact`.
2. **Recognise** their situation in The Tangle. Symptom statements are written in the client's voice.
3. **Trust the method** in The Mend: four concrete steps with named deliverables.
4. **Want the outcome** in The Alto: results framed as trajectory (time saved, throughput, cost removed).
5. **Choose** a package in Services. Clicking a package CTA scrolls to the form with that package pre-selected in the "What do you need?" field.
6. **Submit** the brief. Inline success state plus a confirmation email to the visitor.
7. **Follow-up:** the team replies within one business day (promise displayed beside the form; confirm the SLA with the business before launch).

### Secondary journeys

- **Direct emailer:** skips the form and copies one of the two addresses (one-click copy with "Copied" feedback).
- **Mobile skimmer:** reads headlines only; each section's headline + CTA must stand alone on a 375 px screen.
- **Return visitor:** lands from a shared `#services` link; the page opens at that anchor with the header visible.

## 4. User Interface (UI) & Design Specifications

The interface is built from five colours, one typeface and a lot of space; restraint is the premium signal, and the orange is rationed so that wherever it appears, the eye goes.

### 4.1 Colour tokens

| Token | Hex | Role | Allowed uses | Never |
| --- | --- | --- | --- | --- |
| `ink` | #15203B | Dark base / primary text on light | Dark section backgrounds, headings on Paper, "mend" in wordmark on light | Body text on Ink (no contrast) |
| `paper` | #F5F3EE | Light base / primary text on dark | Light section backgrounds, headings and body on Ink, "mend" on dark | Pure white #FFFFFF substitutes |
| `slate` | #4A5068 | Secondary text / UI on light | Body copy, captions, input borders, icons on Paper | Headings; text on Ink |
| `sunrise` | #E8692A | Primary accent | Primary buttons, the logo dot, active states, focus ring, "alto" on light, key highlight words (max one per section) | Large fills, body text, decorative blobs |
| `glow` | #F2A93B | Accent on dark | "alto" on Ink, metric numbers on Ink, hover glow on dark CTAs | Use on Paper backgrounds (fails contrast) |

Derived tokens (engineering may add, design must approve): `ink-900` #0E1629 for the footer; `paper-200` #E8E4DA for card borders and dividers on Paper; `slate-300` #B9BFD3 for secondary text on Ink (the tagline colour in the dark lockup); `sunrise-600` #C2521A for the "alto" wordmark tone on light and for button pressed states; `error` #C2412D and `success` #2F7D5B for form validation only.

**Contrast checks (must pass WCAG 2.2 AA):** Ink on Paper ≈ 15:1 ✓ · Slate on Paper ≈ 7.2:1 ✓ · Paper on Ink ≈ 15:1 ✓ · Glow on Ink ≈ 8:1 ✓ · Sunrise on Paper ≈ 3.0:1, so Sunrise is **not** used for body-size text on Paper; button labels on Sunrise use Ink (≈ 5:1) or are set at ≥ 18.66 px bold. Engineering verifies every pairing with a contrast tool before launch; figures here are approximate.

### 4.2 The 60-30-10 rule, applied

The ratio is measured per viewport, not just per page: any screen-sized slice of the site should roughly hold it.

| Share | On a Paper section | On an Ink section |
| --- | --- | --- |
| **60% base** | Paper background | Ink background |
| **30% structure** | Slate body text, Ink headings, Paper-200 dividers, thread line art in Ink | Paper headings and body, Slate-300 captions, thread line art in Paper |
| **10% accent** | Sunrise: primary button, logo dot, one highlighted word, active step indicator | Glow / Sunrise: "alto", metric figures, primary button, the rising point |

Rules that enforce it:

- One Sunrise primary button per viewport. Secondary actions are ghost buttons (1 px border, no fill).
- The orange dot is the brand's "bright point": it marks the single most important thing on screen and is never used as bullet decoration.
- No gradients across the palette, no tinted photography overlays in orange. A subtle radial Glow halo (≤ 12% opacity) is allowed only behind the logo dot and the hero headline.

### 4.3 Typography

Sora from Google Fonts, self-hosted via `next/font` (weights 400 and 600 only; subset Latin). The tight geometric forms carry the "tech" feel; contrast comes from size and weight, never from a second family.

| Style | Weight | Desktop size / line height | Mobile size | Tracking | Use |
| --- | --- | --- | --- | --- | --- |
| Display | SemiBold 600 | 88 / 92 px | 44 / 48 px | −2% | Hero headline only |
| H1 | SemiBold 600 | 64 / 70 px | 38 / 44 px | −1.5% | Section headlines |
| H2 | SemiBold 600 | 40 / 48 px | 28 / 34 px | −1% | Sub-sections, package names |
| H3 | SemiBold 600 | 24 / 32 px | 20 / 28 px | 0 | Card titles, step names |
| Eyebrow | SemiBold 600 | 13 / 16 px, uppercase | 12 / 16 px | +12% | Section labels ("01 · THE TANGLE"), as in the brand board |
| Body L | Regular 400 | 20 / 32 px | 18 / 28 px | 0 | Lead paragraphs |
| Body | Regular 400 | 17 / 28 px | 16 / 26 px | 0 | Default copy |
| Small | Regular 400 | 14 / 22 px | 14 / 22 px | +1% | Captions, form helper text, footer |

Use fluid `clamp()` between mobile and desktop values. Maximum line length 68 characters for body text. Numerals in metric counters use `font-variant-numeric: tabular-nums` so they don't jitter while counting.

### 4.4 Logo usage

| Asset (supplied) | Use |
| --- | --- |
| `mendalto-logo-for-light-bg(.svg / -no-tagline)` | Header on Paper sections, legal pages, print |
| `mendalto-logo-for-dark-bg(.svg / -no-tagline)` | Header on Ink sections, hero, footer, social cards |
| `mendalto-mark-navy.svg` / `mendalto-mark-cream.svg` | Standalone thread mark: loaders, section motifs, 404 |
| `mendalto-app-icon.svg` | Apple touch icon, PWA manifest, social avatars |
| `favicon.svg` + `favicon.ico` | Browser tab (the favicon uses the heavier simplified stroke for 16–32 px) |

- The header uses the **no-tagline** lockup; the tagline lockup appears only in the hero and footer.
- Clear space around the logo = the diameter of the orange dot on every side. Minimum widths: full lockup 120 px, mark alone 24 px (below 24 px use the favicon variant).
- The header logo swaps between light and dark variants as the header passes over Paper and Ink sections (cross-fade 200 ms).
- For animation, engineering rebuilds the mark from the same path data (`M14 98 C 34 98, 48 90, 54 74 C 62 52, 40 42, 32 58 C 25 73, 50 80, 66 64 L 100 30`, dot at 100,30) so the drawn and static versions match exactly.

### 4.5 Layout, spacing and components

- **Grid:** 12 columns, max content width 1280 px, 24 px gutters desktop / 16 px mobile, 120 px outer margin at ≥ 1440 px.
- **Spacing scale:** 4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 160 px. Sections get 160 px vertical padding on desktop, 96 px on mobile. Generous whitespace is required, not optional.
- **Corner radius:** 12 px for buttons and inputs, 24 px for cards and panels (echoing the app icon's soft square).
- **Elevation:** no drop shadows on Paper except a 1 px Paper-200 border; on Ink, cards use a 1 px border at Paper 8% opacity.
- **Line art:** all illustrations are single-stroke threads in the logo's language: round caps, round joins, stroke width proportional to the mark. No stock photography, no 3D blobs, no icon packs mixed in.
- **Buttons:** Primary = Sunrise fill, Ink label, 56 px tall, 28 px horizontal padding. Secondary = transparent with 1 px border in Ink (on Paper) or Paper (on Ink). Text link = underline that draws in from left on hover.
- **Breakpoints:** 375, 768, 1024, 1280, 1440, 1920 px. Design at 1440 and 375 first; every section must also be checked at 768.

## 5. Interactive & "Wow" Features

The wow comes from one idea executed perfectly: the logo's thread is the protagonist of the whole page, drawing, tangling, untying and rising as the visitor scrolls. Every effect must serve that story; nothing animates just to move.

### 5.1 Motion principles

- **Calm, precise, intentional.** Motion is slower and smoother than typical agency sites. Default easing `cubic-bezier(0.22, 1, 0.36, 1)` (ease-out-quint) for entrances; `cubic-bezier(0.65, 0, 0.35, 1)` for scroll-linked morphs.
- **Durations:** micro-interactions 150–250 ms; element entrances 600–900 ms; signature sequences 1.6–2.4 s. Nothing loops forever except the scroll cue.
- **Stagger:** 60–80 ms between sibling elements; headlines reveal by line (masked slide-up), never letter-by-letter confetti.
- **Content first:** all text is in the HTML and readable without JavaScript; animation only enhances it.
- **Reduced motion:** with `prefers-reduced-motion: reduce`, all scroll-linked and drawing animations are replaced by their end state with a 200 ms opacity fade. This is a launch blocker, not a nice-to-have.
- **Performance budget:** animate only `transform`, `opacity` and SVG `stroke-dashoffset`; hold 60 fps on a mid-range Android (Moto G Power class).

### 5.2 Hero: the Rising Thread draws itself

Sequence on first load (total ≈ 2.4 s, starts once Sora is loaded or after 300 ms, whichever is first):

1. **0–1.4 s:** On an Ink background, the thread path draws from its left tail through the loop and up the diagonal (`stroke-dashoffset` from path length to 0, ease-in-out). The loop section slows slightly so the eye sees the knot being "worked through".
2. **1.2–1.6 s:** The orange dot scales from 0 to 1 with a soft overshoot (spring, stiffness 260, damping 18) and emits one Glow pulse ring that fades out over 600 ms.
3. **1.4–2.2 s:** The headline reveals line by line beneath/beside the mark; then the subline and CTAs fade up.
4. **Idle:** the dot breathes very gently (scale 1 → 1.04, 4 s cycle). The mark responds to the pointer with ≤ 6 px parallax on desktop.
5. **Scroll cue:** a thin Paper line continues down from the thread's tail toward the next section, inviting the scroll.

Repeat visits within a session skip to the end state in 400 ms (stored in `sessionStorage`).

**Hero copy (draft, for copywriter review):**

- Eyebrow: `PROBLEM-SOLVING FOR AMBITIOUS TEAMS`
- Headline: **Tangled problems. Mended, elevated.**
- Subline: "mendalto finds the knot holding your business back, fixes it at the root, and sets you up to climb."
- CTAs: **Start a brief** (primary, Sunrise) · **See how we work** (secondary, scrolls to `#mend`)

### 5.3 Scroll storytelling: Tangle → Mend → Alto

One continuous SVG thread is pinned and scroll-scrubbed across sections 2–4 (GSAP ScrollTrigger, `scrub: 0.6`), so the visitor literally watches their problem being solved.

| Section | What the thread does | Supporting interactions |
| --- | --- | --- |
| **The Tangle** (Paper) | The clean hero line enters and knots into a dense, elegant tangle as you scroll (path morph between pre-authored states). Symptom labels attach to loops of the knot. | Symptom statements fade in one by one, pinned beside the tangle. Hovering a symptom gently tightens the loop it's attached to. Headline draft: "Most businesses don't have one problem. They have a knot." |
| **The Mend** (Paper) | The tangle unties loop by loop, one loop per method step, until a single straight horizontal line remains. | A 4-step method rail (Diagnose → Isolate → Mend → Hand over) with an active-step indicator in Sunrise. Each step shows: what we do, what you get (named deliverable), typical duration. |
| **The Alto** (Ink) | The straight line bends upward into the brand's rising diagonal and climbs to the orange point, which lights in Glow. Background transitions Paper → Ink with a clip-path wipe that follows the line. | Three outcome pillars (e.g. Clarity, Throughput, Scale). Metric counters in Glow count up once when 50% visible. Use only real or clearly illustrative figures; placeholders must be signed off before launch. |

On mobile (< 768 px) the pinned scrub is replaced by three short self-playing sequences (one per section) triggered at 40% visibility, because pinned scroll on touch devices feels like scroll-jacking.

### 5.4 Services section interactions

- Package cards lift 4 px and gain a Sunrise top border that draws left-to-right on hover/focus (250 ms).
- A mini thread icon on each card animates its own small "mend" on hover.
- Process timeline (Kick-off → Diagnosis → Fix → Handover) fills progressively as it enters view.
- FAQ accordion: height animates with spring physics; the plus icon rotates into a minus; only one panel open at a time.
- Card CTA "Start with this" smooth-scrolls to `#contact` and pre-fills the package field with a brief highlight pulse on that field.

### 5.5 Contact form: high-end micro-interactions

The form must feel like the most carefully made object on the page, because it's where trust becomes action.

**Fields** (keep it short; 5 required fields maximum):

| Field | Type | Required | Validation |
| --- | --- | --- | --- |
| Full name | Text | Yes | 2–80 characters |
| Work email | Email | Yes | RFC-valid format; soft warning (not block) for free webmail domains |
| Company | Text | Yes | 2–120 characters |
| What do you need? | Segmented chips: the 3 packages + "Not sure yet" | Yes | One selection |
| Describe the tangle | Textarea, auto-grows | Yes | 30–2,000 characters, live counter |
| Budget range | Select | No | — |
| Timeline | Select (ASAP / 1–3 months / Exploring) | No | — |
| Consent | Checkbox linking to `/privacy` | Yes | Must be ticked |

**Micro-interactions:**

- **Floating labels:** the label sits inside the field as a placeholder and glides up to a small Slate-300 label on focus or when filled (200 ms, transform only).
- **Focus state:** the bottom border draws outward from the centre in Sunrise; a soft Glow focus ring at 2 px offset for keyboard users (`:focus-visible`).
- **Dynamic validation:** validate on blur, then live on input once a field has been touched. Valid fields get a small thread checkmark that draws itself in `success`; invalid fields shake 4 px horizontally once (skipped in reduced motion) with an inline message in plain language ("That email looks incomplete"). Messages are announced via `aria-live="polite"`.
- **Progress thread:** a thin line along the form's left edge rises as required fields become valid, reaching the orange dot when the form is complete. It mirrors the logo and quietly gamifies completion.
- **Submit button:** label "Send the brief". Hover: the button fills from left with `sunrise-600` and a small arrow nudges 4 px right; magnetic pull toward the cursor within 40 px on desktop. Pressed: scales to 0.98.
- **Submitting state:** label swaps to a drawing thread spinner; the button keeps its width (no layout shift) and is disabled against double-submit.
- **Success state:** the form collapses and the full Rising Thread mark draws itself, the dot lights in Glow, and the message reads "Brief received. We'll be in touch within one business day." plus a summary of what happens next. Fire the `form_submit` analytics event.
- **Error state:** network or server failure keeps all typed data, shows an inline banner with retry, and offers the direct email addresses as a fallback.
- **Spam protection:** invisible honeypot field + Cloudflare Turnstile (invisible mode) + server-side rate limiting; no visible CAPTCHA puzzles.

**Direct contact block** (beside the form on desktop, below it on mobile):

- Heading: "Prefer email?"
- **mendalto.official@gmail.com**
- **mendalto.official@outlook.com**
- Each address is a `mailto:` link with a copy-to-clipboard icon button; on copy, the icon morphs into a check and a "Copied" tooltip shows for 1.5 s.
- Addresses must render exactly as written above, as real text (not images), so they are selectable and screen-reader friendly.

### 5.6 Global micro-interactions

- **Custom cursor (desktop, fine pointer only):** a small Ink/Paper dot that grows into a ring over interactive elements and turns Sunrise over the primary CTA. The native cursor stays available; disabled for touch and reduced motion.
- **Smooth scrolling:** Lenis with light inertia (`lerp: 0.1`); anchor links glide to sections with the header offset applied. Native scroll is used when reduced motion is on.
- **Header behaviour:** transparent over the hero, becomes a blurred translucent bar after 80 px, hides on scroll down and reappears on scroll up; the logo swaps light/dark variants per section underneath.
- **Section transitions:** Ink ↔ Paper changes use a clip-path wipe tied to scroll, never a hard cut.
- **Link hovers:** underline draws in from the left; on exit it leaves to the right.
- **Page loader:** none by default. If fonts or the hero SVG take > 600 ms, show the mark drawing itself as a loader (max 1.2 s).

### 5.7 Footer

- Dark-background lockup with tagline, anchor nav, both email addresses, © year, Privacy and Terms links.
- **Social icons (YouTube, Instagram):** rendered in Slate-300 at 60% opacity, `aria-disabled="true"`, not focusable as links (no `href`). On hover/focus a tooltip reads "Coming soon". They become live links by setting a URL in config, with no redesign.
- A final small thread motif runs along the top edge of the footer and ends in the orange dot, closing the story.

## 6. Technical Requirements

Recommended build: Next.js (App Router) on Vercel, statically generated, with Tailwind for tokens, Framer Motion for UI micro-interactions and GSAP ScrollTrigger for the scroll-scrubbed thread.

### 6.1 Stack

| Layer | Choice | Why |
| --- | --- | --- |
| Framework | Next.js 15+ (App Router, React Server Components), TypeScript strict | Static generation for speed, built-in image/font optimisation, metadata API for SEO |
| Styling | Tailwind CSS v4 with brand tokens as CSS variables (`--ink`, `--paper`, `--slate`, `--sunrise`, `--glow`) | Enforces the palette; no ad-hoc hex values allowed in components (lint rule) |
| Fonts | `next/font/google` → Sora 400 + 600, self-hosted, `display: swap`, Latin subset, preloaded | No layout shift, no third-party font request |
| UI motion | Framer Motion (`motion` package) with `LazyMotion` + `domAnimation` | Springs, layout animations, form states, accordion; small bundle when lazy-loaded |
| Scroll story | GSAP + ScrollTrigger (+ MorphSVG or flubber for path morphs) | Precise scroll-scrub and pinning that Framer Motion does not do as reliably |
| Smooth scroll | Lenis, synced to the GSAP ticker | Premium inertial feel; disabled under reduced motion |
| Forms | React Hook Form + Zod (shared schema client and server) | Dynamic validation with one source of truth |
| Form backend | Next.js Server Action → transactional email (Resend or Postmark) to both mendalto inboxes + auto-reply to the sender | No database needed for v1; deliverability-grade sending |
| Spam | Honeypot + Cloudflare Turnstile (invisible) + Upstash rate limit (5 submits / IP / hour) | Blocks bots without visible friction |
| Hosting / CDN | Vercel (edge network, preview deploys per PR) | Fast global delivery, simple CI |
| Analytics | Privacy-friendly analytics (Plausible or Vercel Web Analytics) + Vercel Speed Insights | Conversion events and real-user Core Web Vitals without a cookie banner |
| Quality gates | ESLint, Prettier, Playwright smoke tests, Lighthouse CI, axe-core | Every PR must pass before merge |

Note: the brief's Gmail and Outlook addresses are the receiving inboxes. The form must send *from* a domain-verified address (e.g. `brief@mendalto.com`) with SPF, DKIM and DMARC configured, otherwise submissions will land in spam.

### 6.2 Animation architecture

- The thread is a single inline SVG component (`<RisingThread />`) built from the brand path data, with props for `state` (`draw`, `tangle`, `untie`, `rise`, `static`) and colour (`ink` | `paper`).
- Tangle and untie states are pre-authored path keyframes from the designer (exported SVG paths with matching point counts) so morphs stay smooth.
- GSAP timelines are created in a `useGSAP` hook scoped to each section and fully reverted on unmount (no leaked ScrollTriggers on route change).
- All animation code is client-only and dynamically imported after first paint; the server-rendered HTML shows the final static state, so content and LCP never wait for JavaScript.
- A single `useReducedMotion()` gate switches every animation to its end state.

### 6.3 Responsiveness

- Mobile-first build; verify at 375, 768, 1024, 1440 and 1920 px, in portrait and landscape.
- Touch targets ≥ 44 × 44 px; form inputs ≥ 16 px font to stop iOS zoom.
- Pinned scroll scenes are desktop-only (see 5.3); mobile uses triggered sequences.
- Custom cursor, magnetic button and pointer parallax only on `(hover: hover) and (pointer: fine)`.
- Test matrix: latest two versions of Chrome, Safari (macOS + iOS), Firefox and Edge, plus Samsung Internet; a mid-range Android device for performance.

### 6.4 Accessibility (WCAG 2.2 AA)

- Semantic landmarks (`header`, `main`, `section` with `aria-labelledby`, `footer`), one `h1` (the hero headline), logical heading order.
- Skip-to-content link; full keyboard operability including the FAQ, chips and copy buttons; visible `:focus-visible` rings.
- Decorative SVG threads `aria-hidden="true"`; the logo has an accessible name "mendalto".
- Form: real `<label>` elements (floating labels are still labels), errors linked with `aria-describedby`, success and error states announced via live regions.
- Inactive social icons are not announced as links (see 5.7).
- Respect `prefers-reduced-motion` and `prefers-contrast`.

### 6.5 Security and privacy

- HTTPS only with HSTS; strict Content Security Policy (allow Turnstile and analytics hosts only); `X-Frame-Options: DENY`.
- Validate and sanitise all form input on the server; never trust client validation.
- Store no form data beyond the outbound email in v1; document this in `/privacy`.
- No tracking cookies in v1, so no consent banner is needed; if marketing pixels are added later, add a consent flow first.

### 6.6 Content management

v1 copy lives in typed content files (`/content/*.ts`) so developers can ship without a CMS. Structure content so that a headless CMS (Sanity or Payload) can replace those files in v2 for case studies and packages without changing components.

## 7. SEO & Performance Goals

The site must score "Good" on every Core Web Vital for real users at launch, and rank for the brand name plus a focused set of B2B problem-solving terms within 6 months.

### 7.1 Performance budgets

| Metric | Target (p75, mobile, field data) | Lab gate in CI |
| --- | --- | --- |
| Largest Contentful Paint (LCP) | ≤ 2.0 s | ≤ 2.5 s on Lighthouse "Slow 4G" |
| Interaction to Next Paint (INP) | ≤ 150 ms | Total Blocking Time ≤ 150 ms |
| Cumulative Layout Shift (CLS) | ≤ 0.05 | ≤ 0.05 |
| Time to First Byte (TTFB) | ≤ 0.6 s | — |
| Lighthouse scores | — | Performance ≥ 90 mobile / ≥ 98 desktop; Accessibility, Best Practices, SEO = 100 |
| JavaScript (initial, gzipped) | — | ≤ 120 KB; animation libraries lazy-loaded after first paint |
| Total page weight (first view) | — | ≤ 900 KB |
| Fonts | — | 2 weights, WOFF2, ≤ 60 KB total |

How we get there: the LCP element is the hero headline (text, not an image) rendered on the server; the hero SVG is inline; images use AVIF/WebP via `next/image` with explicit dimensions; no third-party scripts block rendering; Turnstile and analytics load after interaction or idle.

### 7.2 Keyword targets

Keyword volumes are not researched in this draft; validate the list with a keyword tool (Ahrefs, Semrush or Google Keyword Planner) before copy is finalised.

| Priority | Keyword cluster | Example queries | Where it's targeted |
| --- | --- | --- | --- |
| P0 | Brand | mendalto, mendalto official, mendalto consulting | Title, H1 area, Organization schema |
| P1 | Core offer | B2B problem solving consultancy, business problem solving services, operational bottleneck consulting | Title, meta description, hero subline, Mend section |
| P1 | Process / ops | process improvement consulting for startups, fix broken business processes, workflow optimisation services | Tangle + Mend sections, Services |
| P2 | Scale outcome | scale operations startup, remove business bottlenecks, operational efficiency consultants | Alto section, FAQ |
| P2 | Engagement model | fixed-scope consulting, fixed price business consulting | Services cards, FAQ |

### 7.3 On-page and technical SEO

- **Title (≤ 60 chars):** `mendalto — Mended, elevated. B2B problem-solving`
- **Meta description (≤ 155 chars):** "mendalto untangles stuck processes and systems, fixes the root cause and sets your business up to scale. Fixed-scope engagements. Start a brief."
- One `h1`; section headlines as `h2`; descriptive anchor IDs.
- JSON-LD: `Organization` (name "mendalto", logo, both contact emails, `sameAs` added when socials go live), `ProfessionalService`, `FAQPage` for the FAQ, `WebSite`.
- Open Graph and Twitter cards: 1200 × 630 image using the dark lockup with tagline on Ink; per-page titles for legal pages.
- Favicon set: `favicon.ico`, `favicon.svg`, `apple-touch-icon.png` (180 px from the app icon), `site.webmanifest` with 192/512 px icons, `theme-color` #15203B.
- `sitemap.xml` and `robots.txt` generated by Next.js; canonical URLs; `lang="en"`.
- Brand name is rendered in live HTML text everywhere (not only as SVG) so search engines index "mendalto".
- Register Google Search Console and Bing Webmaster Tools at launch; submit the sitemap.

### 7.4 Monitoring

- Lighthouse CI on every pull request with the lab gates above as hard failures.
- Real-user Core Web Vitals in Vercel Speed Insights, reviewed weekly for the first month.
- Analytics events: `cta_click` (with location), `package_select`, `form_start`, `form_field_error`, `form_submit`, `email_copy`, `scroll_depth` (25/50/75/100).

## Appendix

### A. Draft service packages (for business sign-off)

Three fixed-scope packages, named after the brand story so the offer reads as a progression. Prices and durations are placeholders until the business confirms them.

| Package | For | What you get | Duration | Price |
| --- | --- | --- | --- | --- |
| **Untangle** · Diagnostic sprint | "Something's wrong but we can't pin it down." | Stakeholder interviews, process and systems map, root-cause report, prioritised fix plan | \~2 weeks (TBC) | Fixed, TBC |
| **Mend** · Fix engagement | "We know the problem; we need it solved properly." | Everything in Untangle + implementation of the top fix, documentation, team handover session | \~4–6 weeks (TBC) | Fixed, TBC |
| **Alto** · Scale partnership | "It works now; we need it to grow with us." | Mend + scaling roadmap, automation and tooling setup, 60-day check-ins | \~3 months (TBC) | Fixed, TBC |

The recommended card (likely **Mend**) carries a small "Most chosen" label and the only Sunrise primary button in the section; the other two use secondary buttons, preserving the 10% accent rule.

### B. Section copy direction (headlines for copywriter)

| Section | Eyebrow | Headline draft |
| --- | --- | --- |
| Hero | PROBLEM-SOLVING FOR AMBITIOUS TEAMS | Tangled problems. Mended, elevated. |
| Tangle | 01 · THE TANGLE | Most businesses don't have one problem. They have a knot. |
| Mend | 02 · THE MEND | We find the thread that matters, and pull it straight. |
| Alto | 03 · THE ALTO | Fixed is the floor. Up is the point. |
| Services | 04 · HOW WE WORK | Fixed scope. Clear outcomes. No endless retainers. |
| Contact | 05 · START A BRIEF | Tell us about the tangle. |

Voice: confident, plain, calm. Short sentences, no jargon ("synergy", "leverage", "holistic"), no exclamation marks except in the brand line "Mendalto: Mended, Elevated!".

### C. Open questions

- [ ] Final prices and durations for the three packages.
- [ ] Response-time promise beside the form (one business day assumed).
- [ ] Domain name and the sending address for form emails (`brief@<domain>` assumed).
- [ ] Real metrics, logos or testimonials for The Alto; if none exist at launch, use illustrative outcomes clearly labelled as examples, or omit counters.
- [ ] Are there industries or regions to name explicitly for SEO?
- [ ] Legal entity name and address for the privacy policy and footer.
- [ ] YouTube and Instagram handles, to reserve now even while icons stay inactive.

### D. Launch acceptance checklist

- [ ] The name appears only as "mendalto" or "Mendalto", one word, never split or camel-cased, in every string, alt text, title and email template; the logo wordmark stays lowercase.
- [ ] Brand lines appear exactly as "Mended, elevated." and "Mendalto: Mended, Elevated!"
- [ ] Both emails display exactly: mendalto.official@gmail.com and mendalto.official@outlook.com, with working mailto and copy buttons.
- [ ] Only the five brand colours plus approved derived tokens are used (lint passes).
- [ ] Sora 400 / 600 only; no fallback flash or layout shift on load.
- [ ] Hero thread animation, scroll story and form states match the motion spec on desktop and the mobile fallbacks on phones.
- [ ] Reduced-motion mode shows every section complete and readable.
- [ ] Form: validation, success, error and spam protection tested; test submissions arrive in both inboxes and not in spam.
- [ ] Social icons show "Coming soon" and are not clickable links.
- [ ] Lighthouse CI gates and axe checks pass; field Core Web Vitals reviewed 28 days after launch.
- [ ] 404, privacy, terms and thank-you pages live; sitemap submitted to Search Console.
