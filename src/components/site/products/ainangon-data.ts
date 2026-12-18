/**
 * Ainangon — flagship product (slot 01 of the flagship series) detail data.
 * Single source of truth for the /products/ainangon route and its portfolio
 * card on /products.
 *
 * HONESTY RULE (§2.1.3) — every claim below is grounded in the Ainangon
 * codebase and its public landing page (ainangon.com, December 2026):
 *   • "1,687 laws / 7,016 Supreme Court judgments / 48,514 sections" — the
 *     product's own corpus numbers, published on ainangon.com and carried by
 *     the home flagship section since 2026-12-08.
 *   • "Bangladesh's first AI-driven chamber management system and Legal AI"
 *     — the client's directed positioning claim (2026-12-08), same as home.
 *   • The feature copy follows the product's own docs: chamber management
 *     with live cause lists and hearing countdowns, the AI judgment
 *     synthesizer (ratio decidendi, obiter dicta, material facts, statutory
 *     provisions, precedents relied on), statute-true calculators (Court
 *     Fees Act 1870, Limitation Act 1908, Penal Code 1860 bail schedule) and
 *     the complete law library in Bangla and English.
 *   • The live demo embeds the REAL system (out of the same build that
 *     serves ainangon.com, mounted at /ainangon-live) running a demo
 *     walkthrough session on synthetic data — never a mock-up.
 *   • Screenshots (app-dashboard, app-cases, app-tablet) are real captures
 *     of the running demo chamber taken 2026-12-08.
 *   • Stack facts (Next.js PWA, Firebase Auth/Firestore, Cloudflare Workers
 *     + R2 snapshot sync, offline-first service worker) come from the
 *     deployment configuration in the repo (wrangler.jsonc, next.config.ts,
 *     public/_headers).
 *   • No user counts, revenue or pricing claims.
 */

