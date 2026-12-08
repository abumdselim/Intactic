/**
 * Pharmasys — flagship product (slot 04 of the flagship series) detail data.
 * Single source of truth for the /products/pharmasys route and its portfolio
 * card on /products.
 *
 * HONESTY RULE (§2.1.3) — every claim below is grounded in the Pharmasys
 * codebase and its own published numbers (pharmasys.app, December 2026):
 *   • "25,929 medicines" — the catalog count published on the product's own
 *     README/AGENDA (data/bangladesh_medicines.db, 25,929 rows; catalog.html
 *     browser). The client's directed one-liner rounds this to "20K+".
 *   • "AI-driven pharmacy management" — the product's own positioning
 *     ("বাংলাদেশের প্রথম এআই-পাওয়ার্ড ফার্মেসি ERP" — Bangladesh's first
 *     AI-powered pharmacy ERP/POS, README) and the client's directed claim.
 *   • "Offline-first" — the product's own markers: "100% OFFLINE CAPABLE",
 *     "DGDA ALIGNED · 100% OFFLINE READY", the agentic local-brain section
 *     of dashboard/index.html, and the client's one-liner.
 *   • DGDA numbers (7,529+ DAR registrations, 334 factory licenses, 1,893
 *     antibiotic flags, 282 controlled narcotics, 11,593 packshots with
 *     9,700+ AI-refined live on cdn.pharmasys.app) — the product's own
 *     published dataset statistics (README).
 *   • The five solved problems (unit fraction economics for পিস-পাতা-বক্স,
 *     instant generic alternatives & price-saver finder, DGDA mobile-court
 *     regulatory shield, prescription sentinel for antibiotics/narcotics,
 *     visual packshot confirmation) follow the README's problem list.
 *   • Stack facts (Cloudflare Workers + D1 + R2 CDN, SQLite WAL, vanilla-JS
 *     reactive architecture with zero npm dependencies, LaMa AI inpainting
 *     packshot pipeline) come from the repo (dashboard/_worker.js, AGENDA.md,
 *     README tech-stack section).
 *   • Screenshots (home.png, catalog.png, compare.png) are real captures of
 *     the running system at pharmasys.app taken 2026-12-08.
 *   • No user counts, revenue or pricing claims.
 */

