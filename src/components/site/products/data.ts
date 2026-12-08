/**
 * Products page data — single source of truth for the /products route
 * (roadmap item 2, AGENT_INSTRUCTIONS.md §5: "Products (#products) — the
 * 4 live products; no invented metrics").
 *
 * HONESTY RULE (§2.1.3) — READ BEFORE EDITING:
 *   The company fact is "04 live products in production, 100% in-house".
 *   The individual product NAMES, categories and stories are NOT yet
 *   published by the client — every `name` below is an explicitly marked
 *   PLACEHOLDER slot ("Product 01"…"Product 04"). Replace the placeholders
 *   with the client's real product names + copy when provided; until then
 *   the visible copy stays deliberately generic and makes no factual claim
 *   about any individual product (no invented users, metrics, launches or
 *   categories). Stats used on the page come from the company-true set
 *   (04 live products · 100% in-house · 4.9/5 rating · 98% returning
 *   clients) — the same facts the home page already publishes.
 *
 * Structure is the proven industry-page language (brand-inspired
 * quality bar, our own corporate voice — nothing copied).
 */

export type ProductSlot = {
  index: string; // "01"–"04"
  /** Real product name once the client data lands; slots stay marked. */
  name: string;
  status: string;
  blurb: string;
  icon: string; // PRODUCT_ICONS key (see ./icons.tsx)
  /** Detail page route for slots that already have their story written. */
  href?: string;
  /** One-line subtitle for the hero board row. */
  line?: string;
};

export type ProductStep = {
  title: string;
  body: string;
};

export type ProductProof = {
  icon: string;
  title: string;
  body: string;
};

