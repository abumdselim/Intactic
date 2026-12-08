/**
 * Case studies data — single source of truth for the /case-studies route
 * (client request, 2026-12-08: "Brainstation-23.com এর অনুকরণে আমাদের
 * এখানে কেস স্টাডী সেকশনটা বানাও").
 *
 * The listing language follows the reference site's case-study index
 * (title, one-paragraph description, date · reading time, filterable
 * topic tags) — rebuilt in the site's own navy card language, never its
 * words or artwork.
 *
 * HONESTY RULE (§2.1.3) — every claim below is grounded in the Chatta
 * Metro codebase (github.com/abumdselim/Chattametro.com, README.md and
 * wrangler.jsonc, reviewed 2026-12-08):
 *   • "25 production pages", "Cloudflare Workers + ASSETS binding",
 *     "TypeScript 5.7", "Vite 6", "Neon serverless Postgres",
 *     "Drizzle ORM", "12 tables", "41 products / 12 shops seed",
 *     "weekly R2 backups (JSONL+gzip+SHA-256 manifest, 12-week
 *     retention)", "PBKDF2 + DB sessions", "one shared seller-shop
 *     template rendered from a typed registry" — all read directly
 *     from the repo's README and configuration.
 *   • Business promises ("24-hour doorstep delivery across Chattogram",
 *     "0% commission vendor onboarding", "verified merchant standards",
 *     "100% genuine product warranty") are the product's own published
 *     positioning (README tagline block).
 *   • No invented outcome metrics (no revenue, traffic or conversion
 *     numbers — none are published anywhere in the repo).
 */

export type CaseStudyCard = {
  slug: string;
  title: string;
  description: string;
  /** Publication date label, as displayed. */
  date: string;
  readTime: string;
  /** Primary industry tag (drives the Industry filter). */
  industry: string;
  /** Topic tags (drive the Topics filter). */
  topics: string[];
  /** Visual for the card (served from /public). */
  image: string;
  imageAlt: string;
  href: string;
  featured?: boolean;
};

export type CaseStudiesPageData = {
  meta: { title: string; description: string };
  hero: {
    breadcrumb: string;
    eyebrow: string;
    headline: string;
    accent: string;
    intro: string;
    statStrip: { value: string; label: string }[];
  };
  cases: CaseStudyCard[];
  cta: { title: string; body: string; button: string };
};

export const CASE_STUDIES_PAGE: CaseStudiesPageData = {
  meta: {
    title: "Case Studies — The evidence, in production",
    description:
      "How Intactic designs, builds and operates real platforms — one case study at a time. Multivendor e-commerce, edge infrastructure and the discipline behind every launch.",
  },
  hero: {
    breadcrumb: "Case Studies",
    eyebrow: "Proof, not promises",
    headline: "Platforms we built,",
    accent: "run and stand behind.",
    intro:
      "Every case study here is a system that actually ships — a live product with real users, real vendors and real infrastructure we operate. No mockups, no invented metrics: just what we built, why it was hard, and how it runs today.",
    statStrip: [
      { value: "Live", label: "Every case is a production system" },
      { value: "100%", label: "Designed & engineered in-house" },
      { value: "24/7", label: "Operated and monitored by our team" },
    ],
  },
  cases: [
    {
      slug: "chattametro",
      title: "Chatta Metro — hyper-local multivendor e-commerce for Chattogram",
      description:
        "A 25-page multivendor commerce platform: vendor onboarding at 0% commission, one reusable storefront template for every seller, edge delivery on Cloudflare Workers, and a serverless Postgres backbone with automated weekly backups.",
      date: "Dec 8, 2026",
      readTime: "6 min read",
      industry: "E-commerce",
      topics: ["Multivendor", "Edge delivery", "Serverless database", "Commerce platform"],
      image: "/case-studies/chattametro/logo.png",
      imageAlt: "Chatta Metro logo",
      href: "/case-studies/chattametro",
      featured: true,
    },
    {
      slug: "shamlai",
      title: "Shamlai — the offline-first Bengali POS that never loses the খাতা",
      description:
        "A shop-management SaaS for Bangladesh's small and medium stores: POS sales, বাকির-খাতা, inventory and reports — all in Bengali, all running without internet. One atomic 7-table transaction per sale, AI that answers from the shop's own data.",
      date: "Dec 8, 2026",
      readTime: "6 min read",
      industry: "Retail SaaS",
      topics: ["Offline-first", "POS", "AI assistant", "Edge infrastructure"],
      image: "/products/shamlai/shamlai-logo.png",
      imageAlt: "Shamlai logo",
      href: "/case-studies/shamlai",
      featured: true,
    },
    {
      slug: "ainangon",
      title: "Ainangon — Bangladesh's first AI-driven chamber management & Legal AI",
      description:
        "A Legal AI platform built for the country's courts: live cause lists, an AI judgment synthesizer, statute-true calculators and the complete law library — 1,687 laws, 7,016 Supreme Court judgments, 48,514 sections — in Bangla and English.",
      date: "Dec 8, 2026",
      readTime: "6 min read",
      industry: "LegalTech",
      topics: ["Legal AI", "Chamber management", "Offline-first", "PWA"],
      image: "/products/ainangon/ainangon-logo.png",
      imageAlt: "Ainangon logo",
      href: "/case-studies/ainangon",
      featured: true,
    },
  ],
  cta: {
    title: "Have a platform of your own to build?",
    body: "The same team that designed, engineered and runs the systems above builds for clients — under one accountable roof, from first sketch to production.",
    button: "Start a conversation",
  },
};

