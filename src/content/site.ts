/**
 * v1 copy lives here (PRD §6.6). Structured so a headless CMS can replace
 * this file in v2 without changing components.
 *
 * Audience: non-technical founders. mendalto acts as their technical
 * co-founder: validate the idea, build or rescue the MVP, fix and scale.
 */

export const site = {
  name: "mendalto",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://mendalto.com",
  title: "mendalto — The technical co-founder for non-technical founders",
  description:
    "mendalto is the technical co-founder for non-technical entrepreneurs: 4-week MVP sprints, technical rescue and fractional CTO support. Fixed scope, fixed price, zero jargon.",
  tagline: "Mended, elevated.",
  brandLine: "Mendalto: Mended, Elevated!",
  emails: ["mendalto.official@gmail.com", "mendalto.official@outlook.com"] as const,
  responsePromise: "We reply within one business day.",
  /** Set a URL to make a social icon live; empty means "Coming soon". */
  socials: {
    youtube: "",
    instagram: "",
  },
} as const;

export const nav = [
  { label: "Problem", href: "#tangle" },
  { label: "Approach", href: "#mend" },
  { label: "Results", href: "#results" },
  { label: "Sprints", href: "#services" },
  { label: "Diagnostic", href: "#diagnostic" },
] as const;

export const hero = {
  eyebrow: "The technical co-founder for non-technical founders",
  headlineLines: ["You have the business vision.", "We build the tech."],
  /** Word that gets the signature "rise" treatment, in Glow */
  highlight: "tech.",
  subline:
    "Mendalto is the technical co-founder for non-technical entrepreneurs. From investor-ready MVPs to fixing broken codebases, we execute your vision with zero technical jargon.",
  primaryCta: "Start a brief",
  secondaryCta: "See how we work",
};

export const tangle = {
  eyebrow: "01 · The tangle",
  headlineLines: ["The business is ready.", "The tech is the knot."],
  symptoms: [
    "“Our MVP is three months late and the agency keeps moving the deadline.”",
    "“We raised a pre-seed round, but the offshore team is impossible to manage.”",
    "“I can't translate what the business needs into something developers will build.”",
    "“Investors asked about our architecture and I didn't have an answer.”",
  ],
  exit: "There's a way out.",
};

export const mend = {
  eyebrow: "02 · The mend",
  headlineLines: ["We find the thread", "that matters, and", "pull it straight."],
  lead: "No jargon and no black box. Four steps from business plan to a product people use, each with something you can see and keep.",
  steps: [
    {
      name: "Validate idea",
      what: "We pressure-test the plan with you: who it's for, the problem it solves and the smallest version worth building.",
      deliverable: "Fixed feature list",
      duration: "Before the sprint",
    },
    {
      name: "Design MVP",
      what: "We design the screens and flows, and you click through a working prototype before a line of code is written.",
      deliverable: "Clickable prototype",
      duration: "Week 1",
    },
    {
      name: "Build & launch",
      what: "We build the product, test it with real users and put it live on the web or the app stores.",
      deliverable: "Live MVP",
      duration: "Weeks 2–4",
    },
    {
      name: "Fix & scale",
      what: "We fix what users find, set up monitoring and grow the product with you as the business grows.",
      deliverable: "Stable, scalable product",
      duration: "Ongoing",
    },
  ],
};

export const alto = {
  eyebrow: "03 · The alto",
  headlineLines: ["Launched is the floor.", "Up is the point."],
  lead: "Shipping an MVP is only the start. We build it so you can sell it, raise on it and grow it, without lying awake wondering what's broken.",
  pillars: [
    {
      name: "Launched in 4 weeks",
      body: "From a fixed feature list to a live product real customers can use, with a demo you can click every week.",
      metric: { value: 4, suffix: " wks", label: "the MVP Sprint, kick-off to launch" },
    },
    {
      name: "Investor-ready product",
      body: "Clean code, a clear architecture and a technical roadmap you can put in front of investors with confidence.",
      metric: { value: 100, suffix: "%", label: "of the code, designs and accounts in your name" },
    },
    {
      name: "Peace of mind",
      body: "A technical partner who answers the phone. When something breaks, you know who fixes it and how fast.",
      metric: { value: 1, suffix: " day", label: "maximum response time when something breaks" },
    },
  ],
  metricsNote: "Figures describe our standard engagement and are targets, not guarantees. Confirm before launch.",
};

