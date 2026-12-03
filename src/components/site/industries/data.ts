/**
 * Industry detail data — single source of truth for the eight
 * /industries/[slug] pages and the home carousel (client request,
 * 2026-12-03: "প্রত্যেকটা পেজের ডীটেলস পেজ... খুবই বিস্তারিত ভাবে
 * ইন্ড্রাস্ট্রির প্রত্যেকটা বীষয়কে আমরা যেভাবে সমাধান করছি এসব ডীটেলস
 * সহ"). Structure is musemind-inspired; every word is our own corporate
 * voice (client directive: "হুবুহু কপি করা যাবে না").
 *
 * Writing rules honored here:
 *   • honest claims only — no invented client counts or awards; the three
 *     stats are the company's own published facts (4.9 rating, 98%
 *     returning clients, ~6-week first release, 100% in-house team)
 *   • compliance phrased as practices ("aligned to HIPAA principles"),
 *     never as certifications we do not hold
 *   • every challenge maps to a concrete way we solve it — no generic
 *     filler
 */

export type IndustryChallenge = {
  icon: string; // INDUSTRY_ICONS key
  title: string;
  body: string;
};

export type IndustryStep = {
  title: string;
  body: string;
};

export type IndustryDeliverable = {
  title: string;
  body: string;
};

export type Industry = {
  slug: string;
  name: string; // display name
  icon: string; // INDUSTRY_ICONS key
  cardBlurb: string; // home carousel card
  metaTitle: string;
  metaDescription: string;
  hero: {
    eyebrow: string;
    headline: string;
    accent: string;
    intro: string;
    chips: string[]; // focus areas
  };
  stats: { value: string; label: string }[];
  challengesTitle: string;
  challengesIntro: string;
  challenges: IndustryChallenge[];
  approachTitle: string;
  approachIntro: string;
  approach: IndustryStep[];
  deliverablesTitle: string;
  deliverablesIntro: string;
  deliverables: IndustryDeliverable[];
  ctaTitle: string;
  ctaBody: string;
};

/** Company-true stats, reused across pages in varied order. */
const TRUE_STATS = {
  weeks: { value: "6 wks", label: "Focused first release, on average" },
  retention: { value: "98%", label: "Clients who return" },
  inhouse: { value: "100%", label: "In-house design & engineering" },
  rating: { value: "4.9/5", label: "Average client rating, 2024–2026" },
} as const;