/* ── Chatta Metro — full case study ─────────────────────────── */

export type CaseBullet = {
  title: string;
  body: string;
};

/** Section with titled body bullets (challenge / solution). */
export type CaseSectionData = {
  eyebrow: string;
  title: string;
  accent: string;
  intro?: string;
  body?: string[];
  bullets?: CaseBullet[];
};

/** Section whose bullets are plain strings (results). */
export type CaseTextSection = {
  eyebrow: string;
  title: string;
  accent: string;
  intro?: string;
  bullets?: string[];
};

/** Chip-strip section (stack). */
export type CaseChipSection = {
  eyebrow: string;
  title: string;
  accent: string;
  intro: string;
  chips: string[];
};

/** Hero medallion image for the detail page. */
export type CaseHeroImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** "cover" fills the card (square logos); "contain" letterboxes on a
   *  light panel (wide wordmarks). */
  fit?: "cover" | "contain";
};

/** Shared shape of every case-study detail object (generic template). */
export type CaseStudyDetail = {
  slug: string;
  name: string;
  liveUrl?: string;
  liveLabel?: string;
  meta: { title: string; description: string };
  hero: {
    eyebrow: string;
    headline: string;
    accent: string;
    line: string;
    chips: string[];
  };
  heroImage: CaseHeroImage;
  facts: { value: string; label: string }[];
  overview: CaseSectionData;
  challenge: CaseSectionData;
  solution: CaseSectionData;
  results: CaseTextSection;
  stack: CaseChipSection;
};