export const PRODUCTS_PAGE = {
  meta: {
    title: "Our products",
    description:
      "Four products of our own live in production today — designed, engineered and operated end-to-end by Intactic's in-house team. Meet the portfolio and the discipline behind it.",
  },
  hero: {
    breadcrumb: "Products",
    eyebrow: "Our own software",
    headline: "Built by us,",
    accent: "proven in production.",
    intro:
      "Intactic doesn't only build for clients. Four products of our own live in production today — designed, engineered and operated by the same in-house team that carries the 4.9/5 client rating. Running our own software is how we keep that standard honest.",
    chips: [
      "Designed in-house",
      "Engineered in-house",
      "Operated in-house",
      "Evolved continuously",
    ],
  },
  stats: [
    { value: "04", label: "Live products in production" },
    { value: "100%", label: "In-house design & engineering" },
    { value: "4.9/5", label: "Average client rating, 2024–2026" },
  ],
  portfolioTitle: "The portfolio,",
  portfolioAccent: "one standard.",
  portfolioIntro:
    "Four slots, four products in production — each one designed from the first sketch, engineered for scale and operated long after launch. All four stories are published here (Ainangon, Shamlai, Pdfing Pro, Pharmasys), and the standard behind them is the one you can audit on a call.",
  products: [
    {
      index: "01",
      // REAL DATA — the client's flagship 01 (2026-12-08). Claims grounded
      // in the Ainangon codebase/landing; see ./ainangon-data.ts.
      name: "Ainangon",
      status: "Live — ainangon.com",
      blurb:
        "Bangladesh's first AI-driven chamber management system and Legal AI — live cause lists across the country's courts, judgment synthesis, statute-true calculators and the complete law library in Bangla and English. Designed, engineered and operated end-to-end by Intactic.",
      icon: "intelligence",
      href: "/products/ainangon",
      line: "Chamber management · Legal AI · বাংলা-ইংরেজি",
    },
    {
      index: "02",
      // REAL DATA — the client's flagship 02 (2026-12-03). Claims grounded
      // in the Shamlai codebase/docs; see ./shamlai-data.ts.
      name: "Shamlai",
      status: "Live — shamlai.app",
      blurb:
        "An AI-native shop management platform for Bangladeshi retail — Bengali-first POS, the baki khata credit ledger, offline-first PWA, and an AI manager that runs the daily routine on real ledger data. Designed, engineered and operated end-to-end by Intactic.",
      icon: "platform",
      href: "/products/shamlai",
      line: "AI shop management · POS · বাকির খাতা",
    },
    {
      index: "03",
      // REAL DATA — the client's flagship 03 (2026-12-08). Claims grounded
      // in the Pdfing Pro codebase and its own published landing/privacy
      // copy; see ./pdfingpro-data.ts.
      name: "Pdfing Pro",
      status: "Live — pdfingpro.intactic.net",
      blurb:
        "A privacy-focused suite of 109 free PDF tools — merge, split, convert, compress, OCR, sign and redact, all processed in your browser so your files never leave your device. Designed, engineered and operated end-to-end by Intactic.",
      icon: "app",
      href: "/products/pdfingpro",
      line: "Privacy-first PDF suite · 109 tools · browser-local",
    },
    {
      index: "04",
      // REAL DATA — the client's flagship 04 (2026-12-08). Claims grounded
      // in the Pharmasys codebase and its own published README/AGENDA
      // numbers; see ./pharmasys-data.ts.
      name: "Pharmasys",
      status: "Live — pharmasys.app",
      blurb:
        "An AI-driven pharmacy management system with offline-first infrastructure — a 25,929-medicine Bangladeshi database, DGDA regulatory shield, unit-fraction billing that loses nothing on broken packs, and instant generic alternatives. Designed, engineered and operated end-to-end by Intactic.",
      icon: "platform",
      href: "/products/pharmasys",
      line: "AI pharmacy ERP · 25,929 medicines · offline-first",
    },
  ] as ProductSlot[],
  runTitle: "How our products",
  runAccent: "are run.",
  runIntro:
    "Our own software runs through the exact arc we sell — because a company that ships product for clients should be able to point at its own production stack as the reference.",
  run: [
    {
      title: "Designed from the first sketch",
      body: "Every product starts as UX architecture and interface craft, not as a feature backlog. The same design-led process clients hire us for is applied to our own stack first — so the reference is real, not theoretical.",
    },
    {
      title: "Engineered for production, not demos",
      body: "Typed codebases, clean architecture, monitoring and release discipline from day one. Our products carry real users, which means every engineering shortcut we refuse to take has a visible reason.",
    },
    {
      title: "Operated like a client engagement",
      body: "Support, analytics, performance tuning and roadmap reviews run on the same rhythms we run for clients. Our own products get no special treatment — they get the standard, measured.",
    },
    {
      title: "Improved in steady iterations",
      body: "Two-week iteration cycles, each one ending in working software in front of real users. The loop keeps the portfolio honest: features earn their place by usage, not by opinion.",
    },
  ] as ProductStep[],
  proofTitle: "What the portfolio",
  proofAccent: "proves.",
  proofIntro:
    "The products are the evidence behind the promises on the home page — each one maps to a claim we make in every proposal.",
  proofs: [
    {
      icon: "design",
      title: "Design-led is a practice, not a slogan",
      body: "Our own interfaces are built by the same designers who shape client work — the portfolio is the standing proof that the craft starts at home.",
    },
    {
      icon: "team",
      title: "One team, zero hand-offs",
      body: "Strategy, design, engineering and operations sit in one in-house team. Nothing is lost between agencies, and every decision stays product-led.",
    },
    {
      icon: "live",
      title: "We run what we ship",
      body: "Four products in production mean we carry pager-duty knowledge of uptime, releases and real-user behavior — experience that transfers directly to client work.",
    },
    {
      icon: "retention",
      title: "The standard compounds",
      body: "The same discipline behind our own products is why 98% of clients return for more work — quality that survives contact with production.",
    },
  ] as ProductProof[],
  ctaTitle: "Have a product of your own to build?",
  ctaBody:
    "The team that designs, engineers and operates our own portfolio is the team your project gets. Bring the idea — we'll map the shortest honest route to production.",
} as const;

export type ProductsPageData = typeof PRODUCTS_PAGE;
