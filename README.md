# mendalto — marketing site (v1.0)

Single-page scroll narrative (Hero → Tangle → Mend → Alto → Services → Contact) built from `PRD.md`.

**Stack:** Next.js 16 (App Router, static) · TypeScript · Tailwind CSS v4 · Framer Motion · lucide-react · Sora via `next/font`.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm run lint
```

## Where things live

| Path | What |
| --- | --- |
| `src/content/site.ts` | All copy: hero, symptoms, method steps, pillars, packages, FAQ, emails, socials |
| `src/app/globals.css` | Brand tokens (`--ink`, `--paper`, `--slate`, `--sunrise`, `--glow` + derived), type scale, pinned-stage CSS |
| `src/lib/thread.ts` | Thread geometry: every story state (line → knot → untied → rising) is sampled from one function with a fixed point count, so Framer Motion scrubs between them |
| `src/lib/hooks.ts` | `useStoryProgress`: scroll-scrubbed on desktop (≥1024 × 680), self-playing at 40% visibility on phones/tablets, end state under reduced motion |
| `src/components/sections/*` | One component per section |
| `src/app/actions.ts` | Server Action for the brief form (validation, honeypot, rate limit, email) |

## Form email delivery

Without configuration the Server Action validates and **logs** briefs to the server console. To send real email
(to both mendalto inboxes plus an auto-reply), set:

```
RESEND_API_KEY=...
BRIEF_FROM_EMAIL="mendalto <brief@your-verified-domain.com>"
NEXT_PUBLIC_SITE_URL=https://mendalto.com
```

The sender must be a domain-verified address with SPF/DKIM/DMARC (PRD §6.1).

## Open items from the PRD

- Logo: the mark is rebuilt from the supplied path data and the wordmark is live text. Swap in the asset-pack SVGs if exact parity is required.
- Prices, durations, response-time promise and the Alto figures are placeholders (the figures are labelled as illustrative).
- Not yet wired: Cloudflare Turnstile, Upstash rate limiting (an in-memory limiter is used), analytics script, `favicon.ico`.
- Social icons go live by setting a URL in `site.socials`.
- Privacy/Terms pages are drafts awaiting the legal entity details.
