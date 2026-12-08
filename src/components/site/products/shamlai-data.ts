/**
 * Shamlai — flagship product (slot 01) detail data. Single source of truth
 * for the /products/shamlai route and the portfolio card on /products.
 *
 * HONESTY RULE (§2.1.3) — every claim below is grounded in the Shamlai
 * codebase and its public docs (shamlai.app, December 2026):
 *   • "1,000+ automated tests" — the repo's own README gate (tsc + eslint +
 *     vitest must be green before every deploy).
 *   • "28 AI tools" — the agent tool registry count in the AI system docs.
 *   • "3 staff roles" — owner / manager / salesman RBAC matrix.
 *   • Screenshots are real captures of a seeded demo shop on the actual app.
 *   • No user counts, revenue or "first in Bangladesh" claims — the client's
 *     own hedge ("সম্ভবত প্রথম") is carried as "among the first", never as fact.
 */

export const SHAMLAI_PRODUCT = {
  slug: "shamlai",
  // Flagship series number — 02, aligned with the home flagship section
  // (01 Ainangon, 02 Shamlai; the client's own series order, 2026-12-08).
  index: "02",
  name: "Shamlai",
  banglaName: "শামলাই",
  tagline: "The AI-powered shop manager, built for Bangladesh.",
  status: "Live — shamlai.app",
  liveUrl: "https://shamlai.app",
  blurb:
    "An AI-native shop management platform for Bangladesh's retail shops — POS billing, the credit-ledger (baki khata), inventory, expenses and an AI manager that runs the daily routine in Bengali, on and offline.",
  icon: "platform",

  meta: {
    title: "Shamlai — AI-powered shop management",
    description:
      "Shamlai is Intactic's flagship product: an AI-native shop management platform for Bangladeshi retail — Bengali-first POS, the baki khata credit ledger, inventory ERP, staff roles and an offline-first AI manager. Live at shamlai.app.",
  },

  /* ── HERO — deliberately minimal: logo, one headline, one line, two CTAs ── */
  hero: {
    breadcrumb: "Shamlai",
    eyebrow: "Flagship product · 02",
    headline: "The shop manager that",
    accent: "speaks Bengali.",
    line: "POS, the বাকির খাতা credit ledger, inventory and an AI manager — built for Bangladesh's shops. Live at shamlai.app.",
    logo: "/products/shamlai/shamlai-logo.png",
  },

  stats: [
    { value: "1,000+", label: "Automated tests green before every deploy" },
    { value: "28", label: "AI tools under permission-gated control" },
    { value: "3", label: "Staff roles — owner, manager, salesman" },
  ],

  /* ── FEATURE TOUR — every substantive feature, shown with real captures ── */

  tourTitle: "Inside the product,",
  tourAccent: "feature by feature.",
  tourIntro:
    "What follows is not a mockup tour. Every screenshot below is a live capture of the running product — a seeded demo shop, the real dashboard, the real AI answering from the real ledger — shown the way a shop owner meets it, desktop and mobile side by side.",

  featureTour: [
    {
      no: "01",
      title: "The owner's dashboard",
      sub: "The whole shop at a glance — and one tap into any action.",
      body: [
        "The dashboard opens on today: sales, collections, outstanding dues and stock alerts as live Bengali KPI cards, with a branch selector for owners running more than one counter. Quick actions jump straight into a sale, a due collection or a restock — the owner never digs through menus to do the three things that matter before lunch.",
        "Because the shop may not always be connected, the numbers on this screen are served from the app's local mirror of the shop and reconciled with the server automatically. What the owner sees at 9 AM in a load-shedding neighborhood is the same ledger they would see on a fiber connection — that is the whole point of the design.",
      ],
      points: [
        "Real-time roll-up across seven SQL tables in one atomic read",
        "Multi-outlet branch selector — per-branch or combined view",
        "Served from the offline mirror, reconciled on reconnect",
      ],
      desktop: {
        src: "/products/shamlai/dashboard.jpg",
        alt: "Shamlai dashboard — today's sales, dues and quick actions in Bengali",
        caption: "Today at a glance — sales, collections, dues, stock alerts, quick actions.",
      },
      mobile: {
        src: "/products/shamlai/dashboard-mobile.jpg",
        alt: "Shamlai dashboard on mobile — KPI cards and AI briefing",
        caption: "The same dashboard, built for the phone first — the way owners actually use it.",
      },
    },
    {
      no: "02",
      title: "Counter POS",
      sub: "A sale in three taps — or one Bengali sentence.",
      body: [
        "The POS screen is a working counter tool: tap products into the cart, adjust quantities, attach a customer, split the payment between cash and বাকি, and finish. The 80mm thermal receipt prints straight from the phone or counter tablet — receipt number, itemized lines, store header and payment mode included.",
        "Under the hood a single checkout is one atomic transaction: the sale is written, stock is cut, the customer's ledger is updated and a gapless receipt number is issued in the same database batch. Stock can never drift from sales — the class of bug that quietly ruins most shop software simply cannot happen here.",
      ],
      points: [
        "One atomic transaction: sale + stock cut + ledger + receipt number",
        "80mm thermal receipt printing from the browser",
        "In-browser barcode scanning via WASM (ZXing) — no native app needed",
      ],
      desktop: {
        src: "/products/shamlai/pos.jpg",
        alt: "Shamlai counter POS — product grid, cart and checkout",
        caption: "Counter POS — the cart, the split between cash and বাকি, the print-ready receipt.",
      },
      mobile: {
        src: "/products/shamlai/pos-mobile.jpg",
        alt: "Shamlai POS on mobile — a live cart with items and total",
        caption: "A phone is a full counter: a live cart, quantities, total and checkout in one thumb-reach.",
      },
    },
    {
      no: "03",
      title: "বাকির খাতা — the credit ledger",
      sub: "The way Bangladesh actually sells, built in as a first-class feature.",
      body: [
        "Credit is the spine of small retail here, so the dues ledger is not an add-on — it is a core module. Every customer has an account: each বাকি sale, each partial collection, every reminder, with a running balance and a full history. A collection can be 200 taka today and 300 next week; the ledger keeps the exact thread.",
        "The balance shown is always recomputed as the sum over immutable ledger entries — never a cached number that can drift. Collections can be confirmed from the dashboard, the customer page or the AI assistant, and every entry can carry an SMS receipt sent through Bangladeshi gateways so the customer has a record on their own phone.",
      ],
      points: [
        "Balance truth = SUM over immutable ledger entries, never a cached guess",
        "Partial collections with a complete audit trail",
        "SMS receipts through local gateways — Greenweb, BulkSMSBD, MimSMS or any custom endpoint",
      ],
      desktop: {
        src: "/products/shamlai/customer-ledger.jpg",
        alt: "Shamlai baki khata — per-customer credit ledger with totals",
        caption: "কাস্টমার ও ক্রেডিট খাতা — totals, per-customer balances and the collection view.",
      },
      mobile: {
        src: "/products/shamlai/customer-ledger-mobile.jpg",
        alt: "Shamlai customer ledger on mobile — dues and collection history",
        caption: "A customer's full credit history, in the owner's pocket at the counter.",
      },
    },
    {
      no: "04",
      title: "Inventory ERP",
      sub: "Stock movements, not just stock counts.",
      body: [
        "Inventory in Shamlai is a movement log: every unit that enters or leaves — sale, restock, adjustment, return — is recorded as an immutable movement behind the number on screen. Restocks link to suppliers, adjustments require a reason, and low-stock and stock-out alerts are tuned for how small shops actually reorder.",
        "Cost is handled honestly: each sale stores the cost of the unit at the moment it was sold, so profit is measured on what the goods actually cost — not on an average price that quietly lies when supplier rates move.",
      ],
      points: [
        "Immutable stock-movement log behind every number",
        "Per-item cost snapshots — profit math that survives supplier price changes",
        "Low-stock and stock-out alerts with days-of-cover hints",
      ],
      desktop: {
        src: "/products/shamlai/inventory.jpg",
        alt: "Shamlai inventory — stock levels, costs and restock alerts",
        caption: "The stock room — levels, movements, costs and reorder pressure in one view.",
      },
      mobile: {
        src: "/products/shamlai/inventory-mobile.jpg",
        alt: "Shamlai inventory on mobile — stock stats and product list",
        caption: "Stock checks between customers — the ERP condensed for one hand.",
      },
    },
    {
      no: "05",
      title: "Catalog & categories",
      sub: "Thousands of products, found instantly — in any spelling.",
      body: [
        "The catalog carries products with variants (size and color, each with its own price, cost and stock), barcodes, photos and category organization with live item counts. Product images upload into the shop's own media gallery on object storage — the catalog stays fast even on cheap devices.",
        "Search is the part most Bengali software gets wrong, and Shamlai over-engineers it on purpose: a full-text index combined with phonetic Bengali normalization means পাঞ্জাবি, ponjabi and pnjb all find the same product, and the keyboard variants of য়-ড়-ঢ় stop being a dead end.",
      ],
      points: [
        "Variant-level pricing, cost and stock — not one flat product line",
        "SQLite full-text search + phonetic Bengali normalization (bnNormalize)",
        "Product media served from the shop's own R2 gallery",
      ],
      desktop: {
        src: "/products/shamlai/products.jpg",
        alt: "Shamlai product catalog — list, variants and categories",
        caption: "The catalog — variants, barcodes, categories and live item counts.",
      },
      desktop2: {
        src: "/products/shamlai/categories.jpg",
        alt: "Shamlai categories management",
        caption: "Categories with live item counts keep the grid navigable at a thousand SKUs.",
      },
    },
    {
      no: "06",
      title: "The sales book",
      sub: "Every invoice, numbered, retrievable forever.",
      body: [
        "Every completed sale becomes a permanent invoice in the sales book — receipt number, items, payment split between cash and credit, and the staff member who ran it. Disputes end quickly when the receipt of any given Tuesday can be pulled up in seconds.",
        "Orders carry a full status-event timeline, so deliveries and edits leave a trail instead of a mystery. The whole book exports to JSON on any plan — the shop's data belongs to the shop, a policy the product states openly.",
      ],
      points: [
        "Gapless receipt numbering from a dedicated sequence table",
        "Full status-event timeline per order",
        "Complete JSON export on every plan — data ownership by policy",
      ],
      desktop: {
        src: "/products/shamlai/orders.jpg",
        alt: "Shamlai orders — the sales book with invoice history",
        caption: "The sales book — every invoice, its items and its payment history.",
      },
    },
    {
      no: "07",
      title: "Expense ledger",
      sub: "Where did the money go? Answered daily.",
      body: [
        "Shop money leaks through small untracked spends, so expenses are a ledger of their own: categorised entries with amounts, notes and dates, entered in seconds from the dashboard or the mobile panel. The day's totals sit next to sales, not buried in a separate app.",
        "Expenses feed the profit-and-loss view directly — the owner sees margin after real spending, not just revenue that feels good until rent day.",
      ],
      points: [
        "Category-wise expense book with day-level granularity",
        "One-tap entry from dashboard and mobile",
        "Rolled into P&L automatically — no month-end spreadsheet archaeology",
      ],
      desktop: {
        src: "/products/shamlai/expenses.jpg",
        alt: "Shamlai expense ledger — categories, totals and entry form",
        caption: "খরচের খাতা — categories, totals and a ten-second entry form.",
      },
    },
    {
      no: "08",
      title: "Finance & profit/loss",
      sub: "Profit in plain Bengali — measured on real costs.",
      body: [
        "The finance view turns the ledgers into charts a shopkeeper can act on: revenue and profit trends, expense composition, cash-versus-credit mix. The charts are custom-drawn SVG — no chart library, no bundle bloat, instant on a slow connection.",
        "Profit is computed from the per-sale cost snapshots the inventory module stores, so a month with a supplier price change still reports honestly. This is the owner's screen, and the permission system keeps it that way — salesmen never see margin numbers.",
      ],
      points: [
        "Profit measured on per-sale cost snapshots, not averages",
        "Custom SVG charts — zero chart libraries, instant load",
        "Owner-only visibility enforced by the server, not just hidden in the UI",
      ],
      desktop: {
        src: "/products/shamlai/finance.jpg",
        alt: "Shamlai finance — P&L, revenue and profit trends",
        caption: "লাভ-ক্ষতি — revenue, profit and expense trends in plain Bengali.",
      },
    },
    {
      no: "09",
      title: "Scheduled reports",
      sub: "Daily, weekly, monthly — compiled without anyone asking.",
      body: [
        "A cron engine on the edge compiles report digests on schedule — daily, weekly and monthly — and files them into the panel and the notification tray. The owner opens one page and the month is already summarised: sales, collections, expenses, dues movement.",
        "The same pipeline is exercised by a monthly recovery drill, because a report engine that silently stops is worse than no reports at all. Bengali numerals and ৳ formatting run through every figure.",
      ],
      points: [
        "Cron-compiled digests — daily, weekly, monthly",
        "Monthly recovery drill-tests keep the pipeline honest",
        "Bengali numerals and ৳ formatting throughout",
      ],
      desktop: {
        src: "/products/shamlai/reports.jpg",
        alt: "Shamlai reports — daily, weekly and monthly digests",
        caption: "রিপোর্ট — daily, weekly and monthly views already compiled.",
      },
    },
    {
      no: "10",
      title: "Staff roles you can trust",
      sub: "A cashier can sell. Cost prices stay invisible.",
      body: [
        "Shops run on staff, and staff need accounts that protect the owner. Shamlai ships three roles — owner, manager, salesman — over a fine-grained permission matrix enforced on the server for every request. A salesman can complete sales and collections; cost prices, profit screens and deletions are not merely hidden in his UI, they are refused by the API.",
        "Sessions are revocable cookies backed by PBKDF2-hashed passwords, and sensitive actions land in an audit log. Adding a salesman is a two-minute job on the staff page — including the parts that keep the owner safe.",
      ],
      points: [
        "20-action permission matrix enforced server-side on every request",
        "Revocable sk_session cookies · PBKDF2-hashed passwords · audit log",
        "Three roles out of the box — owner, manager, salesman",
      ],
      desktop: {
        src: "/products/shamlai/users.jpg",
        alt: "Shamlai staff management — roles and permissions",
        caption: "স্টাফ ম্যানেজমেন্ট — three roles, server-enforced permissions, audit trail.",
      },
    },
    {
      no: "11",
      title: "Settings, branches & SMS gateways",
      sub: "Configured for how the shop actually runs.",
      body: [
        "The settings panel covers the unglamorous things that decide whether software survives in a real shop: store profile and receipt header, branch management for multi-outlet businesses, receipt-footer labels for bKash/Nagad numbers, and business presets that pre-load a working catalog template so a new shop opens in minutes, not weeks.",
        "SMS is wired for Bangladesh specifically — the owner picks a gateway (Greenweb, BulkSMSBD, MimSMS or any custom endpoint), tests it from the panel, and dues reminders and receipts flow through the shop's own account.",
      ],
      points: [
        "Multi-outlet model — branches with their own stock and counters, one owner view",
        "Receipt-footer labels for bKash/Nagad — labelled honestly as labels, not payment gateways",
        "Business presets + BD SMS gateway engine with test-fire",
      ],
      desktop: {
        src: "/products/shamlai/settings.jpg",
        alt: "Shamlai settings — store profile, branches and SMS gateway",
        caption: "সেটিংস — store profile, branches, receipt footer and the SMS gateway.",
      },
    },
  ],

  /* ── THE AI MANAGER — the flagship difference, its own dark section ── */

  aiTitle: "The AI manager",
  aiAccent: "not a chatbot.",
  aiIntro:
    "The reason Shamlai exists as an AI-native product. The assistant is built like a staff member: it parses Bengali the way the shop speaks it, works through the shop's real data with permission-gated tools, and — the part that took real engineering — it never invents a number. Every figure it quotes comes from a deterministic tool call against the live ledger, which makes money math hallucination-free by design.",
  aiSteps: [
    {
      title: "Speak or type in Bengali",
      body: "\"সারিশ শাড়ি ২টা বিক্রি করেছি\" is enough. A local language engine parses Bengali sentences, voice commands, product codes and ৳/হাজার/লাখ amounts in milliseconds — on the device, at zero per-message cost, even with no network.",
    },
    {
      title: "It checks the real ledger",
      body: "The agent works through 28 permission-gated tools — sales, stock, dues, expenses — reading the shop's actual database. Store context is injected fresh every turn; nothing is answered from stale memory.",
    },
    {
      title: "Money always asks a human",
      body: "Reversible actions run automatically with a 30-second undo. Anything that moves money — a sale, a due collection — lands as a one-tap confirmation card for the person at the counter.",
    },
    {
      title: "It reports like a manager",
      body: "\"সব কাজ করে ফেলো\" runs a full observe-decide-act-report sweep: health score, what was done, what needs attention, and the next priorities — the end-of-day brief a shop owner actually needs.",
    },
  ],
  aiShot: {
    src: "/products/shamlai/ai-assistant.jpg",
    alt: "Shamlai AI assistant answering a Bengali question with real shop numbers",
    caption:
      "Asked \u201cমোট বাকি কত আছে?\u201d — answered from the live ledger with the tool call shown, not invented.",
  },
  aiMobileShot: {
    src: "/products/shamlai/assistant-mobile.jpg",
    alt: "Shamlai AI assistant on mobile — dues breakdown answered in Bengali",
    caption: "The same manager on the phone — dues broken down customer by customer.",
  },
  aiFootnote:
    "1,000+ automated tests gate every deploy · 28 permission-gated AI tools · 3 staff roles · 0 invented numbers.",

  /* ── MOBILE-FIRST — the product was built phone-first, and it shows ── */

  mobileTitle: "Built phone-first,",
  mobileAccent: "because that's where shops live.",
  mobileIntro:
    "Most owners and staff meet Shamlai on a ৳12,000 Android phone between customers — not on a desktop monitor. So every screen in the tour above was designed mobile-first: counter tools sized for one thumb, 44px touch targets, a bottom navigation bar that survives a greasy finger, and layouts that collapse and expand around the work. The desktop panel is the wide version of the same product, not the other way round.",
  mobileBullets: [
    "Installable PWA — opens from the home screen, faster than the browser",
    "Offline-first — sales queue locally and self-heal to the server when the network returns",
    "The same server-enforced rules on phone and desktop — no weaker mobile path",
  ],
  mobileShots: [
    {
      src: "/products/shamlai/pos-mobile.jpg",
      alt: "Shamlai POS on mobile — live cart",
      caption: "The counter",
    },
    {
      src: "/products/shamlai/customers-mobile.jpg",
      alt: "Shamlai dues on mobile — customer list with balances",
      caption: "The ledger",
    },
    {
      src: "/products/shamlai/assistant-mobile.jpg",
      alt: "Shamlai AI assistant on mobile",
      caption: "The AI manager",
    },
    {
      src: "/products/shamlai/dashboard-mobile.jpg",
      alt: "Shamlai dashboard on mobile",
      caption: "The morning brief",
    },
    {
      src: "/products/shamlai/inventory-mobile.jpg",
      alt: "Shamlai inventory on mobile",
      caption: "The stock room",
    },
    {
      src: "/products/shamlai/landing-mobile.jpg",
      alt: "Shamlai landing page on mobile",
      caption: "The front door",
    },
  ],

  /* ── THE REST OF THE TOOLKIT — quiet strip for the supporting features ── */

  kitTitle: "And the rest of the toolkit",
  kitAccent: "quietly doing its job.",
  kitItems: [
    {
      src: "/products/shamlai/notifications.jpg",
      alt: "Shamlai notifications center",
      title: "Notification center",
      caption: "Alerts, digests and system messages in one tray.",
    },
    {
      src: "/products/shamlai/ai-usage.jpg",
      alt: "Shamlai AI usage dashboard",
      title: "AI usage console",
      caption: "Per-feature AI consumption, visible and metered.",
    },
    {
      src: "/products/shamlai/gallery.jpg",
      alt: "Shamlai media gallery",
      title: "Media gallery",
      caption: "Product photos in the shop's own object storage.",
    },
    {
      src: "/products/shamlai/help.jpg",
      alt: "Shamlai in-app help center",
      title: "In-app help",
      caption: "Guides in Bengali, one tap from any screen.",
    },
  ],

  /* ── REALITIES ── */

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

  ctaTitle: "Run a shop? Or want one built for you?",
  ctaBody:
    "Shamlai is live at shamlai.app — open a shop in minutes, free. If your business needs a product of its own, the team that built and operates Shamlai end to end is the team your project gets.",
  ctaLive: "Open the live product",
  ctaContact: "Start the conversation",
} as const;

export type ShamlaiProductData = typeof SHAMLAI_PRODUCT;

/** One feature-tour entry — uniform shape for the page component. */
export type TourFeature = {
  no: string;
  title: string;
  sub: string;
  body: readonly string[];
  points: readonly string[];
  desktop: { src: string; alt: string; caption: string };
  desktop2?: { src: string; alt: string; caption: string };
  mobile?: { src: string; alt: string; caption: string };
};