export const PHARMASYS_PRODUCT = {
  slug: "pharmasys",
  index: "04",
  name: "Pharmasys",
  tagline: "The AI-driven pharmacy ERP built for Bangladesh's counters.",
  status: "Live — pharmasys.app",
  liveUrl: "https://pharmasys.app",
  blurb:
    "An AI-driven pharmacy management system with offline-first infrastructure — a 25,929-medicine Bangladeshi database, DGDA regulatory shield, unit-fraction billing that loses nothing on broken packs, and instant generic alternatives. Designed, engineered and operated end-to-end by Intactic.",
  icon: "platform",

  meta: {
    title: "Pharmasys — AI-driven pharmacy management",
    description:
      "Pharmasys is Intactic's flagship product: the AI-driven, offline-first pharmacy management system with a 25,929-medicine Bangladeshi database, DGDA regulatory shield and unit-fraction billing. Live at pharmasys.app.",
  },

  /* ── HERO — minimal by design (the home flagship recipe: title, one
        line, the wordmark, CTAs) ── */
  hero: {
    breadcrumb: "Pharmasys",
    eyebrow: "Flagship product · 04",
    headline: "The pharmacy, run on",
    accent: "verified data.",
    line: "AI-driven pharmacy management with offline-first infrastructure — 25,929 Bangladeshi medicines, DGDA-aligned compliance and billing that understands broken packs. Live at pharmasys.app.",
    logo: "/products/pharmasys/pharmasys-logo.png",
  },

  stats: [
    { value: "25,929", label: "Medicines in the database" },
    { value: "7,529+", label: "DGDA DAR numbers verified" },
    { value: "100%", label: "Offline capable at the counter" },
  ],

  /* ── FEATURE TOUR — one block per capability group, each with its own
        real capture of the running system ── */
  tourTitle: "Built for the counter,",
  tourAccent: "not the demo.",
  tourIntro:
    "Every capability answers a problem Bangladeshi pharmacies lose money to every day. These are real captures of the running system — the same build that serves pharmasys.app.",

  featureTour: [
    {
      no: "01",
      title: "The whole pharmacy in one system",
      body: "Pharmasys opens onto the full ERP — POS and storefront, inventory, purchase, billing and reports, backed by a 25,929-medicine database of Bangladeshi brands with prices, manufacturers, generic compositions and DGDA registration data. It installs on the shop's own hardware and keeps working when the internet doesn't.",
      bullets: [
        "POS, inventory, purchase and reporting in one reactive app",
        "Offline-first — 100% capable without connectivity",
        "Auth, stock, sales and summaries on a real D1 backend",
      ],
      shot: {
        src: "/products/pharmasys/home.png",
        alt: "The Pharmasys landing — the AI POS V5 demo breaking a prescription into priced strip and loose units.",
        caption:
          "The product's own landing, running the POS demo on a real prescription.",
      },
    },
    {
      no: "02",
      title: "25,929 medicines, DGDA-verified",
      body: "The database browser puts the country's medicine market behind one search — brands, generics, manufacturers, strengths and prices, filtered against the government's DGDA catalog. 7,529+ DAR registration numbers and 334 factory licences are built in, and 9,700+ AI-refined packshots let the counter confirm the exact pack by eye.",
      bullets: [
        "DGDA-aligned catalog with DAR number and price filters",
        "1,893 antibiotic and 282 controlled-narcotics alert flags",
        "11,593 real packshots — 9,700+ AI-refined and live on the CDN",
      ],
      shot: {
        src: "/products/pharmasys/catalog.png",
        alt: "The Pharmasys catalog explorer — 25,929 medicines with brand cards, packshots and DAR verification.",
        caption:
          "The database explorer — every card verified against the DGDA registry.",
      },
    },
    {
      no: "03",
      title: "AI that knows the old way loses money",
      body: "The AI layer is trained on the ground realities: billing broken packs of পিস-পাতা-বক্স with zero rounding loss, finding the same generic molecule when a prescribed brand is out of stock, warning at the counter before antibiotics and schedule narcotics cross the line, and checking every purchase against the DGDA mobile-court rules.",
      bullets: [
        "Unit-fraction engine — piece, pata and box billing at 0% rounding loss",
        "1-click generic alternatives and price-saver finder",
        "Prescription sentinel — instant antibiotic & narcotic warnings",
      ],
      shot: {
        src: "/products/pharmasys/compare.png",
        alt: "The Pharmasys AI comparison — legacy system pain points beside Pharmasys AI recommendations.",
        caption:
          "The product's own comparison: how the legacy counter fails, how the AI answers.",
      },
    },
  ],

  /* ── REGULATORY (dark) — the DGDA shield ── */
  privacyTitle: "Compliance is",
  privacyAccent: "built into the ledger.",
  privacyIntro:
    "Pharmacy retail in Bangladesh runs under DGDA mobile courts, DAR registration rules and narcotics schedules. Pharmasys carries the regulator inside the system instead of leaving it to memory and paper — every medicine, licence and alert is checked against the official registry.",
  privacyModels: [
    {
      name: "Registry",
      body: "7,529+ official DGDA DAR registration numbers and 334 tracked pharmaceutical factory licences ship inside the database, so the counter sells against the government registry, not against a guess.",
    },
    {
      name: "Alerts",
      body: "1,893 antibiotic flags and 282 controlled narcotics are fenced with instant counter warnings and tracked dispensing — the prescription sentinel catches what a busy shift forgets.",
    },
    {
      name: "Proof",
      body: "Packshot confirmation and DAR lookups give the shop a defensible record for every transaction — the evidence a DGDA mobile court asks for is already in the system.",
    },
  ],

  /* ── PLATFORM — offline-first, agentic, zero-bloat ── */
  platformTitle: "Offline-first,",
  platformAccent: "by architecture.",
  platformIntro:
    "A pharmacy can't stop selling because the internet dropped. Pharmasys runs on the shop's own machine with local-first data, an agentic AI brain that executes function calls offline, and a Cloudflare edge that syncs when the connection returns.",
  platformBullets: [
    "100% offline capable — the counter never waits for the network",
    "Agentic AI with offline function calling — billing, ledgers and printing without connectivity",
    "Syncs to the Cloudflare edge when the connection returns",
    "Zero-npm vanilla-JS reactive architecture — fast on low-end shop hardware",
    "Thermal printing, due-ledger (baki) and shift reports built in",
  ],

  stackTitle: "Under the hood",
  stackAccent: "the honest stack.",
  stackIntro:
    "The stack is engineered for the machine the pharmacy already owns: a local database tuned for instant answers, an AI pipeline that fixes the country's messy medicine imagery at source, and a serverless edge that carries the heavy data so the shop doesn't have to.",
  stackChips: [
    "SQLite (WAL) local-first",
    "Cloudflare Workers + D1",
    "Cloudflare R2 CDN packshots",
    "LaMa AI inpainting pipeline",
    "Vanilla JS reactive architecture",
    "Tailwind CSS",
    "Offline function calling",
    "DGDA registry integration",
  ],

  ctaTitle: "The counter deserves better software.",
  ctaBody:
    "Open Pharmasys and walk the same database, the same AI and the same DGDA shield Bangladeshi pharmacies run every day. The team that designed, engineered and operates it is the same in-house team Intactic brings to every engagement.",
  ctaLive: "pharmasys.app",
  ctaContact: "Start the conversation",
} as const;

export type PharmasysProductData = typeof PHARMASYS_PRODUCT;