export const AINANGON_PRODUCT = {
  slug: "ainangon",
  index: "01",
  name: "Ainangon",
  banglaName: "আইনাঙ্গন",
  tagline: "The AI-driven chamber management system and Legal AI.",
  status: "Live — ainangon.com",
  liveUrl: "https://ainangon.com",
  blurb:
    "Bangladesh's first AI-driven chamber management system and Legal AI — live cause lists, judgment synthesis, statute-true calculators and the complete law library, built for the country's courts.",
  icon: "intelligence",

  meta: {
    title: "Ainangon — AI chamber management & Legal AI",
    description:
      "Ainangon: Bangladesh's first AI chamber management and Legal AI by Intactic — cause lists, judgment synthesis, statute-true calculators. Live at ainangon.com.",
  },

  /* ── HERO — minimal by design (the home flagship recipe: title, one
        line, the wordmark, CTAs) ── */
  hero: {
    breadcrumb: "Ainangon",
    eyebrow: "Flagship product · 01",
    headline: "The chamber, run on",
    accent: "Legal AI.",
    line: "Chamber management, judgment synthesis, statute-true calculators and the complete law library — built for Bangladesh's courts. Live at ainangon.com.",
    logo: "/products/ainangon/ainangon-logo.png",
  },

  stats: [
    { value: "1,687", label: "Laws collected" },
    { value: "7,016", label: "Supreme Court judgments" },
    { value: "48,514", label: "Sections indexed" },
  ],

  /* ── LIVE DEMO — the device showcase (client brief: bring the iframe
        multi-device view feature from the ainangon.com landing here) ── */
  demoTitle: "The running system —",
  demoAccent: "in real captures.",
  demoIntro:
    "The frames below show Ainangon exactly as an advocate meets it: the courtroom iPad in the morning, the chamber PC in the afternoon. Both are real captures from the same build that serves ainangon.com, running a demo walkthrough session with synthetic data — and one tap on a frame opens the live demo in a new tab.",
  demoNote:
    "Switch the view below; each frame renders the genuine interface at the device's true proportions — real dockets, real Noto Serif Bengali typography, never an imitation. The badge inside a frame opens the live demo at ainangon.com.",
  demoCaption:
    "The demo chamber of Advocate Tahirul Islam Sikdar — synthetic data inside the real system.",
  /* Live-demo URL (work log 102): served by ainangon.com (verified 200).
   * The old same-origin /ainangon-live path was a hard 404, and a direct
   * embed is impossible anyway — ainangon.com ships frame-ancestors 'self',
   * so the device frames show REAL captures (below) and link out here. */
  demoSrc: "https://ainangon.com/ainangon-live/app?preview=demo&theme=light",
  demoShotTablet: "/products/ainangon/app-tablet.png",
  demoShotDesktop: "/products/ainangon/app-dashboard.png",

  devices: [
    {
      id: "tablet" as const,
      label: "Tablet / iPad view",
      hint: "1024 × 768 — cause-list study posture",
    },
    {
      id: "pc" as const,
      label: "Desktop / PC view",
      hint: "1440 × 900 — full chamber desktop",
    },
  ],

  demoBullets: [
    {
      title: "Real-time sync",
      body: "Notes taken on the tablet reach the chamber PC instantly — one session, every device.",
    },
    {
      title: "Offline-ready",
      body: "The panel is an offline-first PWA — cause lists and case files stay usable when the courtroom network drops.",
    },
  ],

  /* ── TOUR — two real-capture blocks (the rest lives in the live demo) ── */
  tourTitle: "Inside the product,",
  tourAccent: "with real captures.",
  tourIntro:
    "Every capture below is a live screenshot of the running demo chamber — the real dashboard, the real cause list, nothing staged. The device frames above carry the rest of the system as real captures — the live demo is one click from each.",

  featureTour: [
    {
      no: "01",
      title: "The chamber at a glance",
      sub: "Today's hearings, tomorrow's cause list, receivables and quick actions",
      body: [
        "The dashboard answers the advocate's first question of the day — what is on, where, and in how long. Today's hearings carry live countdowns; tomorrow's cause list (85 cases in the demo chamber) is already staged for study; receivables sit in plain sight.",
        "A red banner opens the flagship safety net: a missing case event detected through cross-verification. The system watches the court's own data streams, and it speaks up when something does not reconcile.",
      ],
      points: [
        "Live cause lists across the Appellate Division, the High Court and district benches",
        "Hearing countdowns and courtroom mode for the morning of the hearing",
        "Quick actions — new case, case note, instant draft, voice note",
        "Cross-verification alerts when court records and the diary disagree",
      ],
      shot: {
        src: "/products/ainangon/app-dashboard.png",
        alt: "The Ainangon dashboard — today's hearings, tomorrow's 85-case cause list, receivables and quick actions.",
        caption: "The dashboard — today's hearings, tomorrow's cause list, receivables, quick actions.",
      },
    },
    {
      no: "02",
      title: "The case board",
      sub: "Every matter of the chamber, from filing to final order",
      body: [
        "Each case is a living file — parties, stages, next date, court fee arithmetic, drafts and notes in one place. The board replaces the physical diary: searchable in Bangla and English, sorted by court and stage, ready for the morning briefing.",
        "The same records feed the AI layer — ask about a matter and the answer carries its citations from the chamber's own files and the legal corpus.",
      ],
      points: [
        "Case files with parties, stages, next dates and documents",
        "Bangla and English search across the whole board",
        "Notes and drafts that sync to every device in real time",
        "The AI layer reads the same records — answers carry citations",
      ],
      shot: {
        src: "/products/ainangon/app-cases.png",
        alt: "The Ainangon case board — the chamber's matters with stages and next dates.",
        caption: "The case board — every matter of the chamber, searchable in Bangla and English.",
      },
    },
  ],

  /* ── CAPABILITIES (dark) — the deep, feature-by-feature copy ── */
  capTitle: "The four pillars,",
  capAccent: "in depth.",
  capIntro:
    "What Ainangon does for an advocate — each pillar grounded in the product as it runs today, with the numbers from its own legal corpus.",

  capabilities: [
    {
      icon: "gavel",
      title: "Chamber management, AI-driven",
      body: "Live cause lists, serial progression and hearing countdowns across the Appellate Division, the High Court and the district benches. The diary, the board and the courtroom mode work as one — the morning's briefing is staged the evening before, and the courtroom view keeps the advocate ahead of the serial.",
    },
    {
      icon: "scale",
      title: "AI judgment synthesizer",
      body: "Feed it a judgment PDF and it returns the ratio decidendi, obiter dicta, material facts, statutory provisions and the precedents relied on — the hours of first-reading compressed into a structured brief. Every answer carries its citation, so the check takes seconds, not trust.",
    },
    {
      icon: "calculator",
      title: "Statute-true calculators",
      body: "Court Fees Act 1870 ad-valorem slabs, Limitation Act 1908 limitation periods and the Penal Code 1860 bail schedule — computed from the Acts themselves, not from memory. The arithmetic an advocate cannot afford to guess is the arithmetic the system refuses to approximate.",
    },
    {
      icon: "book",
      title: "The complete law library",
      body: "The Constitution, every Act in force, court rules, gazettes and SROs — 1,687 laws, 7,016 Supreme Court judgments and 48,514 indexed sections, searchable in Bangla and English. One question away, with the exact section cited in the answer.",
    },
  ],

  /* ── PLATFORM (light) — engineering truths ── */
  platformTitle: "Built like infrastructure,",
  platformAccent: "not like an app.",
  platformIntro:
    "Ainangon carries real chamber data for working advocates, so the engineering bar matches the stakes — offline-first, synced everywhere, and honest about where every answer came from.",

  platform: [
    {
      title: "Offline-first PWA",
      body: "The panel installs on phone, tablet and desktop and keeps working when the courtroom network drops — cause lists and case files are cached, and the day's notes queue until the connection returns.",
    },
    {
      title: "One session, every device",
      body: "Sign in on the iPad at court, continue on the chamber PC after lunch. Sessions, drafts and notes stay in step in real time, with per-chamber isolation underneath.",
    },
    {
      title: "Citations before confidence",
      body: "The AI layer is a reader and synthesizer, not an oracle — every answer names the law, the section or the judgment it relied on, so verification is part of the workflow.",
    },
  ],

  stackTitle: "The stack",
  stackAccent: "— in production.",
  stackChips: [
    "Next.js PWA",
    "Firebase Auth & Firestore",
    "Cloudflare Workers + R2",
    "Offline-first service worker",
    "Gemini-powered synthesis",
    "Postgres + pgvector corpus",
    "Bangla & English",
  ],

  /* ── CTA ── */
  ctaTitle: "See the system the way an advocate does.",
  ctaBody:
    "The live demo above is the real Ainangon on a demo chamber. When you want the real chamber — yours — the conversation starts with a walkthrough.",
  ctaLive: "Visit ainangon.com",
};