export const CHATTA_METRO_CASE = {
  slug: "chattametro",
  name: "Chatta Metro",
  liveUrl: "https://chattametro.com",
  liveLabel: "Visit chattametro.com",
  tagline: "Hyper-local multivendor e-commerce for Chattogram, Bangladesh.",
  heroImage: {
    src: "/case-studies/chattametro/logo.png",
    alt: "Chatta Metro logo",
    width: 1024,
    height: 920,
    fit: "cover",
  } as CaseHeroImage,

  meta: {
    title: "Chatta Metro — multivendor e-commerce, case study",
    description:
      "How Intactic built Chatta Metro: a 25-page multivendor e-commerce platform for Chattogram — 0% commission vendor onboarding, one reusable storefront template for every seller, Cloudflare Workers edge delivery and Neon serverless Postgres with automated weekly backups.",
  },

  hero: {
    eyebrow: "Case study · E-commerce",
    headline: "A marketplace for Chattogram,",
    accent: "delivered from the edge.",
    line: "Chatta Metro is a hyper-local multivendor e-commerce platform built for Chattogram — 24-hour doorstep delivery across the city, 0% commission vendor onboarding, verified merchant standards and a 100% genuine product warranty. Intactic designed, engineered and operates the platform end to end.",
    chips: ["Multivendor", "E-commerce", "Edge delivery", "Serverless"],
  },

  facts: [
    { value: "25", label: "production pages, one shared design system" },
    { value: "12", label: "Postgres tables in the live schema (v1.1)" },
    { value: "0%", label: "seller commission — the onboarding promise" },
    { value: "24h", label: "doorstep delivery promise across Chattogram" },
  ],

  overview: {
    eyebrow: "Overview",
    title: "A city-sized marketplace,",
    accent: "run like one product.",
    body: [
      "Chatta Metro connects Chattogram's local merchants with city shoppers under one verified marketplace — promising 24-hour doorstep delivery, 0% commission seller onboarding and a strict 100% genuine product warranty. The brief was to make a hyper-local marketplace feel as fast and trustworthy as the big national platforms, without losing the neighbourhood identity that makes it work.",
      "Intactic took the platform from blank page to production: the full 25-page experience, the seller and vendor portals, the API layer, the database and the weekly backup discipline — all designed, engineered and operated by the same in-house team.",
    ],
  } as CaseSectionData,

  challenge: {
    eyebrow: "The challenge",
    title: "Sellers come and go —",
    accent: "the storefront can't.",
    bullets: [
      {
        title: "One seller, one page — doesn't scale",
        body: "Every merchant needs a corporate-grade storefront: logo, verified badge, ratings, address, delivery promise, product tabs and trust chips. Hand-building a page per seller would make onboarding slow and the codebase fragile.",
      },
      {
        title: "Speed is the product",
        body: "Shoppers in Chattogram compare Chatta Metro against national platforms. Every second of load time is trust leaking away — the platform had to load near-instantly on mid-range phones and patchy connections.",
      },
      {
        title: "Trust must be visible",
        body: "Verified merchants, genuine-product warranty, 7-day returns — the promises only work if shoppers can see them enforced everywhere: badges on shops, warranty blocks on products, policy pages that are honest and reachable.",
      },
      {
        title: "Data that survives mistakes",
        body: "Orders, sessions, sellers and the catalog live in one database. A lost database would be a lost marketplace — backup and restore had to be automated and rehearsed, not aspirational.",
      },
    ],
  } as CaseSectionData,

  solution: {
    eyebrow: "What we built",
    title: "One template, every seller —",
    accent: "and an edge under all of it.",
    bullets: [
      {
        title: "The reusable seller-shop system",
        body: "A single shared storefront template renders any seller's shop from a typed registry — logo card, verified badge, ratings with review breakdowns, physical shop address, delivery promise, trust chips and three tabs (Products, About Shop, Reviews). Onboarding a seller is one registry entry plus product-map rows; every page, directory card and review system updates automatically. No duplicated pages, ever — it's a written invariant in the codebase.",
      },
      {
        title: "A 25-page MPA tuned for the edge",
        body: "The storefront is a multi-page application — 25 production pages from flash-sale homepage to five-stage order tracker — built with TypeScript 5.7 and Vite 6's multi-page inputs, served by Cloudflare Workers with static assets and the /api routes in the same worker. Pages load from the edge, near-instantly, with zero layout shift.",
      },
      {
        title: "Vendor onboarding at 0% commission",
        body: "A dedicated seller portal sells the proposition itself: a live dashboard preview with animated counters, a personal-website-versus-Chatta-Metro comparison matrix, six core value cards and a four-step onboarding roadmap — with an 11-digit BD phone-validated registration form and a WhatsApp prefill launcher.",
      },
      {
        title: "The full buyer journey",
        body: "Facet-filtered catalogs (price, ratings, brands) with URL-synced state, a cart with free-delivery meter and voucher engine, checkout with inside/outside-Chattogram delivery and COD plus bKash, Nagad and card payments, a wishlist with one-click cart transfer, and a real-time five-stage shipment tracker by order ID or phone number.",
      },
      {
        title: "Serverless Postgres, backed up like it matters",
        body: "The backbone is Neon serverless Postgres accessed through Drizzle ORM — a 12-table schema covering customers, sessions, sellers and the catalog. Auth uses PBKDF2 password hashing with database-backed sessions. Every Sunday, a scheduled worker exports the full database as JSONL + gzip with a SHA-256 manifest into R2, retaining 12 weeks — and the restore path is documented and rehearsed, not theoretical.",
      },
    ],
  } as CaseSectionData,

  results: {
    eyebrow: "Results",
    title: "What's true",
    accent: "today.",
    intro:
      "We don't publish invented success metrics. What we can state is exactly what the platform does in production right now:",
    bullets: [
      "A live marketplace at chattametro.com and www.chattametro.com, routed through Cloudflare Workers with SSL.",
      "25 production pages maintained under one design system, with a custom branded 404 and an identical header and footer on every page.",
      "A seller directory and per-seller storefronts rendered from one template — new merchants launch without any new page code.",
      "An API layer with health, registration, login and session endpoints (PBKDF2 + DB sessions) co-deployed with the storefront.",
      "Weekly automated full-database backups with verified integrity (SHA-256 manifest) and a proven restore path.",
      "A strangler-fig SSR migration already in motion: routes move to worker-rendered pages one by one, with the legacy HTML kept as a hot fallback.",
    ],
  } as CaseTextSection,

  stack: {
    eyebrow: "Under the hood",
    title: "The stack",
    accent: "we chose, and why.",
    intro:
      "Chosen for one thing: a small in-house team must be able to run the whole platform — front end, API, database and backups — without a dedicated infrastructure department.",
    chips: [
      "TypeScript 5.7",
      "Vite 6 (MPA build)",
      "Cloudflare Workers + ASSETS",
      "Neon serverless Postgres",
      "Drizzle ORM",
      "PBKDF2 + DB sessions",
      "R2 weekly backups (cron)",
      "Vitest unit + integration",
      "Lucide iconography",
      "CSS3 design tokens",
    ],
  } as CaseChipSection,
};