export const INDUSTRIES: Industry[] = [
  {
    slug: "healthcare",
    name: "Healthcare",
    icon: "healthcare",
    cardBlurb:
      "Patient and provider experiences built around clarity, trust and compliance.",
    metaTitle: "Healthcare software & product design",
    metaDescription:
      "Intactic designs and engineers healthcare software — patient portals, telehealth, clinical dashboards and provider tools — with privacy-by-design practices aligned to HIPAA and GDPR principles.",
    hero: {
      eyebrow: "Industry focus",
      headline: "Healthcare software that",
      accent: "earns trust.",
      intro:
        "Patients decide within seconds whether a health product feels safe. Providers decide within minutes whether it saves them time. We build for both — calm interfaces, airtight data practices and clinical workflows that respect how care teams actually work.",
      chips: [
        "Patient portals",
        "Telehealth",
        "Clinical dashboards",
        "Provider tools",
      ],
    },
    stats: [
      TRUE_STATS.inhouse,
      TRUE_STATS.retention,
      TRUE_STATS.weeks,
    ],
    challengesTitle: "What makes healthcare hard",
    challengesIntro:
      "Healthcare products carry a responsibility most software never faces: the data is intimate, the users are stressed, and the margin for error is thin. Four pressures shape every engagement we take in this sector.",
    challenges: [
      {
        icon: "shield",
        title: "Intimate data, non-negotiable privacy",
        body: "Patient records are among the most sensitive data classes that exist. Every screen, every API call and every export path has to be designed against misuse, not merely patched after review. We treat privacy as an architecture decision made on day one, not a compliance layer bolted on at the end.",
      },
      {
        icon: "users",
        title: "Two very different audiences",
        body: "Patients need plain language, reassurance and three-tap access to what matters. Clinicians need density, speed and zero ambiguity. One product usually serves both — so we design separate interaction models that share one trustworthy system underneath.",
      },
      {
        icon: "alert",
        title: "Errors carry clinical consequences",
        body: "A confusing dosage display or a misread result state is not a UX inconvenience — it is a safety risk. We run task-based validation with real workflow scenarios before anything ships, and we design for interruption: nurses get pulled away mid-task constantly, and the interface has to survive that.",
      },
      {
        icon: "plug",
        title: "Legacy systems that cannot be replaced",
        body: "Hospital IT runs on EHR integrations, HL7/FHIR pipelines and decades-old scheduling systems. Greenfield rewrites are rarely an option. We integrate alongside what exists, staging migration so care never depends on a big-bang cutover.",
      },
    ],
    approachTitle: "How we solve it",
    approachIntro:
      "Our healthcare engagements follow one disciplined arc — from the realities of the ward to a system clinicians trust in production.",
    approach: [
      {
        title: "Learn the workflow before touching the UI",
        body: "We shadow the people who will use the product — patient journey maps, provider interviews, admin walkthroughs. The design brief comes from how care actually happens, not from how a requirements document imagines it.",
      },
      {
        title: "Architect privacy in from the first diagram",
        body: "Role-based access, audit trails, encrypted transport and retention rules are defined while the data model is still on the whiteboard. Alignment with HIPAA and GDPR principles is reviewed as a gate at every sprint, not an audit scramble before launch.",
      },
      {
        title: "Design calm, validate with real scenarios",
        body: "Healthcare interfaces earn trust by being legible under stress: high contrast, honest states, no decorative noise. We task-test with realistic clinical scenarios — including interruptions and edge cases — until the flow survives them.",
      },
      {
        title: "Integrate, stage, then ship quietly",
        body: "We connect to EHR and FHIR endpoints behind feature flags, run parallel sessions against live workflow data, and release to small user cohorts first. Go-live is a non-event — which is exactly the point.",
      },
    ],
    deliverablesTitle: "What we ship",
    deliverablesIntro:
      "Every healthcare engagement closes with production software and the material around it — not slideware.",
    deliverables: [
      {
        title: "Patient-facing portals",
        body: "Appointment booking, results access, secure messaging and billing views — designed for first-time users on any phone.",
      },
      {
        title: "Telehealth experiences",
        body: "Video consultations wrapped in a calm, guided flow: check-in, consent, waiting room, visit summary and follow-up.",
      },
      {
        title: "Clinical dashboards",
        body: "Operational and patient-status views built for glanceability — the right metric at the right moment, nothing else competing for attention.",
      },
      {
        title: "Provider & staff tools",
        body: "Scheduling, referrals, documentation and case management that respect how fast care teams move.",
      },
      {
        title: "Integration layer",
        body: "HL7/FHIR connectivity, EHR interoperability and migration paths documented for your internal team.",
      },
      {
        title: "Compliance-ready documentation",
        body: "Access matrices, audit-trail specifications and data-flow records your reviewers can work from directly.",
      },
    ],
    ctaTitle: "Building something patients will trust?",
    ctaBody:
      "Bring us the workflow that hurts most — we will show you what a calm, compliant version looks like.",
  },

  {
    slug: "fintech",
    name: "FinTech",
    icon: "fintech",
    cardBlurb:
      "Secure platforms that connect people, money, data and operations.",
    metaTitle: "FinTech software & product design",
    metaDescription:
      "Intactic builds fintech products — digital banking, payments, lending and investment platforms — with security-first architecture and interfaces that make complex money flows feel simple.",
    hero: {
      eyebrow: "Industry focus",
      headline: "Money products where",
      accent: "confidence is the feature.",
      intro:
        "In financial software, hesitation is churn: users abandon flows they do not understand and distrust platforms that feel uncertain. We design and engineer fintech products where every screen answers the user's quiet question — is my money safe, and do I understand what is happening to it?",
      chips: [
        "Digital banking",
        "Payments",
        "Lending platforms",
        "Investment tools",
      ],
    },
    stats: [
      TRUE_STATS.weeks,
      TRUE_STATS.inhouse,
      TRUE_STATS.rating,
    ],
    challengesTitle: "What makes fintech hard",
    challengesIntro:
      "Financial products sit at the crossing point of regulation, security engineering and raw human anxiety about money. Four forces define the work.",
    challenges: [
      {
        icon: "shield",
        title: "Security is the product",
        body: "Fraud attempts, credential theft and API abuse are not edge cases in finance — they are the operating environment. Authentication, transaction integrity and anomaly handling have to be engineered as features users can feel, not policies they have to read.",
      },
      {
        icon: "contract",
        title: "Regulation shapes every flow",
        body: "KYC, AML and jurisdiction-specific rules dictate steps a product must contain, regardless of how elegant a shortcut would feel. The craft is making mandated steps feel effortless — progress that is visible, requirements explained in one line, nothing unexplained.",
      },
      {
        icon: "alert",
        title: "One confusion costs the transaction",
        body: "A fee shown too late, a confirmation screen without a clear summary, an error message that blames the user — each is a lost conversion and a support ticket. We obsess over the money moment: the exact screen where funds move must be the clearest screen in the entire product.",
      },
      {
        icon: "gauge",
        title: "Balances must be right, instantly",
        body: "Ledgers, reversals, pending states and multi-currency handling put real load on engineering. The interface has to present all of it in real time without lying — showing a pending state honestly beats showing a wrong number quickly.",
      },
    ],
    approachTitle: "How we solve it",
    approachIntro:
      "We treat a fintech build as a security program with a product attached — designed in that order, shipped together.",
    approach: [
      {
        title: "Map the money flow end to end",
        body: "Before design begins, we chart every state funds can be in — pending, settled, reversed, disputed — and every actor who touches them. The interface is then drawn from that map, so no screen ever shows a state the system cannot honor.",
      },
      {
        title: "Engineer the trust architecture first",
        body: "Role-based access, device binding, step-up authentication, audit trails and idempotent transaction endpoints are built into the core service layer. Security reviews are sprint gates, not a pre-launch ceremony.",
      },
      {
        title: "Design for the anxious user",
        body: "Plain-language summaries, visible progress through KYC, fee disclosure before commitment and errors that say what to do next. We user-test the hardest moments — failed payment, frozen account — because those screens decide retention, not the happy path.",
      },
      {
        title: "Instrument, then iterate on reality",
        body: "Every flow ships with funnel analytics and fraud-signal hooks. We watch where real users hesitate, then iterate weekly — copy, order and friction tuned against live behavior, not opinions.",
      },
    ],
    deliverablesTitle: "What we ship",
    deliverablesIntro:
      "From wallets to wealth tools — production fintech systems with the operational muscle behind them.",
    deliverables: [
      {
        title: "Digital banking platforms",
        body: "Accounts, cards, transfers and statements in one coherent experience across web and mobile.",
      },
      {
        title: "Payment products",
        body: "Checkout, peer-to-peer transfers, billing and reconciliation — built for conversion without gimmicks.",
      },
      {
        title: "Lending & credit journeys",
        body: "Application, underwriting interfaces and repayment flows that make complex decisions transparent to the borrower.",
      },
      {
        title: "Investment & wealth tools",
        body: "Portfolios, market views and goal tracking that keep dense data legible for non-professionals.",
      },
      {
        title: "Admin & risk consoles",
        body: "Internal tooling for support, compliance review and fraud operations — one source of truth for your team.",
      },
      {
        title: "API & integration layer",
        body: "Documented endpoints, provider integrations and webhooks your engineers and partners can rely on.",
      },
    ],
    ctaTitle: "Shipping a money product?",
    ctaBody:
      "We will map your money flow, pressure-test the trust moments and design the version users finish.",
  },

  {
    slug: "real-estate",
    name: "Real Estate",
    icon: "real-estate",
    cardBlurb:
      "Digital products that simplify discovery, transactions and operations.",
    metaTitle: "Real estate software & product design",
    metaDescription:
      "Intactic builds real estate products — listing platforms, virtual tours, CRM and transaction tools — that turn property discovery and deals into a fast, trustworthy experience.",
    hero: {
      eyebrow: "Industry focus",
      headline: "Property products that",
      accent: "close deals faster.",
      intro:
        "Real estate is a high-stakes, high-emotion market where buyers decide with their eyes and sellers judge you by lead speed. We build the platforms that connect the two — search experiences that feel effortless and back offices that move at the pace the front promises.",
      chips: [
        "Listing platforms",
        "Agent CRM",
        "Virtual tours",
        "Deal management",
      ],
    },
    stats: [
      TRUE_STATS.retention,
      TRUE_STATS.weeks,
      TRUE_STATS.inhouse,
    ],
    challengesTitle: "What makes real estate hard",
    challengesIntro:
      "The product has to serve three masters at once — buyers hunting, agents selling and agencies operating. Four tensions shape the sector.",
    challenges: [
      {
        icon: "gauge",
        title: "Speed of response wins the lead",
        body: "Buyers inquire across many platforms at once; the first meaningful reply usually wins the conversation. Products that add friction between inquiry and human contact quietly bleed the business. We design response speed into the system: instant routing, canned-but-personal follow-ups and mobile-first agent tooling.",
      },
      {
        icon: "users",
        title: "Search is emotional, filters are rational",
        body: "People buy homes with feeling and justify with criteria — a listing experience built only on filters misses how decisions actually happen. We blend inspirational browsing with precise filtering, so users drift through possibilities while still cutting the market down to what fits.",
      },
      {
        icon: "contract",
        title: "Transactions drown in documents",
        body: "Offers, contracts, disclosures and signatures pile up across email threads and paper folders. Deal status becomes tribal knowledge instead of a shared record. We centralize the transaction: every party, document and milestone visible in one auditable thread.",
      },
      {
        icon: "plug",
        title: "Listings live in many systems at once",
        body: "Property data syndicates across portals, CRMs and MLS feeds — drifting out of sync within hours. We build synchronization and deduplication into the data layer so the platform is never showing a stale price on the listing that matters.",
      },
    ],
    approachTitle: "How we solve it",
    approachIntro:
      "From first search to signed deal — one engagement arc that treats the buyer's emotion and the agency's operations as a single product.",
    approach: [
      {
        title: "Design the inquiry-to-key journey",
        body: "We map the full lifecycle — discovery, inquiry, viewing, offer, closing — and find the points where momentum dies. The product is architected around keeping that journey moving, for buyers and agents alike.",
      },
      {
        title: "Build search around real decision behavior",
        body: "Visual-first browsing, saved searches with alerts, neighborhood context and comparison views — layered over sharp filtering. We validate with task tests: 'find a 3-bedroom under budget near a school' must be a 90-second task, not a 15-minute one.",
      },
      {
        title: "Give agents a cockpit, not a filing cabinet",
        body: "Lead pipelines, viewing schedules, document checklists and client notes in one console that works one-handed on a phone between showings. Agent adoption is the success metric — a CRM nobody opens helps nobody.",
      },
      {
        title: "Instrument the funnel, fix the leaks",
        body: "Search-to-inquiry, inquiry-to-viewing, viewing-to-offer: each stage ships with analytics from day one. We review the funnel with you every iteration and rebuild the biggest leak first.",
      },
    ],
    deliverablesTitle: "What we ship",
    deliverablesIntro:
      "Market-facing platforms and the operational systems behind them, delivered as one product.",
    deliverables: [
      {
        title: "Listing & marketplace platforms",
        body: "Search, detail pages, saved searches and alerts — fast, visual and honest about availability.",
      },
      {
        title: "Virtual tour & media experiences",
        body: "Immersive property walkthroughs, floor plans and galleries that let buyers shortlist remotely with confidence.",
      },
      {
        title: "Agent CRM & lead routing",
        body: "Inquiry capture, instant assignment, follow-up sequences and pipeline views — built for speed.",
      },
      {
        title: "Transaction & document rooms",
        body: "Offers, contracts, e-signatures and milestone tracking in one shared, auditable workspace.",
      },
      {
        title: "Owner & tenant portals",
        body: "Rent payments, maintenance requests and communication for managed portfolios.",
      },
      {
        title: "Data sync & syndication layer",
        body: "Feed ingestion, deduplication and cross-platform publishing that keeps every listing truthful.",
      },
    ],
    ctaTitle: "Turning property browsers into buyers?",
    ctaBody:
      "Show us your funnel — we will find where deals stall and build the product that moves them.",
  },

  {
    slug: "travel",
    name: "Travel & Hospitality",
    icon: "travel",
    cardBlurb:
      "Booking and guest experiences built around convenience, trust and service.",
    metaTitle: "Travel & hospitality software & product design",
    metaDescription:
      "Intactic designs and builds travel and hospitality products — booking engines, guest apps and property management tools — that turn browsing into bookings and stays into loyalty.",
    hero: {
      eyebrow: "Industry focus",
      headline: "Travel products that",
      accent: "sell the trip twice.",
      intro:
        "A travel product has to sell the dream and then deliver the logistics — inspiration on one screen, baggage policy on the next. We build booking and guest experiences that keep both promises: emotionally rich where it counts, ruthlessly clear where it matters.",
      chips: [
        "Booking engines",
        "Guest apps",
        "Property management",
        "Loyalty programs",
      ],
    },
    stats: [
      TRUE_STATS.rating,
      TRUE_STATS.inhouse,
      TRUE_STATS.weeks,
    ],
    challengesTitle: "What makes travel hard",
    challengesIntro:
      "Travel runs on seasonal peaks, third-party dependencies and users planning the same trip on four tabs at once. Four realities shape the work.",
    challenges: [
      {
        icon: "users",
        title: "Users compare across tabs, not screens",
        body: "Nobody experiences your product in isolation — every price sits beside three competitors in adjacent tabs. Detail-hiding tactics and drip pricing backfire into distrust. We win the tab war with honest totals, fast pages and a booking flow that never makes the user re-enter what they already told you.",
      },
      {
        icon: "alert",
        title: "Disruption is a design requirement",
        body: "Flights cancel, weather closes properties, plans change — a travel product is judged by how it behaves on the bad day, not the good one. We design rebooking, refunds and proactive notifications as first-class flows with the same polish as checkout.",
      },
      {
        icon: "gauge",
        title: "Peak season breaks slow systems",
        body: "Holiday demand arrives as a wall. Inventory overbooking, payment timeouts and search latency during peaks convert directly into lost revenue and support overload. We engineer for the spike: cached availability, queue-safe payment retries and graceful degradation.",
      },
      {
        icon: "plug",
        title: "The ecosystem decides your inventory",
        body: "GDS feeds, channel managers, payment providers and local tax rules — most travel products are orchestration layers over systems you do not control. We treat integrations as products too: monitored, retried and honestly surfaced when a partner hiccups.",
      },
    ],
    approachTitle: "How we solve it",
    approachIntro:
      "One arc from wanderlust to confirmation screen to the front desk — built for the emotional high and the operational grind alike.",
    approach: [
      {
        title: "Choreograph the booking journey",
        body: "We map every step from dream to confirmation, then remove every step that does not add trust or progress. Fewer fields, clearer prices, instant validation — the funnel gets shorter and clearer at every iteration.",
      },
      {
        title: "Make availability and price truthful",
        body: "Real-time inventory, all-in pricing and honest scarcity messaging. The system prefers showing a slower truth over a fast lie — trust is the only loyalty program that compounds.",
      },
      {
        title: "Design the disruption playbook",
        body: "Proactive alerts, self-service rebooking and refund status that does not require a support call. When plans break, the product earns more loyalty than when they go right.",
      },
      {
        title: "Load-test the peak before it happens",
        body: "We rehearse the holiday wall with load testing on search, booking and payment paths, and ship the fixes before the season — not during the post-mortem.",
      },
    ],
    deliverablesTitle: "What we ship",
    deliverablesIntro:
      "Guest-facing journeys and the property-side machinery, delivered as one dependable system.",
    deliverables: [
      {
        title: "Booking engines",
        body: "Search, availability, dynamic pricing display and checkout — optimized for conversion on every device.",
      },
      {
        title: "Guest apps & web check-in",
        body: "Itineraries, digital keys where supported, upsells and stay management in the guest's pocket.",
      },
      {
        title: "Property management systems",
        body: "Reservations, housekeeping, maintenance and reporting for properties running at full occupancy.",
      },
      {
        title: "Channel & inventory sync",
        body: "OTA connectivity and rate synchronization that prevents overbooking across every sales channel.",
      },
      {
        title: "Loyalty & offers",
        body: "Points, tiers and targeted offers that bring guests back without discount addiction.",
      },
      {
        title: "Disruption & support flows",
        body: "Self-service changes, proactive notifications and refund tracking — the bad-day experience done right.",
      },
    ],
    ctaTitle: "Ready to turn lookers into bookers?",
    ctaBody:
      "Bring us your booking funnel — we will show you where travelers drop off and how the best version feels.",
  },

  {
    slug: "logistics",
    name: "Logistics",
    icon: "logistics",
    cardBlurb:
      "Shipment, fleet and warehouse tools that keep goods moving on time.",
    metaTitle: "Logistics software & product design",
    metaDescription:
      "Intactic builds logistics technology — shipment tracking, fleet management, warehouse operations and route planning tools — that gives operators control and customers visibility.",
    hero: {
      eyebrow: "Industry focus",
      headline: "Logistics software that",
      accent: "keeps its promises.",
      intro:
        "Every logistics promise — 'arriving Thursday', 'in transit', 'delivered' — is backed by a chain of people, vehicles and handoffs. We build the software that holds that chain together: operations tools that make teams faster and tracking experiences that make the promise visible.",
      chips: [
        "Shipment tracking",
        "Fleet management",
        "Warehouse ops",
        "Route planning",
      ],
    },
    stats: [
      TRUE_STATS.inhouse,
      TRUE_STATS.weeks,
      TRUE_STATS.retention,
    ],
    challengesTitle: "What makes logistics hard",
    challengesIntro:
      "Logistics is a real-time coordination problem with physical consequences. Four pressures define every build.",
    challenges: [
      {
        icon: "gauge",
        title: "The operation never closes",
        body: "Trucks move at 3 AM, warehouses run shifts, and a downed tool costs money by the minute. Logistics software has to be fast on bad connections, tolerant of interrupted workflows and recoverable without losing the scan someone just made in a loading bay.",
      },
      {
        icon: "plug",
        title: "Everyone in the chain, one version of truth",
        body: "Shipper, carrier, driver, warehouse and end customer each hold a piece of the shipment's state — and they rarely agree. We build the event backbone that makes one timeline the shared truth, so customer service stops reconciling spreadsheets.",
      },
      {
        icon: "alert",
        title: "Exceptions are the job",
        body: "Damaged pallets, customs holds, failed deliveries, reroutes — the plan is the easy part; the exceptions are the business. Our tools surface exceptions with priority and context, and give operators one-tap resolution paths instead of five screens of digging.",
      },
      {
        icon: "users",
        title: "Users are in motion, often gloved",
        body: "Drivers dock-check on a phone in a cab; warehouse staff scan on rugged tablets between forklift runs. Interfaces must be glanceable, thumb-reachable and forgiving — big targets, offline patience and zero fine motor requirements.",
      },
    ],
    approachTitle: "How we solve it",
    approachIntro:
      "We embed with the operation, build the event backbone first, and design for the loading bay — in that order.",
    approach: [
      {
        title: "Study the operation where it happens",
        body: "Dock walkthroughs, driver ride-alongs, dispatch shadowing. Logistics requirements written in offices are usually wrong by 20% — we spend the first weeks where the freight actually moves.",
      },
      {
        title: "Build the event backbone",
        body: "One append-only timeline of shipment events — scans, handoffs, exceptions, proofs — feeding every screen: ops dashboard, driver app and customer tracking alike. When the source of truth is singular, every interface inherits its honesty.",
      },
      {
        title: "Design for gloves, glare and interruption",
        body: "Field flows get oversized targets, offline queues, instant resume and barcode-first input. Back-office consoles get dense, keyboard-driven power. Same system, two interaction models — each right for its context.",
      },
      {
        title: "Make the promise visible",
        body: "Customer-facing tracking gets the same craft as internal tools: honest ETAs, proactive delay notifications, clean proof of delivery. Visibility turns a logistics chain into a trust asset.",
      },
    ],
    deliverablesTitle: "What we ship",
    deliverablesIntro:
      "Operations platforms and tracking experiences — one system from warehouse door to doorstep.",
    deliverables: [
      {
        title: "Shipment tracking platforms",
        body: "Live timeline views, ETA honesty and proactive notifications for the people waiting on the freight.",
      },
      {
        title: "Fleet & driver tools",
        body: "Dispatch, assignments, navigation handoff, ePOD capture and driver checklists — built for the cab.",
      },
      {
        title: "Warehouse operations",
        body: "Inbound, putaway, picking and packing flows on scanner-friendly interfaces that keep pace with the shift.",
      },
      {
        title: "Route planning & optimization",
        body: "Plan, adjust and re-sequence in minutes when reality changes mid-route — not overnight.",
      },
      {
        title: "Exception management",
        body: "Prioritized exception queues with context and one-tap resolutions, so the day's problems get handled in order of cost.",
      },
      {
        title: "Integrations & EDI/API layer",
        body: "Carrier feeds, WMS/ERP connectivity and partner APIs — monitored, retried and reconciled.",
      },
    ],
    ctaTitle: "Moving freight and information together?",
    ctaBody:
      "Bring us your messiest exception flow — we will show you what a calm version looks like on the dock.",
  },

  {
    slug: "ecommerce",
    name: "E-commerce & Retail",
    icon: "ecommerce",
    cardBlurb:
      "Storefronts and operations engineered for conversion and scale.",
    metaTitle: "E-commerce & retail software & product design",
    metaDescription:
      "Intactic builds e-commerce and retail products — storefronts, checkouts, inventory and omnichannel tools — engineered for conversion, speed and scale.",
    hero: {
      eyebrow: "Industry focus",
      headline: "Commerce built to",
      accent: "convert and scale.",
      intro:
        "Online retail is a performance business wearing a visual one's clothes: every 100 milliseconds and every unclear label quietly tax revenue. We design and engineer storefronts and retail operations together — so the front converts and the back keeps up when it does.",
      chips: [
        "Storefronts",
        "Checkout",
        "Inventory & OMS",
        "Omnichannel",
      ],
    },
    stats: [
      TRUE_STATS.weeks,
      TRUE_STATS.retention,
      TRUE_STATS.inhouse,
    ],
    challengesTitle: "What makes e-commerce hard",
    challengesIntro:
      "Retail margins are thin, seasons are short and competitors are one tab away. Four forces shape every commerce engagement.",
    challenges: [
      {
        icon: "gauge",
        title: "Speed is revenue",
        body: "Slow product pages and laggy search tax every visit, and the tax compounds on mobile networks. We engineer perceived and actual performance as features: image pipelines, edge caching, instant search — measured against real devices, not office MacBooks.",
      },
      {
        icon: "alert",
        title: "Cart abandonment has many authors",
        body: "Surprise shipping costs, forced accounts, vague delivery dates and a payment step that feels unsafe — abandonment is rarely one flaw, it is a stack of small doubts. We audit the full checkout against each doubt and remove them one by one, testing after each.",
      },
      {
        icon: "plug",
        title: "Inventory truth across every channel",
        body: "Store POS, marketplace listings, warehouse stock and the webstore all sell from one pool — oversell once and you lose the customer twice. We synchronize inventory in near-real time and design the operational views that surface mismatches before they become refunds.",
      },
      {
        icon: "users",
        title: "Merchandising teams ship daily",
        body: "Campaigns, bundles and landing pages change constantly — waiting on a developer for every launch is the real bottleneck. We build merchandising tools the team can run themselves: scheduled campaigns, component-based pages and guardrails instead of gates.",
      },
    ],
    approachTitle: "How we solve it",
    approachIntro:
      "We treat the storefront and the operations floor as one product with two faces — and optimize the whole funnel, not just the homepage.",
    approach: [
      {
        title: "Audit the funnel with numbers",
        body: "We start from analytics: where visits die, where carts stall, where returns begin. Redesign priorities are ranked by recovered revenue, not by which page is easiest to paint.",
      },
      {
        title: "Rebuild the money path first",
        body: "Product detail → cart → checkout gets the deepest craft: clear pricing, honest delivery promises, guest checkout and payment methods your customers actually use. The rest of the store inherits the standard.",
      },
      {
        title: "Engineer for the sale you hope for",
        body: "Load-tested checkout, resilient inventory reservation and graceful queueing — the store stays fast on launch day, payday spikes and holiday peaks alike.",
      },
      {
        title: "Hand merchandising to merchandisers",
        body: "Campaign scheduling, reusable page sections and guardrailed templates let your team move at retail speed. Engineering ships the machine; marketing drives it.",
      },
    ],
    deliverablesTitle: "What we ship",
    deliverablesIntro:
      "Customer-facing commerce and the operational spine behind it — one system, measured on revenue.",
    deliverables: [
      {
        title: "Storefront experiences",
        body: "Fast, shoppable product pages, collections and search — designed for mobile-first buyers.",
      },
      {
        title: "Checkout & payment",
        body: "Streamlined checkout, guest flow, local payment methods and honest cost summaries — built to finish.",
      },
      {
        title: "Inventory & order management",
        body: "Stock sync, order routing, returns handling and oversell protection across every channel.",
      },
      {
        title: "Merchandising tools",
        body: "Campaign pages, bundles and scheduled promotions your team can launch without tickets.",
      },
      {
        title: "Customer accounts & loyalty",
        body: "Order history, reorder flows, wishlists and rewards that pull the second purchase forward.",
      },
      {
        title: "Analytics & experimentation",
        body: "Funnel dashboards and A/B hooks so every change is judged by the number it moves.",
      },
    ],
    ctaTitle: "Leaving revenue at checkout?",
    ctaBody:
      "Bring your funnel data — we will show you the three fixes worth the most and build them first.",
  },

  {
    slug: "education",
    name: "Education",
    icon: "education",
    cardBlurb:
      "Learning platforms that engage students and empower institutions.",
    metaTitle: "Education software & product design",
    metaDescription:
      "Intactic builds education technology — learning platforms, course delivery, assessments and institutional tools — that keeps students engaged and administration light.",
    hero: {
      eyebrow: "Industry focus",
      headline: "Learning platforms that",
      accent: "hold attention.",
      intro:
        "Education software competes with everything else on the student's screen. Winning is not about gamified gimmicks — it is about progress that feels visible, content that feels alive and administrative weight that stays invisible. We build both sides: the learning experience and the institution beneath it.",
      chips: [
        "Learning platforms",
        "Course delivery",
        "Assessments",
        "Institution tools",
      ],
    },
    stats: [
      TRUE_STATS.inhouse,
      TRUE_STATS.rating,
      TRUE_STATS.weeks,
    ],
    challengesTitle: "What makes education hard",
    challengesIntro:
      "The product has to serve reluctant, distracted learners and overloaded administrators at the same time. Four realities shape the sector.",
    challenges: [
      {
        icon: "users",
        title: "Motivation is the scarce resource",
        body: "Students open a learning app with the same attention they give everything else — and abandon it the moment progress feels unclear or effort feels wasted. We design motivation mechanics that are honest: visible streaks of real progress, achievable next steps and feedback that arrives fast enough to matter.",
      },
      {
        icon: "gauge",
        title: "One platform, many devices and connections",
        body: "Students learn on hand-me-down phones and campus Wi-Fi that buckles at exam season. The platform has to degrade gracefully — offline lesson access, low-bandwidth video and progress that syncs when the signal returns.",
      },
      {
        icon: "shield",
        title: "Student data deserves adult protection",
        body: "Minors' records, assessment integrity and institutional compliance intersect in education data. Access roles, retention limits and auditability are designed in from the start — aligned to the standards your institution answers to.",
      },
      {
        icon: "contract",
        title: "Faculty time is the hidden bottleneck",
        body: "Tools that add preparation overhead get quietly ignored, no matter what the license says. We design instructor flows to give time back: reusable materials, bulk grading, and analytics that answer questions instead of posing them.",
      },
    ],
    approachTitle: "How we solve it",
    approachIntro:
      "We start from the learner's emotional state and end with the registrar's reporting requirements — the full arc in one build.",
    approach: [
      {
        title: "Design the learning loop",
        body: "Content → practice → feedback → visible progress. Every course experience we build reinforces this loop, because the moment a learner cannot feel progress, the product has already lost them.",
      },
      {
        title: "Build for the weakest device",
        body: "Progressive loading, offline-first lessons, adaptive media quality — tested on low-end hardware and throttled connections, not just the design team's laptops.",
      },
      {
        title: "Make assessment trustworthy on both sides",
        body: "Integrity tooling that respects honest students, grading flows that respect instructors, and feedback that reaches learners while it still matters.",
      },
      {
        title: "Instrument engagement honestly",
        body: "Completion, drop-off and struggle points are measured from day one — so course design improves from evidence, not semester-end anecdotes.",
      },
    ],
    deliverablesTitle: "What we ship",
    deliverablesIntro:
      "Learner experiences and institutional systems — one platform that serves the classroom and the records office.",
    deliverables: [
      {
        title: "Learning platforms",
        body: "Course homes, structured lessons and progress tracking designed around the motivation loop.",
      },
      {
        title: "Course delivery & media",
        body: "Video, reading and interactive content with adaptive quality and offline access.",
      },
      {
        title: "Assessment & practice",
        body: "Quizzes, assignments and feedback flows with integrity safeguards and bulk grading.",
      },
      {
        title: "Institution dashboards",
        body: "Enrollment, engagement and outcomes reporting that answers real administrative questions.",
      },
      {
        title: "Faculty & admin tools",
        body: "Course management, scheduling and communication tools that give instructors time back.",
      },
      {
        title: "Parent & guardian views",
        body: "Progress visibility and communication for the people investing in the learner's success.",
      },
    ],
    ctaTitle: "Building for the next cohort?",
    ctaBody:
      "Bring us your course flow — we will design the version students actually finish.",
  },

  {
    slug: "telecom",
    name: "Telecom",
    icon: "telecom",
    cardBlurb:
      "Self-service experiences that simplify plans, accounts and support.",
    metaTitle: "Telecom software & product design",
    metaDescription:
      "Intactic builds telecom products — self-service portals, plan configurators, account management and support tools — that cut call-center volume and customer churn.",
    hero: {
      eyebrow: "Industry focus",
      headline: "Telecom experiences that",
      accent: "de-ring the hotline.",
      intro:
        "Every confusing bill and buried setting becomes a call-center ticket — and every ticket is a churn risk with a hold time. We build telecom self-service that customers actually prefer: plans you can understand, accounts you can manage and problems you can solve at 2 AM without speaking to anyone.",
      chips: [
        "Self-service portals",
        "Plan configurators",
        "Account management",
        "Support automation",
      ],
    },
    stats: [
      TRUE_STATS.retention,
      TRUE_STATS.inhouse,
      TRUE_STATS.weeks,
    ],
    challengesTitle: "What makes telecom hard",
    challengesIntro:
      "Telecom products carry decades of tariff complexity and millions of existing accounts. Four constraints dominate.",
    challenges: [
      {
        icon: "contract",
        title: "Plans are complex by history, not by choice",
        body: "Legacy tariffs, bundles, proration rules and regional pricing make even the billing team reach for the manual. We translate that complexity into interfaces that show one honest number — with the itemization available, not forced.",
      },
      {
        icon: "plug",
        title: "Decades of systems of record",
        body: "CRM, billing stacks and provisioning engines from different eras must all agree before a customer can change a plan. We design the orchestration layer that makes them agree quickly — and fail loudly when they cannot, so support is never debugging in the dark.",
      },
      {
        icon: "users",
        title: "Every demographic is the user",
        body: "From students managing a data plan on a phone to a small business owner administering twenty lines. Self-service has to work for both: progressive disclosure for complexity, high legibility defaults for everyone.",
      },
      {
        icon: "gauge",
        title: "Support cost is the scoreboard",
        body: "In telecom, a product decision is a call-volume decision. Every flow we ship is measured against deflection — did this screen resolve the question without a human — and every failure mode gets a self-service recovery path.",
      },
    ],
    approachTitle: "How we solve it",
    approachIntro:
      "We map the tariff labyrinth, wrap the legacy core in a clean orchestration layer and design every flow to deflect a call.",
    approach: [
      {
        title: "Decode the plan complexity first",
        body: "We sit with the billing and tariff teams until the rules are modeled — not summarized. The interface can only be as honest as the model beneath it is correct.",
      },
      {
        title: "Wrap the legacy core, don't replace it",
        body: "A clean API and event layer over existing CRM and billing systems gives the experience speed without a multi-year migration. Swappable pieces get modernized where the ROI is real.",
      },
      {
        title: "Design the top twenty care journeys",
        body: "Plan change, top-up, eSIM activation, bill dispute, usage question — we build self-service flows for the reasons people actually call, ranked by volume, each with its own success metric.",
      },
      {
        title: "Measure deflection like revenue",
        body: "Every flow ships with call-deflection and completion analytics. The roadmap is ordered by tickets removed per month — a number the CFO can feel.",
      },
    ],
    deliverablesTitle: "What we ship",
    deliverablesIntro:
      "Customer-facing self-service and the operational layer that keeps it truthful.",
    deliverables: [
      {
        title: "Self-service portals",
        body: "Usage, plan management, top-ups and upgrades — resolvable in minutes, on any device.",
      },
      {
        title: "Plan configurators",
        body: "Guided plan comparison and customization that turns tariff complexity into a clear choice.",
      },
      {
        title: "eSIM & activation flows",
        body: "Onboarding, number porting and eSIM activation that a first-time customer completes unaided.",
      },
      {
        title: "Billing & usage transparency",
        body: "Itemized, comprehensible bills with drill-down usage — the single biggest call driver, solved.",
      },
      {
        title: "Support automation",
        body: "Guided resolution paths and honest escalation — automation where it works, humans where it matters.",
      },
      {
        title: "Orchestration & API layer",
        body: "The clean interface over legacy CRM/billing that keeps every screen fast and truthful.",
      },
    ],
    ctaTitle: "Ringing call volume down?",
    ctaBody:
      "Bring your top ten call drivers — we will design the self-service that retires them.",
  },
];

export const INDUSTRY_SLUGS = INDUSTRIES.map((i) => i.slug);

export function getIndustry(slug: string): Industry | undefined {
  return INDUSTRIES.find((i) => i.slug === slug);
}
