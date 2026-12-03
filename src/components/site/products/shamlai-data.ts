/**
 * Shamlai — flagship product (slot 01) detail data. Single source of truth
 * for the /products/shamlai route and the portfolio card on /products.
 *
 * HONESTY RULE (§2.1.3) — every claim below is grounded in the Shamlai
 * codebase and its public docs (shamlai.app, November 2026):
 *   • "1,000+ automated tests" — the repo's own README gate (tsc + eslint +
 *     vitest must be green before every deploy).
 *   • "28 AI tools" — the agent tool registry count in the AI system docs.
 *   • "3 staff roles" — owner / manager / salesman RBAC matrix.
 *   • No user counts, revenue or "first in Bangladesh" claims — those are
 *     not published facts and are never invented here.
 */

export const SHAMLAI_PRODUCT = {
  slug: "shamlai",
  index: "01",
  name: "Shamlai",
  banglaName: "সামলাই",
  tagline: "The AI-powered shop manager, built for Bangladesh.",
  status: "Live — shamlai.app",
  liveUrl: "https://shamlai.app",
  blurb:
    "An AI-native shop management platform for Bangladesh's retail shops — POS billing, the credit-ledger (baki khata), inventory, expenses and an AI manager that runs the daily routine in Bengali, on and offline.",
  icon: "platform",

  meta: {
    title: "Shamlai — AI-powered shop management",
    description:
      "Shamlai is Intactic's flagship product: an AI-native shop management platform for Bangladeshi retail — Bengali-first POS, the baki khata credit ledger, offline-first PWA and an AI manager that runs the daily routine. Live at shamlai.app.",
  },

  hero: {
    breadcrumb: "Shamlai",
    eyebrow: "Flagship product · 01",
    headline: "The shop manager that",
    accent: "speaks Bengali.",
    intro:
      "Shamlai (সামলাই) is our own AI-powered shop management platform — live at shamlai.app. It runs the daily routine of a retail shop end to end: counter billing, the credit ledger every Bangladeshi shopkeeper keeps, stock, expenses and reports — with an AI manager that reads the shop's real numbers and acts on them, in Bengali, even when the internet is down.",
    chips: [
      "Offline-first PWA",
      "Bengali-native AI",
      "POS + বাকির খাতা",
      "Edge-hosted on Cloudflare",
    ],
  },

  stats: [
    { value: "1,000+", label: "Automated tests green before every deploy" },
    { value: "28", label: "AI tools under permission-gated control" },
    { value: "3", label: "Staff roles — owner, manager, salesman" },
  ],

  whatTitle: "Everything a shop",
  whatAccent: "touches daily.",
  whatIntro:
    "Most shop software in Bangladesh stops at billing. Shamlai covers the whole working day of a retail counter — and keeps every number in one honest ledger, in Bengali, on the owner's own device.",
  gallery: [
    {
      src: "/products/shamlai/dashboard.jpg",
      alt: "Shamlai dashboard — today's sales, dues and quick actions in Bengali",
      caption: "The owner's dashboard — today's sales, dues and one-tap actions",
    },
    {
      src: "/products/shamlai/pos.jpg",
      alt: "Shamlai counter POS — product grid, cart and checkout",
      caption: "Counter POS — a sale in three taps, 80mm thermal receipt ready",
    },
    {
      src: "/products/shamlai/dues-ledger.jpg",
      alt: "Shamlai baki khata — per-customer credit ledger with totals",
      caption: "বাকির খাতা — every customer's credit and repayment history",
    },
  ],
  features: [
    {
      title: "Counter POS & invoices",
      body: "Fast checkout by tap, code or a spoken Bengali sentence; stock is cut, the invoice is numbered and the ledger is updated in one atomic transaction. 80mm thermal receipts print straight from the phone.",
    },
    {
      title: "বাকির খাতা — the credit ledger",
      body: "The daily reality of Bangladeshi retail, built in: per-customer credit and repayment history, partial collections, automated SMS reminders through local gateways (Greenweb, BulkSMSBD, MimSMS or any custom gateway).",
    },
    {
      title: "Inventory & stock ERP",
      body: "Stock movements, restocks, adjustments, low-stock and stock-out alerts, days-of-cover suggestions — with per-item cost snapshots so profit is measured on what each sale actually cost.",
    },
    {
      title: "Finance & profit/loss",
      body: "Revenue, profit trends, expense tracking and P&L computed from real cost snapshots — presented as plain Bengali charts a shopkeeper can act on, not accountant jargon.",
    },
    {
      title: "Staff roles you can trust",
      body: "Owner, manager and salesman roles with a fine-grained permission matrix enforced on the server — a cashier can sell, but cost prices, profit and deletions stay invisible to them.",
    },
    {
      title: "Multi-outlet, one ledger",
      body: "Branches with their own stock and counters roll up into one owner's view — the mall-outlet model, not a single-shop app stretched thin.",
    },
  ],

  aiTitle: "The AI manager",
  aiAccent: "not a chatbot.",
  aiIntro:
    "Shamlai's AI is built like a staff member, not a toy. It reads the shop's real ledger, proposes and executes safe actions under permission gates, and reports back in plain Bengali. Every number it says comes from a deterministic tool — the AI never invents a figure, so money math is hallucination-free by design.",
  aiSteps: [
    {
      title: "Speak or type in Bengali",
      body: "\"সারিশ শাড়ি ২টা বিক্রি করেছি\" is enough. A local language engine parses Bengali sentences, voice commands, SKUs and ৳/হাজার/লাখ amounts in milliseconds — on the device, with zero per-message cost.",
    },
    {
      title: "It checks the real ledger",
      body: "The agent works through 28 permission-gated tools — sales, stock, dues, expenses — reading the shop's actual database. Store context is injected fresh every turn; nothing is guessed from memory.",
    },
    {
      title: "Safe actions, human-confirmed money",
      body: "Reversible actions (restock, status, notes) run automatically with a 30-second undo. Anything that moves money — a sale, a due collection — always lands as a one-tap confirmation card for the human.",
    },
    {
      title: "It reports like a manager",
      body: "\"সব কাজ করে ফেলো\" runs a full observe-decide-act-report sweep: health score, what was done, what needs attention, and the next priorities — the executive brief a shop owner actually needs at day's end.",
    },
  ],
  aiShot: {
    src: "/products/shamlai/ai-assistant.jpg",
    alt: "Shamlai AI assistant answering a Bengali question with real shop numbers",
    caption:
      "Asked \"আজকের সেলস কেমন?\" — answered from the live ledger: sales, top sellers and dues, with the tool it used shown in the chip.",
  },

  bdTitle: "Built for Bangladesh's",
  bdAccent: "ground realities.",
  bdIntro:
    "Shamlai is designed around how retail actually works here — not around a Silicon Valley SaaS template translated into Bengali.",
  realities: [
    {
      title: "Load-shedding and dead zones",
      body: "The full panel is an installable PWA that keeps a local mirror of the shop. Sales, dues and edits are queued offline and self-heal to the server the moment the network returns — with idempotent replay so nothing double-enters.",
    },
    {
      title: "The baki culture",
      body: "Credit sales are the spine of small retail here. The dues ledger, partial collections and SMS receipts through Bangladeshi gateways are first-class features, not an afterthought bolted onto a Western POS.",
    },
    {
      title: "Bengali-first, truly",
      body: "The entire interface, numerals and currency are Bengali. Search matches পাঞ্জাবি/ponjabi/pnjb through phonetic indexing, and the AI normalizes keyboard variants of য়-ড়-ঢ় so any input style finds the same product.",
    },
    {
      title: "Honest engineering",
      body: "1,000+ automated tests gate every deploy, offline recovery is drill-tested monthly, and the product publishes what it is NOT — no invented claims anywhere in the ledger or the marketing.",
    },
  ],

  stackTitle: "The stack",
  stackAccent: "behind it.",
  stackIntro:
    "Designed, engineered and operated 100% in-house by Intactic — the same team that builds client products. The whole platform runs on Cloudflare's edge network with no external database server and no secrets baked into the bundle.",
  stackChips: [
    "Next.js 16",
    "React 19",
    "TypeScript",
    "Cloudflare Workers",
    "D1 database",
    "R2 storage",
    "Workers AI",
    "Installable PWA",
  ],
  inventoryShot: {
    src: "/products/shamlai/inventory.jpg",
    alt: "Shamlai inventory — stock levels, costs and restock alerts",
    caption: "Inventory ERP — stock, cost and restock pressure in one view.",
  },

  ctaTitle: "Run a shop? Or want one built for you?",
  ctaBody:
    "Shamlai is live at shamlai.app — open a shop in minutes, free. If your business needs a product of its own, the team that built and operates Shamlai end to end is the team your project gets.",
  ctaLive: "Open the live product",
  ctaContact: "Start the conversation",
} as const;

export type ShamlaiProductData = typeof SHAMLAI_PRODUCT;