/* ── Shamlai — full case study ──────────────────────────────── */

/**
 * HONESTY RULE (§2.1.3) — every claim below is grounded in the Shamlai
 * codebase (github.com/abumdselim/Shamlai, README.md, reviewed
 * 2026-12-08) and the already-published /products/shamlai copy:
 *   • "7-table atomic transaction", "20-action RBAC matrix",
 *     "outbox + idempotency sync, double-entry protection, monthly
 *     recovery drill", "local Bengali sentence engine (0 cost,
 *     0 hallucination)", "balance = SUM over immutable ledger entries",
 *     "SMS gateways (Greenweb, BulkSMSBD, MimSMS)", "ZXing WASM barcode
 *     scanning", "80mm thermal receipt printing" — the product's own
 *     README and the verified shamlai-data.ts copy.
 *   • Stack facts (Next.js 16.4, React 19, Tailwind 4, custom SVG
 *     charts, Cloudflare Workers via OpenNext, D1 versioned migrations,
 *     R2 native binding, KV fail-open rate limit, Workers AI + Gemini
 *     voice, GitHub Actions CI with tsc/lint/vitest gates + cache
 *     purge, CSRF origin gate, Turnstile, TOTP 2FA) — README Tech
 *     Stack, Domain/Routing and Deployment sections.
 *   • "No external database server or paid SaaS — everything on one
 *     Cloudflare account's native bindings (D1/KV/R2/AI)" — README.
 *   • No user counts, revenue or pricing claims.
 */
