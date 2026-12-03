/**
 * Industry detail data — single source of truth for the eight
 * /industries/[slug] pages and the home carousel.
 *
 * 2026-12-03 (client roster revision): the industries we actually work
 * in are — EdTech, E-Commerce, Legal Tech, Pharma, Telecom, Retail,
 * Software/ITES, Startups. The five previous sectors NOT in this list
 * were removed; EdTech/E-Commerce/Telecom copy carries over from the
 * approved v1 where the substance still holds; Legal Tech, Pharma,
 * Retail, Software/ITES and Startups are new corporate copy written
 * for this roster.
 *
 * Writing rules honored here:
 *   • honest claims only — no invented client counts or awards; the
 *     stats are the company's own published facts (4.9 rating, 98%
 *     returning clients, ~6-week first release, 100% in-house team)
 *   • compliance phrased as practices ("aligned to ALCOA/GDPR
 *     principles"), never as certifications we do not hold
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
    slug: "edtech",
    name: "EdTech",
    icon: "edtech",
    cardBlurb:
      "Learning platforms that hold attention and prove their outcomes.",
    metaTitle: "EdTech software & product design",
    metaDescription:
      "Intactic builds EdTech products — learning platforms, course delivery, assessments and institutional tools — that keep students engaged and administration light.",
    hero: {
      eyebrow: "Industry focus",
      headline: "Learning products that",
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
    challengesTitle: "What makes EdTech hard",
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
    slug: "ecommerce",
    name: "E-Commerce",
    icon: "ecommerce",
    cardBlurb:
      "Storefronts and commerce operations engineered to convert and scale.",
    metaTitle: "E-commerce software & product design",
    metaDescription:
      "Intactic builds e-commerce products — storefronts, checkouts, inventory and omnichannel tools — engineered for conversion, speed and scale.",
    hero: {
      eyebrow: "Industry focus",
      headline: "Commerce built to",
      accent: "convert and scale.",
      intro:
        "Online retail is a performance business wearing a visual one's clothes: every 100 milliseconds and every unclear label quietly tax revenue. We design and engineer storefronts and commerce operations together — so the front converts and the back keeps up when it does.",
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
    slug: "legaltech",
    name: "Legal Tech",
    icon: "legaltech",
    cardBlurb:
      "Practice tools that turn document chaos into a defensible workflow.",
    metaTitle: "Legal tech software & product design",
    metaDescription:
      "Intactic builds legal technology — matter management, contract automation, document intelligence and client portals — engineered for accuracy, auditability and confidentiality.",
    hero: {
      eyebrow: "Industry focus",
      headline: "Legal software where",
      accent: "accuracy is law.",
      intro:
        "Legal work is judgment wrapped in procedure — and the software around it must never distort either. We build practice tools that respect the profession's constraints: absolute confidentiality, defensible audit trails and interfaces precise enough that a misclick can never change a fact.",
      chips: [
        "Matter management",
        "Contract automation",
        "Document intelligence",
        "Client portals",
      ],
    },
    stats: [
      TRUE_STATS.inhouse,
      TRUE_STATS.weeks,
      TRUE_STATS.retention,
    ],
    challengesTitle: "What makes legal tech hard",
    challengesIntro:
      "Legal software carries professional responsibility most products never face. Four constraints dominate every build.",
    challenges: [
      {
        icon: "shield",
        title: "Confidentiality is absolute",
        body: "Privileged material passes through these systems — one leak is a career-ending event for a firm and a catastrophe for a client. Role-based access, encrypted storage, matter-level isolation and audit trails are architected before the first screen is designed, and reviewed as sprint gates thereafter.",
      },
      {
        icon: "contract",
        title: "Documents are the product",
        body: "Contracts, filings and evidence arrive as decades of formats, versions and redline layers. Search, comparison and version integrity have to be exact — 'close enough' is malpractice. We build document pipelines that treat every clause as data without ever losing the original.",
      },
      {
        icon: "alert",
        title: "Errors are not recoverable",
        body: "A missed limitation date or a wrong cross-reference is not a bug, it is a liability. We design for verification: dual-confirm on consequential actions, complete undo histories and states that always say exactly what will happen before it happens.",
      },
      {
        icon: "clock",
        title: "Billable time is the scarcest resource",
        body: "Tools that slow a lawyer down get abandoned within a week, whatever the committee decided. Every flow is timed against real practice tasks — drafting, review, filing — and anything that adds minutes without removing more gets cut.",
      },
    ],
    approachTitle: "How we solve it",
    approachIntro:
      "We learn the practice first, engineer the security model second, and only then design the interface — in that order, every engagement.",
    approach: [
      {
        title: "Map the practice, not just the process",
        body: "We shadow attorneys and paralegals through matter lifecycles — intake, drafting, review, filing, billing. The brief comes from how the practice actually runs, including the informal workarounds nobody puts in the requirements.",
      },
      {
        title: "Architect the confidentiality model early",
        body: "Matter isolation, role hierarchies, retention rules and audit logging are defined while the data model is still on the whiteboard. Every later feature inherits the model — security is never retrofitted.",
      },
      {
        title: "Design for verification, not speed alone",
        body: "Consequential actions carry previews and dual confirms; document comparisons highlight exactly what changed; undo is complete and visible. Speed comes from removing steps, never from removing certainty.",
      },
      {
        title: "Automate the repetitive, respect the judgment",
        body: "Templates, clause libraries and intake triage get automated because they are mechanical. Judgment stays with the attorney — the tool surfaces the precedent and the risk, never the decision.",
      },
    ],
    deliverablesTitle: "What we ship",
    deliverablesIntro:
      "Practice-facing systems and client-facing portals — built for accuracy, auditability and confidentiality.",
    deliverables: [
      {
        title: "Matter & case management",
        body: "Matter lifecycles, deadlines with limitation-date protection, task assignment and conflict checks in one system.",
      },
      {
        title: "Contract automation",
        body: "Clause libraries, guided drafting, redlining and approval flows that compress turnaround from days to hours.",
      },
      {
        title: "Document intelligence",
        body: "Search across entire matter histories, exact version comparison and extraction that turns archives into answers.",
      },
      {
        title: "Client portals",
        body: "Secure document exchange, matter status visibility and e-signature — transparency clients can see without a phone call.",
      },
      {
        title: "Billing & time capture",
        body: "Time tracking that reconstructs itself from activity, trust accounting views and clean, defensible invoices.",
      },
      {
        title: "Compliance & audit layer",
        body: "Access matrices, immutable audit trails and data-governance records mapped to the rules your jurisdiction enforces.",
      },
    ],
    ctaTitle: "Practice moving faster than its tools?",
    ctaBody:
      "Bring us your heaviest document workflow — we will show you what a defensible, automated version looks like.",
  },

  {
    slug: "pharma",
    name: "Pharma",
    icon: "pharma",
    cardBlurb:
      "Research and operations software built for traceability and rigor.",
    metaTitle: "Pharma software & product design",
    metaDescription:
      "Intactic builds pharma software — research data systems, trial support tools, batch traceability and compliance-ready operations — with data integrity engineered in from day one.",
    hero: {
      eyebrow: "Industry focus",
      headline: "Pharma systems where",
      accent: "integrity is the product.",
      intro:
        "In pharmaceutical software, a data point is never just a data point — it is evidence. Regulators, auditors and patients all depend on the record being complete, attributable and unaltered. We build research and operations systems where data integrity is not a feature list; it is the architecture.",
      chips: [
        "Research data systems",
        "Trial support tools",
        "Batch traceability",
        "Quality & compliance",
      ],
    },
    stats: [
      TRUE_STATS.inhouse,
      TRUE_STATS.retention,
      TRUE_STATS.weeks,
    ],
    challengesTitle: "What makes pharma hard",
    challengesIntro:
      "Pharma software sits under the heaviest regulatory microscope of any industry we serve. Four pressures define the work.",
    challenges: [
      {
        icon: "shield",
        title: "Data integrity is audited, not assumed",
        body: "Every record must be attributable, legible, contemporaneous, original and accurate — the ALCOA principles regulators inspect for. We design audit trails as first-class data: who changed what, when and why, immutable by design, with electronic signatures where the process demands them.",
      },
      {
        icon: "contract",
        title: "Validation is a deliverable",
        body: "A pharma system ships with its evidence: requirement traceability, test protocols and deviation records. We build the validation documentation alongside the software, not as an afterthought scramble before an inspection.",
      },
      {
        icon: "alert",
        title: "Errors carry patient consequences",
        body: "A wrong concentration in a batch record or a lost stability alert is a safety event, not a support ticket. Critical values get redundant capture, range validation at entry and escalation paths that reach a human before the state becomes a decision.",
      },
      {
        icon: "plug",
        title: "Legacy instruments and systems persist",
        body: "LIMS, ERP and lab instruments from different decades must interoperate — greenfield islands are not an option. We integrate around what exists, with interfaces that log every handoff so the audit trail survives the seams.",
      },
    ],
    approachTitle: "How we solve it",
    approachIntro:
      "Our pharma engagements follow a compliance-first arc — the regulatory shape of the system is settled before a single screen is designed.",
    approach: [
      {
        title: "Model the process to the regulatory standard",
        body: "We map workflows against the rules that govern them — GxP principles for the process, ALCOA for the data. The model names every record, signature and retention rule explicitly, and the client's quality team reviews it before build.",
      },
      {
        title: "Engineer the audit trail as the foundation",
        body: "Immutable event logs, role-based access and electronic signatures are built into the data layer first. Screens come later and can only read and write through the governed path — there is no unlogged route to the data.",
      },
      {
        title: "Design for the analyst and the auditor",
        body: "Lab and operations users get glanceable, glove-friendly, error-proof entry flows. Auditors get reconstruction views that answer a question in minutes: the complete history of any record, presented as evidence.",
      },
      {
        title: "Ship the validation evidence with the software",
        body: "Traceability matrices, test protocols and deviation records are produced as we build, so validation is a by-product of development instead of a project after it.",
      },
    ],
    deliverablesTitle: "What we ship",
    deliverablesIntro:
      "Research and operations systems with the compliance evidence built in — not bolted on.",
    deliverables: [
      {
        title: "Research data systems",
        body: "Structured capture for experiments and studies, with versioning, attribution and search across the full history.",
      },
      {
        title: "Trial support tools",
        body: "Participant scheduling, visit tracking and study documentation — aligned to the oversight your trial operates under.",
      },
      {
        title: "Batch & inventory traceability",
        body: "Genealogy from raw material to finished lot — every step, sign-off and exception recorded and retrievable.",
      },
      {
        title: "Quality & deviation management",
        body: "Deviations, CAPA workflows and change control with escalation paths that reach a human in time.",
      },
      {
        title: "Instrument & LIMS integration",
        body: "Interfaces to lab systems and instruments with logged, monitored handoffs — no silent gaps in the trail.",
      },
      {
        title: "Audit & inspection views",
        body: "Reconstruction of any record's full history in minutes — evidence presented, not assembled under pressure.",
      },
    ],
    ctaTitle: "Building under the microscope?",
    ctaBody:
      "Bring us the process your auditors question most — we will design the version that answers before they ask.",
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

  {
    slug: "retail",
    name: "Retail",
    icon: "retail",
    cardBlurb:
      "In-store and omnichannel tools that make every location feel flagship.",
    metaTitle: "Retail software & product design",
    metaDescription:
      "Intactic builds retail technology — POS experiences, omnichannel inventory, store operations and staff tools — that make every location run like the flagship.",
    hero: {
      eyebrow: "Industry focus",
      headline: "Retail technology that",
      accent: "sells in store and online.",
      intro:
        "Retail software fails in the aisle, not in the boardroom: a queue that crawls, a price that does not match the app, a staff tablet that drops at the counter. We build in-store and omnichannel tools that survive the shop floor — fast on bad Wi-Fi, legible under warehouse lighting, honest about stock.",
      chips: [
        "Point of sale",
        "Omnichannel inventory",
        "Store operations",
        "Staff tools",
      ],
    },
    stats: [
      TRUE_STATS.weeks,
      TRUE_STATS.inhouse,
      TRUE_STATS.rating,
    ],
    challengesTitle: "What makes retail hard",
    challengesIntro:
      "Retail runs on thin margins, seasonal staff and physical reality. Four pressures shape every build.",
    challenges: [
      {
        icon: "gauge",
        title: "The counter cannot wait",
        body: "A POS that stutters during a Saturday rush costs more than it ever saved. Checkout flows are engineered for sub-second item adds, offline-first operation and receipt printing that survives a network drop — the sale completes no matter what the router is doing.",
      },
      {
        icon: "plug",
        title: "One truth across store and online",
        body: "The shelf, the app and the marketplace must agree on price and availability — every mismatch is either a lost sale or an angry customer. We synchronize the stock ledger in near-real time and surface mismatch alerts before customers find them.",
      },
      {
        icon: "users",
        title: "Seasonal staff, five-minute training",
        body: "High turnover means the interface must teach itself: large targets, obvious next steps, no jargon. New associates complete their first supervised sale within minutes — the interface carries the training load, not the manager.",
      },
      {
        icon: "alert",
        title: "Promotions change like weather",
        body: "Prices, bundles and loyalty rules shift weekly across thousands of SKUs. We build the promotion engine so head office schedules changes and every till, shelf label and app updates together — one decision, propagated everywhere at once.",
      },
    ],
    approachTitle: "How we solve it",
    approachIntro:
      "We start on the shop floor, build the stock ledger as the spine, and design for the busiest hour of the busiest day.",
    approach: [
      {
        title: "Study the floor before drawing anything",
        body: "We shadow associates through opening, rush and closing — at the flagship and at the smallest store. The design brief comes from the counter, the stockroom and the queue, not from head office alone.",
      },
      {
        title: "Build the stock ledger first",
        body: "One service records every movement — sale, return, transfer, shrinkage — and every surface reads from it. When the ledger is singular, the shelf label, the till and the app can never disagree for long.",
      },
      {
        title: "Design for the worst hour",
        body: "Rush-hour flows are load-tested with real hardware: sub-second scans, offline queues, and receipts that print when the network does not. Calm software at peak is the whole job.",
      },
      {
        title: "Ship the head-office console with it",
        body: "Promotions, pricing and store analytics live in one console, so the retail team moves at retail speed without filing engineering tickets.",
      },
    ],
    deliverablesTitle: "What we ship",
    deliverablesIntro:
      "Store-floor systems and head-office consoles — one platform from counter to dashboard.",
    deliverables: [
      {
        title: "Point of sale",
        body: "Fast, offline-first checkout with returns, holds, split tenders and receipt flows built for rush hour.",
      },
      {
        title: "Omnichannel inventory",
        body: "Real-time stock across store, warehouse and online channels — click-and-collect and ship-from-store included.",
      },
      {
        title: "Store operations",
        body: "Opening/closing checklists, task management, shelf-label printing and transfer workflows for every location.",
      },
      {
        title: "Staff & scheduling tools",
        body: "Shift planning, role permissions and guided workflows that let new associates contribute from day one.",
      },
      {
        title: "Promotions & pricing engine",
        body: "Scheduled campaigns, bundle rules and loyalty pricing propagated to every channel simultaneously.",
      },
      {
        title: "Retail analytics",
        body: "Sales, basket and conversion dashboards per store and per associate — measured where it happens.",
      },
    ],
    ctaTitle: "Making every store the flagship?",
    ctaBody:
      "Bring us your rush-hour bottleneck — we will build the version that stays calm at peak.",
  },

  {
    slug: "software-ites",
    name: "Software & ITES",
    icon: "software-ites",
    cardBlurb:
      "Product engineering for teams that ship their own platforms.",
    metaTitle: "Software & ITES engineering",
    metaDescription:
      "Intactic partners with software companies and ITES providers — product engineering, platform modernization, API systems and delivery acceleration under one senior team.",
    hero: {
      eyebrow: "Industry focus",
      headline: "Engineering partners for",
      accent: "teams that ship.",
      intro:
        "Software companies do not need another vendor — they need a team that can take a module, a migration or a whole product line and run with it at production standard. We embed with your engineers, speak your stack and hand back code your team is proud to inherit.",
      chips: [
        "Product engineering",
        "Platform modernization",
        "API & data systems",
        "Delivery acceleration",
      ],
    },
    stats: [
      TRUE_STATS.inhouse,
      TRUE_STATS.weeks,
      TRUE_STATS.rating,
    ],
    challengesTitle: "What makes software & ITES hard",
    challengesIntro:
      "When the client is a technology company itself, the bar is different. Four expectations define the work.",
    challenges: [
      {
        icon: "users",
        title: "The client can judge the code",
        body: "Our buyers review pull requests. Hand-wavy estimates and vague ownership do not survive contact with a client engineering team. Every engagement runs on named engineers, reviewable code and demonstrations on real environments — credibility is the entry ticket.",
      },
      {
        icon: "gauge",
        title: "Velocity without debt",
        body: "Teams bring us in to go faster, but shortcuts that slow the product six months later are a bad trade. We hold the line on architecture: tests, typed contracts and documentation ship with the feature, so the speed we add compounds instead of decaying.",
      },
      {
        icon: "plug",
        title: "Their platform, their rules",
        body: "Monoliths, microservices, legacy frameworks, internal CLIs — we work inside the client's stack and standards, not ours. The code we leave behind has to look like the codebase wants to look, or it will be rewritten the day we leave.",
      },
      {
        icon: "clock",
        title: "Roadmaps do not wait for hiring",
        body: "The gap between an approved roadmap and an available team is where products stall. We plug that gap with a team that starts delivering in the first sprint — onboarding into the codebase, not into a six-week discovery theater.",
      },
    ],
    approachTitle: "How we work",
    approachIntro:
      "The operating model for technology clients: senior engineers, client standards, production evidence from week one.",
    approach: [
      {
        title: "Onboard into the codebase, fast",
        body: "First sprint: run the platform locally, ship a small reviewed change, join the client's rituals. By week two we are taking tickets at the client's own definition of done — the ramp is measured in days, not months.",
      },
      {
        title: "Hold the client's standards",
        body: "Their review culture, their CI gates, their architecture decisions. We write code the client's seniors would merge without hesitation, and we document as we go so ownership transfers cleanly.",
      },
      {
        title: "Own outcomes, not tickets",
        body: "We take modules and metrics — checkout latency, migration completion, release cadence — and answer for the number, not the story. Weekly demonstrations on real environments, no status-report theater.",
      },
      {
        title: "Leave the team stronger",
        body: "Pairing, documentation and knowledge transfer are part of the engagement, not an exit formality. When we step away, your engineers own everything we built.",
      },
    ],
    deliverablesTitle: "What we ship",
    deliverablesIntro:
      "Production modules, migrations and platforms — delivered inside your stack, to your standards.",
    deliverables: [
      {
        title: "Product engineering",
        body: "Feature modules, full products and UX rebuilds carried from design through production release.",
      },
      {
        title: "Platform modernization",
        body: "Incremental migrations off legacy frameworks — strangler patterns, zero big-bang cutovers, measurable checkpoints.",
      },
      {
        title: "API & integration systems",
        body: "Typed API design, event pipelines and third-party integrations with contract tests and monitoring.",
      },
      {
        title: "Performance & scale work",
        body: "Profiling, caching layers and database work that moves real metrics — latency, throughput, cost per request.",
      },
      {
        title: "Delivery acceleration",
        body: "Embedded squads that raise release cadence while holding quality gates — speed you can keep after we leave.",
      },
      {
        title: "Technical handover",
        body: "Documentation, pairing sessions and runbooks so the client team owns every line we touched.",
      },
    ],
    ctaTitle: "Roadmap ahead of your hiring?",
    ctaBody:
      "Tell us the module you need shipped — we will show you what a senior embedded team delivers in the first sprint.",
  },

  {
    slug: "startups",
    name: "Startups",
    icon: "startups",
    cardBlurb:
      "From first prototype to funded product — one team, zero hand-offs.",
    metaTitle: "Startup software & product design",
    metaDescription:
      "Intactic builds with founders — MVPs, investor-ready prototypes and production platforms — with one senior team from first sketch to launch and beyond.",
    hero: {
      eyebrow: "Industry focus",
      headline: "Startup products built",
      accent: "to earn the next round.",
      intro:
        "A startup build is judged twice — by users who expect polish and by investors who expect traction. We build products that satisfy both: an MVP fast enough to reach the market this quarter, on foundations solid enough that the Series A due-diligence question 'can this scale?' answers itself.",
      chips: [
        "MVP builds",
        "Investor-ready prototypes",
        "Launch engineering",
        "Founding-team augmentation",
      ],
    },
    stats: [
      TRUE_STATS.weeks,
      TRUE_STATS.retention,
      TRUE_STATS.inhouse,
    ],
    challengesTitle: "What makes startup builds hard",
    challengesIntro:
      "Startups carry constraints that would kill a corporate project — and advantages corporates would pay for. Four realities define the work.",
    challenges: [
      {
        icon: "clock",
        title: "Runway is the real deadline",
        body: "The question is never 'when will it be perfect' but 'when will it be in users' hands with enough runway left to iterate'. We scope ruthlessly to the riskiest assumption — the version that tests the business, not the version that satisfies a checklist.",
      },
      {
        icon: "users",
        title: "Founders wear every hat",
        body: "The CEO is also the product manager, the recruiter and the sales team. Product decisions stall when everything routes through one exhausted person. We bring a full product team — strategy, design, engineering — so the founder decides direction while we carry execution.",
      },
      {
        icon: "alert",
        title: "Pivot risk is built-in",
        body: "Half of what a startup builds this quarter gets rewritten after the market speaks. We build for the pivot: clean modules, honest boundaries and no over-engineering — strong enough to launch on, loose enough to change without a rewrite.",
      },
      {
        icon: "gauge",
        title: "Demo day is a hard date",
        body: "Investor demos and launch windows do not move because engineering is 'almost there'. We work backwards from the fixed date, cut scope — never quality — and ship a story-ready product on the day the room fills up.",
      },
    ],
    approachTitle: "How we work with founders",
    approachIntro:
      "One senior team from first sketch to launch — the operating model built for zero-to-one.",
    approach: [
      {
        title: "Pressure-test the idea before building it",
        body: "Week one is a working session, not a kickoff deck: which assumption kills this business if it is wrong? The MVP scope is the smallest product that tests exactly that — everything else waits for evidence.",
      },
      {
        title: "Design and build in one motion",
        body: "Design, engineering and strategy sit in the same team and the same sprint. The prototype becomes the product — no agency-to-vendor relay, no re-translation loss, no 'the design is done, now find someone to build it'.",
      },
      {
        title: "Ship a real foundation, not a throwaway",
        body: "The MVP is fast, but it is not fake: typed code, real auth, real payments, real deployments. When traction arrives, the system scales with the story instead of becoming the cautionary tale in technical due diligence.",
      },
      {
        title: "Stay past launch",
        body: "Launch is the middle. We stay on through the iteration loop the market forces — measuring, cutting, adding — so the product keeps improving while the founder keeps raising, selling and hiring.",
      },
    ],
    deliverablesTitle: "What we ship",
    deliverablesIntro:
      "From prototype to production platform — one team, everything a zero-to-one product needs.",
    deliverables: [
      {
        title: "MVP products",
        body: "The smallest product that tests the riskiest assumption — launched in weeks, built to iterate.",
      },
      {
        title: "Investor-ready prototypes",
        body: "Clickable, story-ready experiences that demonstrate the vision in the room, on the day it matters.",
      },
      {
        title: "Production platforms",
        body: "Typed stacks, real infrastructure and CI/CD — the foundation that scales past the raise.",
      },
      {
        title: "Brand & product identity",
        body: "Naming support, visual identity and the product's design system — one coherent face from pitch deck to app.",
      },
      {
        title: "Launch analytics",
        body: "The metrics loop wired from day one — activation, retention and the numbers the next round will ask about.",
      },
      {
        title: "Founding-team augmentation",
        body: "Senior design and engineering embedded with the founders until the first hires are ready to take over.",
      },
    ],
    ctaTitle: "Building toward the next round?",
    ctaBody:
      "Bring us the idea and the deadline — we will scope the MVP that tests it and ship on the date.",
  },
];

export const INDUSTRY_SLUGS = INDUSTRIES.map((i) => i.slug);

export function getIndustry(slug: string): Industry | undefined {
  return INDUSTRIES.find((i) => i.slug === slug);
}