export type PackageId = "mvp" | "rescue" | "cto" | "unsure";

export const packages: {
  id: Exclude<PackageId, "unsure">;
  name: string;
  /** Who the sprint is for */
  kind: string;
  /** One-line pitch */
  forQuote: string;
  includes: string[];
  duration: string;
  price: string;
  featured?: boolean;
}[] = [
  {
    id: "mvp",
    name: "The 4-Week MVP Sprint",
    kind: "For founders ready to build",
    forQuote:
      "We build the core, investor-ready version of your app in 4 weeks. Fixed price, strict feature list.",
    includes: [
      "Feature list agreed and signed before we start",
      "Design, build and launch of your core product",
      "Weekly demos you can click",
      "Code, designs and accounts in your name",
    ],
    duration: "4 weeks",
    price: "Fixed price",
    featured: true,
  },
  {
    id: "rescue",
    name: "The Technical Rescue Sprint",
    kind: "For broken apps and stalled teams",
    forQuote:
      "Is your current app broken or your team ghosting you? We audit, untangle, and take over the project.",
    includes: [
      "Code, infrastructure and security audit",
      "Fix-or-rebuild report in plain English",
      "Critical fixes and access recovered",
      "Full handover of the project to us",
    ],
    duration: "2–3 weeks",
    price: "Fixed price",
  },
  {
    id: "cto",
    name: "The Fractional CTO Partner",
    kind: "For funded startups scaling fast",
    forQuote:
      "For funded startups scaling fast. We manage your devs, review code, and handle your technical roadmap.",
    includes: [
      "Managing your developers and releases",
      "Code review and architecture decisions",
      "Technical roadmap and hiring support",
      "Investor and due-diligence support",
    ],
    duration: "Monthly",
    price: "Fixed monthly fee",
  },
];

export const packageLabels: Record<PackageId, string> = {
  mvp: "MVP Sprint",
  rescue: "Rescue Sprint",
  cto: "Fractional CTO",
  unsure: "Not sure yet",
};

export const services = {
  eyebrow: "05 · Sprints",
  headlineLines: ["Fixed scope. Fixed price.", "No surprise invoices."],
  lead: "Three productized sprints with strict boundaries. The scope is agreed in writing before we start, so you know exactly what you get, when, and what it costs.",
  priceNote:
    "Every sprint is a fixed price, confirmed in writing after a free 30-minute call. New ideas mid-sprint go on the list for the next one, so deadlines hold.",
  timeline: [
    { name: "Scoping call", note: "Goals, budget and constraints" },
    { name: "Feature list", note: "Fixed and signed off" },
    { name: "Sprint", note: "Weekly demos you can click" },
    { name: "Launch", note: "Live, handed over, supported" },
  ],
  faq: [
    {
      q: "I'm not technical at all. Is that a problem?",
      a: "No. That's exactly who we work with. We explain every decision in plain English, show you working software every week, and you never need to read a line of code.",
    },
    {
      q: "Who owns the code and the product?",
      a: "You do, from day one. The code, designs, domains and app store accounts are set up in your name, so you're never locked in to us or anyone else.",
    },
    {
      q: "My previous developers left a mess. Can you take it over?",
      a: "Yes. We start with an audit: what exists, what works and what it would cost to fix versus rebuild. You get a straight answer before you commit to anything.",
    },
    {
      q: "How can you launch an MVP in four weeks?",
      a: "By agreeing a strict feature list before the sprint starts and building only that. It is the core your users and investors need, not everything you will eventually want.",
    },
    {
      q: "What if I want to add features mid-sprint?",
      a: "They go on the list for the next sprint. Fixed boundaries are what keep the price fixed and the launch date real.",
    },
    {
      q: "Do I still need to hire a technical co-founder?",
      a: "Not to get started. We play that role until you're ready, then help you hire and onboard your first engineers so the handover is smooth.",
    },
  ],
};

/* Founder Diagnostic swipe deck ------------------------------------------- */