export const SHAMLAI_CASE: CaseStudyDetail = {
  slug: "shamlai",
  name: "Shamlai",
  liveUrl: "https://shamlai.app",
  liveLabel: "Visit shamlai.app",

  meta: {
    title: "Shamlai — offline-first Bengali POS, case study",
    description:
      "How Intactic built Shamlai: an offline-first Bengali POS and বাকির-খাতা SaaS for Bangladesh's small shops — one atomic 7-table transaction per sale, AI grounded in the shop's own data, and the whole platform on Cloudflare's native bindings.",
  },

  hero: {
    eyebrow: "Case study · Retail SaaS",
    headline: "The shop that sells",
    accent: "even offline.",
    line: "Shamlai is an offline-first Bengali POS and বাকির-খাতা SaaS for Bangladesh's small and medium shops — POS sales, credit ledger, inventory, expenses and reports, all in Bengali, all running without internet. Designed, engineered and operated end to end by Intactic.",
    chips: ["Offline-first", "POS", "বাকির-খাতা", "AI assistant", "Bengali UX"],
  },

  heroImage: {
    src: "/products/shamlai/shamlai-logo.png",
    alt: "Shamlai logo",
    width: 640,
    height: 640,
    fit: "cover",
  },

  facts: [
    { value: "7", label: "tables in one atomic sale transaction" },
    { value: "20", label: "server-enforced RBAC permission actions" },
    { value: "0", label: "external database servers — all Cloudflare native" },
    { value: "100%", label: "Bengali UI — টাকা-পয়শায়, ঢাকা-ঘড়িতে" },
  ],

  overview: {
    eyebrow: "Overview",
    title: "Built for the shop",
    accent: "as it actually is.",
    body: [
      "Retail in Bangladesh runs on credit, cash and patchy connectivity. A small shop's day includes load-shedding, dead zones and a customer buying চিনি on বাকি for the third time this month. Most shop software pretends none of that exists — Shamlai is designed around it: a POS that keeps selling when the internet drops, a credit ledger that is a core module rather than an afterthought, and an interface entirely in Bengali.",
      "Intactic designed, engineered and operates Shamlai end to end: the landing and registration, the owner/manager/salesman panel, the platform-admin engine, the AI assistant, and the whole Cloudflare infrastructure underneath it.",
    ],
  },

  challenge: {
    eyebrow: "The challenge",
    title: "Connectivity is optional —",
    accent: "correctness is not.",
    bullets: [
      {
        title: "The network will drop — sales must not",
        body: "Shops sell through load-shedding and dead zones. The POS had to keep writing sales offline and reconcile them later — without ever double-counting a single receipt.",
      },
      {
        title: "বাকির খাতা is the spine of the business",
        body: "Credit is how Bangladesh actually sells. Every customer needs an account with a running balance, partial collections over weeks, and a history the owner can trust — the ledger can never drift.",
      },
      {
        title: "One wrong stock count ruins trust",
        body: "A sale touches the receipt, the stock and the customer's ledger at once. If those updates can drift apart, the books quietly rot — the classic failure of shop software.",
      },
      {
        title: "AI in Bengali, without hallucination",
        body: "Owners want to type a Bengali sentence and have the sale written. A generative model inventing items or prices is unacceptable in a financial tool — the language understanding had to be deterministic.",
      },
    ],
  },

  solution: {
    eyebrow: "What we built",
    title: "An honest machine",
    accent: "for an honest trade.",
    bullets: [
      {
        title: "Offline-first sync that is actually tested",
        body: "The app writes to a local outbox and syncs with idempotency keys when the network returns — double-entry protection means a sale queued twice still lands once. And it is not just claimed: a monthly recovery-drill test exercises the whole path.",
      },
      {
        title: "One atomic sale",
        body: "A checkout is a single 7-table D1 batch: the sale is written, stock is cut, the customer's ledger is updated and a gapless receipt number is issued in the same transaction. Stock can never drift from sales — the bug class simply cannot occur.",
      },
      {
        title: "বাকির-খাতা as a first-class module",
        body: "The balance truth is a SUM over immutable ledger entries — never a cached number that can drift. Partial collections keep a complete audit trail, and every entry can carry an SMS receipt through local gateways (Greenweb, BulkSMSBD, MimSMS or a custom endpoint).",
      },
      {
        title: "AI that answers from the shop's own data",
        body: "Bengali sentences become sales through a local engine — zero cost, zero hallucination. The cloud assistant is grounded strictly in store data (Cloudflare Workers AI), with a daily briefing and voice commands (Gemini transcription) for hands-free use at a busy counter.",
      },
      {
        title: "The whole platform on Cloudflare's native bindings",
        body: "Next.js 16.4 on Workers via OpenNext; D1 SQLite with versioned migrations as the source of truth; R2 for media with a native binding; KV only for fail-open rate limiting. No external database server, no paid SaaS dependency — one account runs everything.",
      },
      {
        title: "Access control a shop can actually use",
        body: "Owner, manager and salesman roles over a 20-action server-enforced permission matrix, with revocable session cookies. A CSRF origin gate with a fixed allowlist, Cloudflare Turnstile guarding registration and TOTP 2FA on the platform-admin engine.",
      },
    ],
  },

  results: {
    eyebrow: "Results",
    title: "What's true",
    accent: "today.",
    intro:
      "No invented success metrics — what we can state is exactly what the platform does in production right now:",
    bullets: [
      "A live SaaS at shamlai.app — landing, registration and the RBAC panel at /dashboard, platform-admin engine at /engine.",
      "POS with 80mm thermal receipt printing straight from the browser and in-browser barcode scanning via WASM (ZXing) — no native app.",
      "Inventory with stock movements, restock, adjustments and low-stock alerts; P&L computed from per-item cost snapshots.",
      "Every push to main is gated by tsc + ESLint + Vitest, applies D1 migrations idempotently, deploys and purges the edge cache automatically via GitHub Actions.",
      "The offline recovery path is exercised by a scheduled monthly drill test, not just documented.",
      "Full JSON export on every plan — the shop's data belongs to the shop (the F-02 policy, stated in the product).",
    ],
  },

  stack: {
    eyebrow: "Under the hood",
    title: "The stack",
    accent: "we chose, and why.",
    intro:
      "One Cloudflare account, native bindings end to end, and a chart library count of zero — every chart is a custom SVG. The stack exists so a small team can run the whole platform forever.",
    chips: [
      "Next.js 16.4 (App Router)",
      "React 19",
      "TypeScript 5",
      "Tailwind CSS 4",
      "Cloudflare Workers (OpenNext)",
      "Cloudflare D1 (SQLite)",
      "R2 native binding",
      "Workers AI",
      "Gemini voice",
      "ZXing WASM",
      "GitHub Actions CI",
    ],
  },
};

