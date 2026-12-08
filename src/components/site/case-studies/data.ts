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

export const CHATTA_METRO_CASE = {
  slug: "chattametro",
  name: "Chatta Metro",
  liveUrl: "https://chattametro.com",
  tagline: "Hyper-local multivendor e-commerce for Chattogram, Bangladesh.",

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