export const diagnostic = {
  eyebrow: "06 · Founder diagnostic",
  headlineLines: ["Which of these", "sounds like you?"],
  lead: "Swipe right if it's you, left if it's not. Three cards, twenty seconds.",
  cards: [
    {
      id: "late",
      problem: "My MVP is taking months longer than promised.",
      detail: "Deadlines keep moving, invoices keep arriving and launch is always two more weeks away.",
      solution:
        "We audit what has been built, cut the scope to what users and investors actually need, and take over delivery on a fixed timeline. One price, one feature list, one launch date.",
      package: "rescue" as PackageId,
    },
    {
      id: "offshore",
      problem: "I raised a pre-seed round, but my offshore dev team is unmanageable.",
      detail: "You have the funding. What you don't have is visibility, accountability or a release you can trust.",
      solution:
        "We step in as your Fractional CTO, audit the code, and take over project management. Your developers get clear specs and weekly targets; you get one accountable partner.",
      package: "cto" as PackageId,
    },
    {
      id: "translate",
      problem: "I don't know how to translate my business requirements to a technical team.",
      detail: "You know exactly what the business needs. Turning that into something developers will build is the gap.",
      solution:
        "We turn your business goals into a technical specification, a fixed feature list and a roadmap, then build it in a 4-week MVP Sprint. You speak business; we handle the translation.",
      package: "mvp" as PackageId,
    },
  ],
  match: {
    eyebrow: "Positive match",
    title: "We can fix this. Let's build your startup.",
    none: "None of these? Tell us what's in the way. If it's tech, we can untangle it.",
    cta: "Start your brief",
    restart: "Start over",
  },
};

/* Social proof ------------------------------------------------------------ */

/**
 * PLACEHOLDER case studies. Replace with real, client-approved results before
 * launch; the visible "Illustrative" note stays until then.
 */
export const results = {
  eyebrow: "04 · Results",
  headlineLines: ["Trusted by founders", "who needed it shipped."],
  lead: "The kind of work we do: rescued codebases, unblocked teams and products that made it to investors.",
  note: "Illustrative examples of typical engagements.",
  cases: [
    {
      sector: "FinTech startup",
      stage: "Pre-seed",
      sprint: "Technical Rescue Sprint",
      title: "Rebuilt a broken MVP in 3 weeks, enabling a $500k seed round.",
      body: "The app crashed on sign-up and the original agency had gone quiet. We audited the code, rebuilt the payment flow and relaunched in time for investor demos.",
      metric: { value: "3 wks", label: "from audit to relaunch" },
    },
    {
      sector: "HealthTech marketplace",
      stage: "Seed",
      sprint: "Fractional CTO Partner",
      title: "Turned an unmanageable offshore team into weekly, predictable releases.",
      body: "Releases slipped every month and nobody could explain why. We took over project management, introduced code review and shipped version two on schedule.",
      metric: { value: "12", label: "on-time releases in a row" },
    },
  ],
};

/** Founder profile (from amrit-dev.netlify.app). */
export const founder = {
  eyebrow: "Meet the founder",
  name: "Amrit Prasad Panda",
  role: "Founder & technical lead",
  /** Path under /public, e.g. "/team/founder.jpg". Empty shows the placeholder circle. */
  photo: "/team/founder.jpg",
  photoAlt: "Illustrated portrait of Amrit Prasad Panda in a suit and tie",
  bio: "A developer from Odisha, India, who ships cross-platform apps for the web, Android, Windows and Linux, from React and Node.js to Python, Kotlin and AI. I started mendalto so non-technical founders get a technical partner who speaks business, ships on schedule and owns the outcome.",
  portfolio: { label: "See my portfolio", url: "https://amrit-dev.netlify.app" },
  cta: "Write to me directly",
};

export const contact = {
  eyebrow: "07 · Start a brief",
  headlineLines: ["Tell us about the tangle."],
  lead: "Your business plan, your half-built app or the team that stopped delivering. A few lines in plain English is enough; we reply with next steps, usually a short call.",
  budgetLabel: "What is your current budget for this stage?",
  budgets: ["Under $2,000", "$2,000 - $10,000", "$10,000+", "Not sure yet"],
  timelines: ["ASAP", "1–3 months", "Exploring"],
  success: {
    title: "Brief received.",
    body: "We'll be in touch within one business day.",
    next: [
      "We read your brief and note any questions.",
      "You get an email with two or three times for a free 30-minute call.",
      "After the call you receive a fixed scope and price in writing.",
    ],
  },
  /** Footer line for established companies, kept out of the founder journey */
  enterprise: {
    text: "Looking for enterprise consulting or technical rescue?",
    link: "Contact us here.",
    subject: "Enterprise enquiry",
  },
};