/* ── Ainangon — full case study ─────────────────────────────── */

/**
 * HONESTY RULE (§2.1.3) — every claim below is grounded in the Ainangon
 * codebase and its public landing (ainangon.com) as already verified in
 * ainangon-data.ts (December 2026):
 *   • "1,687 laws / 7,016 Supreme Court judgments / 48,514 sections" —
 *     the product's own published corpus numbers.
 *   • "Bangladesh's first AI-driven chamber management system and Legal
 *     AI" — the directed positioning claim, same as the home flagship.
 *   • Feature copy (live cause lists and hearing countdowns, AI judgment
 *     synthesizer: ratio decidendi, obiter dicta, material facts,
 *     statutory provisions, precedents relied on; statute-true
 *     calculators: Court Fees Act 1870, Limitation Act 1908, Penal Code
 *     1860 bail schedule; complete law library in Bangla and English)
 *     follows the product's own docs.
 *   • The live demo embeds the REAL system (same build as ainangon.com,
 *     mounted at /ainangon-live) on a demo walkthrough with synthetic
 *     data — never a mock-up.
 *   • Stack facts (Next.js PWA, Firebase Auth/Firestore, Cloudflare
 *     Workers + R2 snapshot sync, offline-first service worker) come
 *     from the deployment configuration in the repo.
 *   • No user counts, revenue or pricing claims.
 */
export const AINANGON_CASE: CaseStudyDetail = {
  slug: "ainangon",
  name: "Ainangon",
  liveUrl: "https://ainangon.com",
  liveLabel: "Visit ainangon.com",

  meta: {
    title: "Ainangon — AI chamber management & Legal AI, case study",
    description:
      "How Intactic built Ainangon: Bangladesh's first AI-driven chamber management system and Legal AI — live cause lists, judgment synthesis, statute-true calculators and a 1,687-law corpus in Bangla and English, offline-first.",
  },

  hero: {
    eyebrow: "Case study · LegalTech",
    headline: "The advocate's chamber,",
    accent: "run on Legal AI.",
    line: "Ainangon is Bangladesh's first AI-driven chamber management system and Legal AI — live cause lists, hearing countdowns, an AI judgment synthesizer, statute-true calculators and the complete law library, in Bangla and English. Designed, engineered and operated end to end by Intactic.",
    chips: ["Legal AI", "Chamber management", "Offline-first", "PWA", "Bangla + English"],
  },

  heroImage: {
    src: "/products/ainangon/ainangon-logo.png",
    alt: "Ainangon logo",
    width: 1400,
    height: 284,
    fit: "contain",
  },

  facts: [
    { value: "1,687", label: "laws in the corpus" },
    { value: "7,016", label: "Supreme Court judgments" },
    { value: "48,514", label: "sections indexed" },
    { value: "2", label: "languages — Bangla and English, one corpus" },
  ],

  overview: {
    eyebrow: "Overview",
    title: "Legal practice,",
    accent: "carried by software.",
    body: [
      "An advocate's chamber runs on material that is scattered by nature: cause lists buried in court websites, hearings remembered in someone's head, judgments half-remembered from law school, calculators done by hand. Ainangon pulls that whole practice into one system — chamber management and Legal AI built specifically for Bangladesh's courts, in Bangla and English.",
      "Intactic designed, engineered and operates Ainangon end to end: the corpus pipeline, the AI features, the chamber tools, and the offline-first PWA architecture that survives a courtroom basement.",
    ],
  },

  challenge: {
    eyebrow: "The challenge",
    title: "The law is exact —",
    accent: "software must be too.",
    bullets: [
      {
        title: "A hallucinated statute is a professional disaster",
        body: "In legal work a wrong citation is worse than no citation. Any AI feature touching the law had to be grounded in the real corpus — with calculators following the actual acts, not a model's guess.",
      },
      {
        title: "Courtrooms have no Wi-Fi",
        body: "Hearings happen in basements and packed courtrooms with no connectivity. The chamber's tools had to work fully offline and reconcile later — a judge's cause list cannot depend on the network.",
      },
      {
        title: "The corpus is bilingual and enormous",
        body: "1,687 laws, 7,016 Supreme Court judgments, 48,514 sections — across Bangla and English. Search, synthesis and citations had to work across both languages of one corpus.",
      },
      {
        title: "The chamber day is unforgiving",
        body: "Live cause lists, hearing countdowns, dockets and client files all move together, daily. The system had to make the morning of a hearing calmer, not add another thing to maintain.",
      },
    ],
  },

  solution: {
    eyebrow: "What we built",
    title: "One system for",
    accent: "the whole practice.",
    bullets: [
      {
        title: "Chamber management, live",
        body: "Cause lists that update live, hearing countdowns, dockets and case files in one place — the courtroom iPad in the morning, the chamber PC in the afternoon, the same system on both.",
      },
      {
        title: "The AI judgment synthesizer",
        body: "Point it at a judgment and it extracts the structure a lawyer actually needs: ratio decidendi, obiter dicta, material facts, the statutory provisions engaged and the precedents relied on — grounded in the corpus, not invented.",
      },
      {
        title: "Statute-true calculators",
        body: "Court fees under the Court Fees Act 1870, limitation under the Limitation Act 1908, bail schedules under the Penal Code 1860 — computed from the acts themselves, so the numbers hold up in chamber and in court.",
      },
      {
        title: "The complete law library, bilingual",
        body: "1,687 laws, 7,016 Supreme Court judgments and 48,514 indexed sections, searchable across Bangla and English — the corpus that grounds every AI feature in the product.",
      },
      {
        title: "Offline-first PWA architecture",
        body: "A Next.js PWA with an offline-first service worker, Firebase authentication over Firestore, and Cloudflare Workers with R2 snapshot sync — the chamber's data follows the advocate across devices and survives dead zones.",
      },
    ],
  },

  results: {
    eyebrow: "Results",
    title: "What's true",
    accent: "today.",
    intro:
      "No invented success metrics — what we can state is exactly what the platform does in production right now:",
    bullets: [
      "A live product at ainangon.com, with the corpus numbers published on its own landing page.",
      "The public demo embeds the REAL system — the same build that serves ainangon.com, mounted and running a demo walkthrough session on synthetic data. Never a mock-up.",
      "Live cause lists, hearing countdowns and chamber dockets working offline, with R2 snapshot sync across devices.",
      "Real captures of the running system (dashboard, cases, tablet) used across the marketing site — no mock-ups anywhere.",
      "The complete law library in Bangla and English grounding every AI feature in the product.",
    ],
  },

  stack: {
    eyebrow: "Under the hood",
    title: "The stack",
    accent: "we chose, and why.",
    intro:
      "Chosen for the same reason as everything we build: the system must run where legal work actually happens — offline, bilingual, and on devices advocates already carry.",
    chips: [
      "Next.js PWA",
      "Offline-first service worker",
      "Firebase Auth",
      "Firestore",
      "Cloudflare Workers",
      "R2 snapshot sync",
      "Noto Serif Bengali",
      "Bangla + English corpus",
    ],
  },
};
