/**
 * Service detail pages data — all three categories, one entry per
 * /services/[slug] route: Design (work log 95), Development (log 96)
 * and Artificial Intelligence (log 97). Client request 2026-12-13:
 * "musemind.com এর অনুকরণে … প্রথমে Design সেকশনের সব গুলা সার্ভিস এর
 * ভেতরের পেইজ বানাতে হবে" — then, same day: "এইবার পরের সেকশন
 * Development এর সার্ভিস গুলার জন্যে নিজস্ব পেইজ বানাতে হবে" — and:
 * "এইবার পরের সেকশন টার সব পেজ গুলাও ডীজাইন করে ফেলো" (the AI shelf).
 *
 * SPINE — musemind.com's service pages were studied live (ui-ux-design,
 * brand-design, website-redesign, 2026-12-13) for STRUCTURE only:
 *   hero → problem agitation → service scope → process → proof/cases →
 *   FAQ → final CTA. The words are 100% Intactic's own corporate voice —
 *   nothing copied (§2.1 / Master §7.2: reference for structure and
 *   quality bar, never content).
 *
 * HONESTY RULE (§2.1.3) — no invented numbers, clients or awards. The
 * only proof cited is our own three published case studies (Chatta
 * Metro, Shamlai, Ainangon) and the site's standing facts (98% client
 * return rate, 100% in-house team, 4 live products). Claims are
 * qualitative where a number would be invented — notably, several
 * Development and AI pages frame our own PWA products (and Ainangon,
 * the Legal AI platform we built and run) as the honest proof of
 * mobile/commerce/AI engineering; none claim App Store, Shopify or
 * enterprise-AI client histories the company does not have.
 *
 * The pages these drive live at /services/[slug] (template:
 * ./page-shell.tsx). Rows in the home Services section link here via
 * home/services-data.ts hrefs — all three categories now ship dedicated
 * pages: Design (log 95), Development (log 96), Artificial Intelligence
 * (log 97, the client's stated order completed).
 */

export type ServiceDetailItem = { title: string; body: string };

export type ServiceDetailSection = {
  eyebrow: string;
  title: string;
  intro: string;
};

export type ServiceCategoryKey = "design" | "development" | "ai";

export type ServiceDetail = {
  /** URL slug — /services/<slug> (mirrors the home section's service name). */
  slug: string;
  /** Owning category key from home/services-data.ts. */
  category: ServiceCategoryKey;
  /** The service's display name (the home section row label). */
  name: string;
  metaTitle: string;
  metaDescription: string;
  hero: {
    eyebrow: string;
    /** Display headline; `accent` renders in brand orange (house hero). */
    headline: string;
    accent: string;
    intro: string;
    chips: string[];
  };
  problems: ServiceDetailSection & { items: ServiceDetailItem[] };
  scope: ServiceDetailSection & { items: ServiceDetailItem[] };
  process: ServiceDetailSection & { steps: ServiceDetailItem[] };
  proof: ServiceDetailSection & {
    /** Slugs from case-studies/data.ts CASE_STUDIES_PAGE.cases. */
    caseSlugs: string[];
  };
  faq: ServiceDetailSection & { items: { q: string; a: string }[] };
  cta: { title: string; body: string };
};

export const DESIGN_SERVICE_DETAILS: ServiceDetail[] = [
  {
    slug: "ui-ux-design",
    category: "design",
    name: "UI/UX Design",
    metaTitle: "UI/UX Design Services",
    metaDescription:
      "Discovery-led UI/UX design: flows, wireframes, high-fidelity UI and a token-based design system — every state designed, every handoff developer-ready.",
    hero: {
      eyebrow: "UI/UX design services",
      headline: "Interfaces that earn trust,",
      accent: "screen by screen.",
      intro:
        "Intactic designs interfaces the way engineers build software: discovery first, decisions written down, every state designed. The result is a product your users understand on first touch — and your team can extend without guesswork.",
      chips: [
        "Discovery-led",
        "Every state designed",
        "WCAG 2.2 AA aware",
        "Developer-ready handoff",
      ],
    },
    problems: {
      eyebrow: "The problem space",
      title: "Where UI/UX usually breaks.",
      intro:
        "Most interface problems are not visual. They are structural — and they keep surfacing as the four failures below.",
      items: [
        {
          title: "Flows built around the org chart",
          body: "Screens mirror the company's internal structure instead of the user's next step, so every task takes more taps than it should.",
        },
        {
          title: "States nobody designed",
          body: "Loading, empty, error and success screens are improvised at build time — and the product reads unfinished exactly when the user is waiting.",
        },
        {
          title: "Beautiful screens, missing system",
          body: "Visuals drift screen by screen without tokens or a component library, so every new feature starts the design from zero.",
        },
        {
          title: "Handoffs that lose intent",
          body: "A static file is not a spec. Without naming, spacing and behavior rules, engineering re-interprets the design and the product drifts.",
        },
      ],
    },
    scope: {
      eyebrow: "Scope of work",
      title: "What a UI/UX engagement ships.",
      intro:
        "A complete design engagement — from the first research question to a system engineering can build against.",
      items: [
        {
          title: "UX research & goal mapping",
          body: "User interviews, task flows and success metrics, so every screen answers a real need before it gets drawn.",
        },
        {
          title: "Navigation & content model",
          body: "Navigation, hierarchy and content structure decided on paper first — where changes are cheap.",
        },
        {
          title: "Wireframes to high-fidelity UI",
          body: "From low-fi flows to the final interface, iterated with you at every step of the way.",
        },
        {
          title: "Interaction & motion design",
          body: "Feedback, transitions and micro-interactions specified, not improvised — subtle, fast and purposeful.",
        },
        {
          title: "Tokens & component library",
          body: "Color, type, spacing and components defined as named tokens, so the product stays consistent as it grows.",
        },
        {
          title: "Full-state coverage & handoff",
          body: "Every state designed — then documented for engineering with clear behavior rules and named layers.",
        },
      ],
    },
    process: {
      eyebrow: "Our approach",
      title: "How a UI/UX engagement runs.",
      intro:
        "Five steps, each reviewed with you before the next one starts — no black-box phases.",
      steps: [
        {
          title: "Discovery & alignment",
          body: "We map users, tasks and business goals, and agree what success looks like before any screen exists.",
        },
        {
          title: "Flows & wireframes",
          body: "Structure comes first: navigation, task flows and low-fidelity screens you can react to cheaply.",
        },
        {
          title: "Visual design & system",
          body: "High-fidelity UI on a token-based system — typography, color and components that scale past launch.",
        },
        {
          title: "Validation & refinement",
          body: "Flows are walked as a first-timer would: states, edge cases and accessibility checked before anything ships.",
        },
        {
          title: "Engineering handoff",
          body: "Named layers, tokens, behavior notes — a handoff that becomes production code without re-interpretation.",
        },
      ],
    },
    proof: {
      eyebrow: "Proof, in production",
      title: "The same discipline, shipped.",
      intro:
        "These are our own live products — designed and engineered in-house with the exact process above. Read how each one works.",
      caseSlugs: ["shamlai", "ainangon", "chattametro"],
    },
    faq: {
      eyebrow: "Questions",
      title: "UI/UX design, asked and answered.",
      intro: "The things clients ask before starting a UI/UX engagement.",
      items: [
        {
          q: "What do I need to bring to start?",
          a: "A product goal and whatever exists today — an idea, a deck, a legacy screen. Discovery turns any of those into a working brief.",
        },
        {
          q: "Do you hand off to our own developers?",
          a: "Yes. The handoff is built for it: tokens, component specs, state rules and behavior notes your team can build against directly.",
        },
        {
          q: "Can you work with our existing design?",
          a: "Yes — audit first. We keep what works, name it as tokens, and rebuild only what hurts the product.",
        },
        {
          q: "Do you design in Figma?",
          a: "Figma is the working tool, and the system is the deliverable — files are organized so components and tokens stay clear long after launch.",
        },
        {
          q: "How long does a UI/UX engagement take?",
          a: "Scoped engagements run in weeks, not months — discovery and flows first, then design sprints you review section by section before approving.",
        },
      ],
    },
    cta: {
      title: "Have an interface to get right?",
      body: "Bring the product — we will bring the system. The conversation starts with a free discovery call, and the first proposal is scope, timeline and budget in plain language.",
    },
  },

  {
    slug: "brand-design",
    category: "design",
    name: "Brand Design",
    metaTitle: "Brand Design Services",
    metaDescription:
      "Strategy-first brand design: positioning, identity systems, tokens and guidelines — a brand built to stay consistent across product, site and campaign.",
    hero: {
      eyebrow: "Brand design services",
      headline: "A brand system built to",
      accent: "hold together.",
      intro:
        "Identity is a system, not a logo file. Intactic builds brands that stay consistent everywhere they live — product, site, social, pitch, print — because every rule is written down and every asset ships from it.",
      chips: [
        "Strategy first",
        "System, not files",
        "Guidelines included",
        "Product-grade assets",
      ],
    },
    problems: {
      eyebrow: "The problem space",
      title: "A brand rarely fails loudly. It fails as drift.",
      intro:
        "Without a system behind the mark, four patterns appear — and each one quietly costs trust.",
      items: [
        {
          title: "One logo, no system",
          body: "Without spacing, color and usage rules, the mark gets re-drawn by every team that touches it — and none of the versions match.",
        },
        {
          title: "Color and type drift",
          body: "Every channel guesses its own palette and type scale, so the brand reads different on the site, the app and the pitch deck.",
        },
        {
          title: "Assets rebuilt from zero",
          body: "Social posts, decks and print pieces start from scratch each time — costing design hours and consistency every single week.",
        },
        {
          title: "Brand and product disconnected",
          body: "The marketing site promises one personality while the product's interface speaks another — and trust leaks at the seam.",
        },
      ],
    },
    scope: {
      eyebrow: "Scope of work",
      title: "Strategic brand design, end to end.",
      intro:
        "From positioning to rollout — the full chain of decisions that makes an identity hold together under real use.",
      items: [
        {
          title: "Brand strategy & positioning",
          body: "Positioning, voice and personality agreed before any visual work, so design decisions have something to answer to.",
        },
        {
          title: "Logo & identity design",
          body: "The mark, wordmark and lockups drawn as vectors — tested small and large, light and dark, before anything is locked.",
        },
        {
          title: "Color, type & token system",
          body: "Palette and type scale defined as tokens that both the product and the website consume — one source of truth.",
        },
        {
          title: "Brand guidelines",
          body: "Usage rules written down: spacing, misuse, imagery and tone — so the system survives teams, agencies and handovers.",
        },
        {
          title: "Collateral & social templates",
          body: "Pitch decks, social frames and print pieces built as reusable templates your team can ship without a designer in the loop.",
        },
        {
          title: "Product-brand alignment",
          body: "The identity carries into the interface — iconography, empty states and UI accents that speak the same language as the brand.",
        },
      ],
    },
    process: {
      eyebrow: "Our approach",
      title: "A brand built from strategy, not guesswork.",
      intro: "Four phases — and you own every decision at the end of each.",
      steps: [
        {
          title: "Strategy & discovery",
          body: "Who the brand serves, what it promises and how it differs — agreed in writing before drawing starts.",
        },
        {
          title: "Creative directions",
          body: "Two to three distinct visual directions, each with rationale — you choose from real options, not surprises.",
        },
        {
          title: "The identity system",
          body: "The chosen direction becomes the working system: marks, color, type, tokens and components.",
        },
        {
          title: "Guidelines & rollout",
          body: "Rules documented, templates built, product UI aligned — the system lands everywhere at once, not piecemeal.",
        },
      ],
    },
    proof: {
      eyebrow: "Proof, in production",
      title: "Brands carried into real products.",
      intro:
        "Our own platforms run on the same identity discipline — brand tokens flowing straight into the interface.",
      caseSlugs: ["chattametro", "shamlai", "ainangon"],
    },
    faq: {
      eyebrow: "Questions",
      title: "Brand design, asked and answered.",
      intro: "What clients usually ask before brand work begins.",
      items: [
        {
          q: "Do you only design logos?",
          a: "No. A logo is one asset inside a system. The engagement covers strategy, identity, tokens, guidelines and the templates your team actually uses.",
        },
        {
          q: "We already have a logo — can you build around it?",
          a: "Yes. We keep the mark if it holds, define the system it was missing, and write the guidelines that protect it from drift.",
        },
        {
          q: "What do we own at the end?",
          a: "Everything — source vectors, tokens, guidelines and templates. Nothing is rented, locked or licensed back to you.",
        },
        {
          q: "Can the brand carry into our product's UI?",
          a: "That is the point of building tokens. Color, type and iconography flow into the interface so the product and the brand read as one voice.",
        },
        {
          q: "How long does brand work take?",
          a: "Phased in weeks: strategy, then directions to choose from, then the system, then rollout. You approve each phase before the next starts.",
        },
      ],
    },
    cta: {
      title: "A brand to build — or rebuild?",
      body: "Start with the strategy session. We will map where the brand drifts today and return a proposal with scope, phases and a fixed direction process.",
    },
  },

  {
    slug: "digital-product-design",
    category: "design",
    name: "Digital Product Design",
    metaTitle: "Digital Product Design Services",
    metaDescription:
      "End-to-end product design: discovery, architecture, interface systems, validation and engineering partnership — from zero-to-one to rescuing live products.",
    hero: {
      eyebrow: "Digital product design services",
      headline: "Products designed end to end,",
      accent: "before a line of code.",
      intro:
        "Intactic designs whole products — not just screens. Discovery, architecture, interface systems and validation, run by the same team that will engineer it, so nothing gets lost between design and production.",
      chips: [
        "Discovery through validation",
        "Zero-to-one and rescue",
        "Design + engineering, one roof",
        "Decisions written down",
      ],
    },
    problems: {
      eyebrow: "The problem space",
      title: "Why product design fails before launch.",
      intro:
        "Product problems compound quietly. The four below decide most launches before a single commit.",
      items: [
        {
          title: "The demo trap",
          body: "The product is designed to present well, not to operate well — and the happy path falls apart the moment real data arrives.",
        },
        {
          title: "Unowned decisions",
          body: "Nobody wrote down why the flow works the way it does, so every new feature re-litigates the product from scratch.",
        },
        {
          title: "Validation theater",
          body: "Screens get approved in reviews, never walked as a first-time user would — and the gaps only show after launch.",
        },
        {
          title: "The design–engineering gap",
          body: "Design finishes in one tool, engineering starts in another, and intent is lost in translation between them.",
        },
      ],
    },
    scope: {
      eyebrow: "Scope of work",
      title: "What product design covers here.",
      intro:
        "One accountable engagement from first question to shipped product — with engineering at the same table from day one.",
      items: [
        {
          title: "Product discovery",
          body: "Users, jobs, constraints and success criteria — mapped and written down before anything is drawn.",
        },
        {
          title: "Journeys & product architecture",
          body: "The flows, states and structure of the whole product — where every feature lives and how they connect.",
        },
        {
          title: "Experience & interface design",
          body: "The working interface: every core journey, every state, on the platforms your users actually carry.",
        },
        {
          title: "Design tokens & library",
          body: "The product's visual language as named tokens and components — so feature twenty looks like it belongs.",
        },
        {
          title: "Prototyping & validation",
          body: "Flows walked end-to-end before build: edge cases, first-use, empty and error paths checked against real tasks.",
        },
        {
          title: "Engineering partnership",
          body: "The same team engineers the product — design intent survives to production because there is no handoff to survive.",
        },
      ],
    },
    process: {
      eyebrow: "Our approach",
      title: "How a product engagement runs.",
      intro: "Five phases — the last two run alongside engineering, not before it.",
      steps: [
        {
          title: "Discovery",
          body: "Goals, users and constraints agreed in writing; the product's definition of done set before design starts.",
        },
        {
          title: "Architecture",
          body: "Journeys, states and structure mapped — the product's skeleton on paper, where changes are still cheap.",
        },
        {
          title: "Design sprints",
          body: "Interface built journey by journey, reviewed with you at the end of every sprint.",
        },
        {
          title: "Validation",
          body: "Each journey walked as a first-timer and as a daily user — accessibility and edge states verified, not assumed.",
        },
        {
          title: "Build partnership",
          body: "Design and engineering run as one team through build, launch and the first rounds of real usage.",
        },
      ],
    },
    proof: {
      eyebrow: "Proof, in production",
      title: "Products that crossed the gap.",
      intro:
        "Two of our own platforms went through this exact process — discovery to production, designed and engineered by one team.",
      caseSlugs: ["ainangon", "shamlai"],
    },
    faq: {
      eyebrow: "Questions",
      title: "Product design, asked and answered.",
      intro: "Before starting a product design engagement.",
      items: [
        {
          q: "Can you take a product from idea only?",
          a: "Yes — zero-to-one is the home ground. Discovery defines what the product must do before the first screen exists.",
        },
        {
          q: "Can you rescue a product already in market?",
          a: "Yes. An audit finds where the experience breaks, then the highest-damage journeys are redesigned first — without pausing the business.",
        },
        {
          q: "Who builds what we design?",
          a: "We can — the same team, under one roof. If your own engineers build, the handoff package is built for them instead.",
        },
        {
          q: "How involved do we need to be?",
          a: "One review per sprint. Decisions get made with you at phase boundaries, not sprung at the end.",
        },
        {
          q: "What happens after launch?",
          a: "The system keeps working: new features extend the tokens instead of starting over, and iteration runs on real usage.",
        },
      ],
    },
    cta: {
      title: "A product to design properly?",
      body: "From napkin sketch to production — start with a discovery call. The first proposal is scope, phases and budget in plain language.",
    },
  },

  {
    slug: "website-design",
    category: "design",
    name: "Website Design",
    metaTitle: "Website Design Services",
      metaDescription:
        "Conversion-focused website design: positioning, mobile-first UX, corporate visual language and SEO-aware foundations — built to sell, not decorate.",
    hero: {
      eyebrow: "Website design services",
      headline: "Websites that say something,",
      accent: "then sell something.",
      intro:
        "A corporate site has one job: move the right visitor to a decision. Intactic designs websites around that job — positioning first, mobile-first always, and a visual language your company can keep using after launch.",
      chips: [
        "Conversion-focused",
        "Mobile-first",
        "SEO-aware",
        "Copy structure included",
      ],
    },
    problems: {
      eyebrow: "The problem space",
      title: "Why most websites earn nothing.",
      intro:
        "Four failures separate a website that works from one that merely exists — and they are all decided at design time.",
      items: [
        {
          title: "Brochure logic",
          body: "Pages describe the company instead of moving the visitor — no argument, no next step, no reason to choose you today.",
        },
        {
          title: "Template sameness",
          body: "The site reads like every other site in the category, so nothing marks it as yours — and price becomes the only comparison left.",
        },
        {
          title: "Mobile as an afterthought",
          body: "The desktop layout shrinks instead of recomposing, and the majority of visitors fight a website that was designed against them.",
        },
        {
          title: "Content nobody owns",
          body: "Copy is filler from a template launch, never revisited — so the site's strongest sales asset stays mute for years.",
        },
      ],
    },
    scope: {
      eyebrow: "Scope of work",
      title: "What a website engagement ships.",
      intro:
        "From the site's argument to its foundations — everything a high-converting corporate site is built on.",
      items: [
        {
          title: "Positioning & copy structure",
          body: "What the site argues, page by page — real copy structure your team can write into, not lorem-shaped placeholders.",
        },
        {
          title: "UX & page architecture",
          body: "The visitor's path from first land to enquiry: navigation, page roles and the one primary action each page owns.",
        },
        {
          title: "Visual design",
          body: "A corporate visual language — type, color, components — designed for your brand, not assembled from a theme.",
        },
        {
          title: "Responsive composition",
          body: "Every page designed on mobile first and recomposed per breakpoint — never a desktop layout squeezed to fit.",
        },
        {
          title: "SEO & performance foundations",
          body: "Semantic structure, heading hierarchy, metadata and Core-Web-Vitals-aware budgets set at design time.",
        },
        {
          title: "Handoff or full build",
          body: "A developer-ready spec for your team — or the same team builds it, as this very site demonstrates.",
        },
      ],
    },
    process: {
      eyebrow: "Our approach",
      title: "How a website engagement runs.",
      intro: "Five steps — each one reviewed with you before moving on.",
      steps: [
        {
          title: "Discovery & positioning",
          body: "Audience, competitors and the site's single job agreed first — design needs something to convert toward.",
        },
        {
          title: "Structure & copy",
          body: "Page architecture and the argument of each page drafted before visuals, so design serves the message.",
        },
        {
          title: "Visual design",
          body: "The corporate language applied page by page — mobile composition first, then up the breakpoints.",
        },
        {
          title: "Review & refinement",
          body: "Every page walked as a visitor would: clarity, next-step, load and accessibility checked before build.",
        },
        {
          title: "Handoff or launch",
          body: "A build-ready spec for your team, or in-house build and launch — with SEO and performance verified live.",
        },
      ],
    },
    proof: {
      eyebrow: "Proof, in production",
      title: "Sites we designed — live.",
      intro:
        "Our own site and product sites run on this process. The case studies below show the systems behind them.",
      caseSlugs: ["chattametro", "shamlai"],
    },
    faq: {
      eyebrow: "Questions",
      title: "Website design, asked and answered.",
      intro: "Before commissioning a website design.",
      items: [
        {
          q: "Do you write the content too?",
          a: "The structure and draft copy are part of the engagement — headlines, page arguments and calls to action your team can edit and own.",
        },
        {
          q: "Can you design in our existing brand?",
          a: "Yes. Your tokens become the site's tokens — the site extends the brand instead of replacing it.",
        },
        {
          q: "Do you build what you design?",
          a: "Yes, on request. This very site is designed and engineered in-house — Next.js on Cloudflare, edited live from an admin panel.",
        },
        {
          q: "Will the site be fast?",
          a: "Performance budgets are set at design time — image sizes, font loading and layout stability are design decisions, not afterthoughts.",
        },
        {
          q: "How long does a website take?",
          a: "Corporate sites ship in weeks — structure and copy first, then design pages reviewed in batches, then build.",
        },
      ],
    },
    cta: {
      title: "A website that should be selling harder?",
      body: "Start with a free discovery call. We will walk your current site, name what it costs you, and return a proposal with scope and phases.",
    },
  },

  {
    slug: "mobile-app-ui-ux-design",
    category: "design",
    name: "Mobile App UI UX Design",
    metaTitle: "Mobile App UI/UX Design Services",
      metaDescription:
        "Mobile app UI/UX designed thumb-first: native patterns, offline-aware states, motion and accessibility built in — a handoff developers can ship.",
    hero: {
      eyebrow: "Mobile app UI/UX design services",
      headline: "Mobile experiences designed for",
      accent: "the thumb, first.",
      intro:
        "A phone is not a small desktop. Intactic designs mobile experiences thumb-first — native patterns on iOS and Android, offline states treated as first-class, and every interaction reachable with one hand on a bus.",
      chips: [
        "Native patterns",
        "Offline-aware",
        "State-complete",
        "One-hand reachability",
      ],
    },
    problems: {
      eyebrow: "The problem space",
      title: "Where mobile design goes wrong.",
      intro:
        "The app store reviews tell four stories — all of them decided at design time, not at build time.",
      items: [
        {
          title: "The desktop shrink",
          body: "A web layout compressed into a phone column — dense tables, tiny targets and a navigation pattern the platform never meant.",
        },
        {
          title: "Hover-only affordances",
          body: "Actions that exist only behind hover or long-press discovery on a device where touch has no hover — features users never find.",
        },
        {
          title: "State blindness",
          body: "Offline, slow network, empty and error states improvised — and the app reads broken exactly when the user needs it most.",
        },
        {
          title: "Platform rudeness",
          body: "Gestures, back behavior and system conventions ignored, so the app fights the OS — and users feel it every single day.",
        },
      ],
    },
    scope: {
      eyebrow: "Scope of work",
      title: "What a mobile design engagement ships.",
      intro:
        "A mobile experience designed the way the platform intends — and the way your users actually hold the device.",
      items: [
        {
          title: "Mobile UX flows",
          body: "Core journeys mapped to one-hand sessions: what happens in 30 seconds on a bus, and what can wait for the desk.",
        },
        {
          title: "Native-pattern UI",
          body: "iOS and Android layouts in each platform's own language — HIG and Material conventions followed, not fought.",
        },
        {
          title: "Offline & edge states",
          body: "Sync, retry, empty, slow and error states designed as real screens — the app stays legible at its worst moments.",
        },
        {
          title: "Motion & feedback",
          body: "Transitions and touch feedback specified in the platform idiom — fast, interruptible and purposeful.",
        },
        {
          title: "Accessibility & reachability",
          body: "Dynamic type, contrast and 44pt targets checked; primary actions placed where the thumb actually lands.",
        },
        {
          title: "Developer handoff",
          body: "Tokens, component specs and platform behavior notes — for native, Flutter or PWA teams alike.",
        },
      ],
    },
    process: {
      eyebrow: "Our approach",
      title: "How a mobile engagement runs.",
      intro: "Four phases — validation walks the app exactly as a rider, clerk or advocate would hold it.",
      steps: [
        {
          title: "Session mapping",
          body: "Where, when and one-handed? Real usage context decides the flows before any screen is drawn.",
        },
        {
          title: "Flows & wireframes",
          body: "Journeys at phone scale — navigation, reachability and the offline plan settled in low fidelity.",
        },
        {
          title: "Platform UI design",
          body: "High-fidelity screens in each platform's language, with every state drawn — not just the happy path.",
        },
        {
          title: "Validation & handoff",
          body: "Walked on real device sizes, then handed off with tokens and platform behavior notes.",
        },
      ],
    },
    proof: {
      eyebrow: "Proof, in production",
      title: "Mobile products, live today.",
      intro:
        "Our own platforms run as installable mobile experiences — offline-first on purpose, reviewed on real devices.",
      caseSlugs: ["chattametro", "shamlai", "ainangon"],
    },
    faq: {
      eyebrow: "Questions",
      title: "Mobile UI/UX, asked and answered.",
      intro: "Before starting a mobile UI/UX engagement.",
      items: [
        {
          q: "Do you design for iOS and Android separately?",
          a: "Yes — same product, each platform's own patterns. One design system underneath, native presentation above it.",
        },
        {
          q: "Can you design for Flutter or a PWA?",
          a: "Both. Flutter gets the shared-system treatment; a PWA gets install-first design with offline states — like our own Shamlai and Ainangon.",
        },
        {
          q: "Do you handle the app store assets?",
          a: "Yes — icon, screenshots and store copy structure can ship from the same system, so the listing matches the product.",
        },
        {
          q: "We only have a web app — is mobile worth it?",
          a: "Check the sessions: if users are already on phones, a designed mobile experience usually pays for itself before the year ends.",
        },
        {
          q: "How long does mobile design take?",
          a: "Scoped apps run in weeks — session mapping and flows first, then platform UI in sprints you review on device sizes.",
        },
      ],
    },
    cta: {
      title: "An app that should feel native to its users?",
      body: "Bring the flows — or just the idea. The first call maps real usage sessions, and the proposal lands with scope and phases you can hold.",
    },
  },

  {
    slug: "saas-ui-ux-design",
    category: "design",
    name: "SaaS UI UX Design",
    metaTitle: "SaaS UI/UX Design Services",
    metaDescription:
      "SaaS UI/UX that survives real usage: workflow-first design, data-dense screens, role-aware states and a token-based system your product team can extend.",
    hero: {
      eyebrow: "SaaS UI/UX design services",
      headline: "SaaS interfaces that scale past",
      accent: "the demo.",
      intro:
        "A SaaS product lives or dies in its daily-use screens — the dashboards, tables and workflows users touch a hundred times a day. Intactic designs those for the hundredth day, not the demo day.",
      chips: [
        "Workflow-first",
        "Data-dense, done right",
        "Role-aware",
        "Token-based system",
      ],
    },
    problems: {
      eyebrow: "The problem space",
      title: "Why SaaS products age badly.",
      intro:
        "SaaS interfaces decay by feature accretion. Four patterns carry almost every aging dashboard.",
      items: [
        {
          title: "Demo-first design",
          body: "Screens arranged to impress a sales call — and to limp through every real working day afterwards.",
        },
        {
          title: "Feature pile-up",
          body: "Every release adds a panel, a tab, a modal — until the product is a museum of past requests nobody can navigate.",
        },
        {
          title: "Table chaos",
          body: "Data screens with no hierarchy: fifty columns, no defaults, and every user building the same spreadsheet workaround.",
        },
        {
          title: "Settings sprawl",
          body: "Permissions and configuration scattered across screens, so admin work needs tribal knowledge instead of a UI.",
        },
      ],
    },
    scope: {
      eyebrow: "Scope of work",
      title: "What a SaaS design engagement ships.",
      intro:
        "The working interface of a SaaS product — designed for daily use, roles and growth, not screenshots.",
      items: [
        {
          title: "Routine job mapping",
          body: "The jobs your users repeat daily — mapped step by step, so the UI serves the routine, not the tour.",
        },
        {
          title: "Information architecture",
          body: "Navigation, object model and screen roles structured so feature fifteen has an obvious home.",
        },
        {
          title: "Dashboards & data UI",
          body: "Tables, filters, forms and reports designed for density with hierarchy — scannable, sortable, forgiving.",
        },
        {
          title: "Role & permission states",
          body: "Owner, admin, member, viewer — what each role sees and cannot, designed as real screens, not assumptions.",
        },
        {
          title: "Design system & tokens",
          body: "The product's components as named tokens — new modules assemble from the library instead of drifting.",
        },
        {
          title: "Onboarding & empty states",
          body: "First-use, no-data and invitation flows designed — because a SaaS trial converts or dies in its first session.",
        },
      ],
    },
    process: {
      eyebrow: "Our approach",
      title: "How a SaaS engagement runs.",
      intro: "Five phases — the design system lands early, so every screen after it is cheaper.",
      steps: [
        {
          title: "Workflow discovery",
          body: "Daily routines of each role mapped — the demo path gets designed, then demoted to second place.",
        },
        {
          title: "Architecture & system",
          body: "Object model, navigation and the token-based component library — the product's foundation set first.",
        },
        {
          title: "Core screens",
          body: "The daily-use surfaces designed: dashboards, records, tables, forms — density and hierarchy decided deliberately.",
        },
        {
          title: "Roles & lifecycle",
          body: "Permissions, onboarding, invitations and billing states drawn as real screens across every role.",
        },
        {
          title: "Handoff & iteration",
          body: "Tokens and specs handed to engineering — then iteration on real usage, extending the system, never bypassing it.",
        },
      ],
    },
    proof: {
      eyebrow: "Proof, in production",
      title: "SaaS systems we run ourselves.",
      intro:
        "These are our own SaaS platforms — data-dense, role-aware and offline-tough, designed on the process above.",
      caseSlugs: ["shamlai", "ainangon"],
    },
    faq: {
      eyebrow: "Questions",
      title: "SaaS UI/UX, asked and answered.",
      intro: "Before starting a SaaS UI/UX engagement.",
      items: [
        {
          q: "Our product is complex — can design keep up?",
          a: "Complexity is the job. The token-based system and object model exist precisely so complexity lands in an orderly place, every release.",
        },
        {
          q: "Can you audit our current product first?",
          a: "Yes — a structured audit of workflows, density, roles and states, returning a prioritized redesign plan instead of a vibe.",
        },
        {
          q: "Do you design admin and billing too?",
          a: "Yes. Admin consoles, settings, invitations and billing screens are designed as first-class citizens, not leftovers.",
        },
        {
          q: "Can our own team extend the system?",
          a: "That is the deliverable — named tokens, component specs and usage rules your team assembles new features from.",
        },
        {
          q: "How do you handle migration for existing users?",
          a: "Incrementally: the new system ships behind the old patterns where needed, and high-damage screens move first.",
        },
      ],
    },
    cta: {
      title: "A dashboard your users deserve better from?",
      body: "Start with the audit call. We will map the daily workflows, name the friction, and return a phased redesign proposal.",
    },
  },

  {
    slug: "creative-graphics-design",
    category: "design",
    name: "Creative Graphics Design",
    metaTitle: "Creative Graphics Design Services",
    metaDescription:
      "Campaign and collateral graphics built from your brand system: social templates, decks, print and iconography — cohesive, reusable and on-brand everywhere.",
    hero: {
      eyebrow: "Creative graphics design services",
      headline: "Graphics that keep campaigns",
      accent: "reading as one voice.",
      intro:
        "Campaigns ship fast and die faster when every asset is a one-off. Intactic builds graphics from your brand system — templates and tokens your team can reuse, so everything from a LinkedIn post to a billboard reads as the same company.",
      chips: [
        "Template-driven",
        "On-brand tokens",
        "Print + digital",
        "Reusable library",
      ],
    },
    problems: {
      eyebrow: "The problem space",
      title: "Where campaign graphics leak brand.",
      intro:
        "Graphics problems are rarely talent problems. They are system problems — four of them, every time.",
      items: [
        {
          title: "One-off everything",
          body: "Each post, banner and slide designed from scratch — slow to ship, inconsistent by nature, and expensive by the month.",
        },
        {
          title: "Silent brand drift",
          body: "Without tokens to pull from, every asset guesses the palette, type and spacing — and the brand blurs with each campaign.",
        },
        {
          title: "Export chaos",
          body: "Missing bleed, wrong ratios, unoptimized weights — files that look fine on the designer's screen and fail everywhere else.",
        },
        {
          title: "Print–digital mismatch",
          body: "Assets that shine on screen and collapse in print — color spaces and scales never designed together.",
        },
      ],
    },
    scope: {
      eyebrow: "Scope of work",
      title: "What a graphics engagement ships.",
      intro:
        "The visual layer of your brand, shipped as a working library — not a folder of loose files.",
      items: [
        {
          title: "Campaign key visuals",
          body: "The hero artwork and composition rules for a campaign — everything else derives from it, on system.",
        },
        {
          title: "Social template sets",
          body: "Announcement, quote, product and story frames in every ratio your channels need — editable by your team.",
        },
        {
          title: "Deck & document systems",
          body: "Pitch decks, proposals and one-pagers as branded templates — consistency without a designer in the loop.",
        },
        {
          title: "Print & large format",
          body: "Banners, standees and collateral prepared production-first — bleed, CMYK and scale handled at design time.",
        },
        {
          title: "Iconography",
          body: "Custom icon sets drawn in the house stroke language — the product, site and decks speaking the same visual dialect.",
        },
        {
          title: "The asset library",
          body: "Named, organized, export-clean files with usage notes — so the next campaign starts from the system, not zero.",
        },
      ],
    },
    process: {
      eyebrow: "Our approach",
      title: "How graphics engagements run.",
      intro: "Three phases — the library is the deliverable, the assets are its proof.",
      steps: [
        {
          title: "System check",
          body: "Your brand tokens audited and topped up where missing — every asset after this pulls from a real system.",
        },
        {
          title: "Key visuals & templates",
          body: "Campaign heroes designed first, then the reusable template sets that carry them across channels.",
        },
        {
          title: "Production & library",
          body: "Assets produced export-clean for every destination, organized into the named library your team uses daily.",
        },
        {
          title: "Handover & adoption",
          body: "The team walked through the library — naming, formats and where each asset lives — so the system survives its first deadline crunch.",
        },
      ],
    },
    proof: {
      eyebrow: "Proof, in production",
      title: "One voice across our own brands.",
      intro:
        "The logos, product identities and case-study systems below all ship from one in-house brand pipeline.",
      caseSlugs: ["chattametro", "ainangon"],
    },
    faq: {
      eyebrow: "Questions",
      title: "Graphics, asked and answered.",
      intro: "Before commissioning graphics work.",
      items: [
        {
          q: "Can you work from our existing brand?",
          a: "Yes — that is the default. Tokens are audited first; anything missing gets defined before assets ship.",
        },
        {
          q: "Do we get editable files?",
          a: "Yes — templates ship editable with usage notes, so your team ships routine assets without a designer in the loop.",
        },
        {
          q: "Print and digital together?",
          a: "Both, designed together — color spaces, bleed and export specs settled at design time, not at the print shop.",
        },
        {
          q: "Can you match our product's UI style?",
          a: "Yes — when the brand tokens are shared, the graphics and the interface read as one language. That is the whole system.",
        },
        {
          q: "How fast can campaigns ship?",
          a: "Once the library exists, routine assets are hours, not weeks — the system is exactly what makes the speed honest.",
        },
      ],
    },
    cta: {
      title: "Campaigns that should look like one company?",
      body: "Start with the system check. One call, an audit of what exists, and a proposal for the library that makes every next asset faster.",
    },
  },

  {
    slug: "website-redesign",
    category: "design",
    name: "Website Redesign",
    metaTitle: "Website Redesign Services",
    metaDescription:
      "Audit-led website redesign: keep what the site earned, rebuild what it costs — UX re-architecture, modernized UI and an SEO-safe migration plan.",
    hero: {
      eyebrow: "Website redesign services",
      headline: "Rebuilt on what your site",
      accent: "already earned.",
      intro:
        "A redesign that throws away rankings, content and user habits is just a new website with amnesia. Intactic redesigns audit-first — keeping the equity your site earned, rebuilding the parts that cost you every day.",
      chips: [
        "Audit-led",
        "SEO-safe migration",
        "Content preserved",
        "Performance-first",
      ],
    },
    problems: {
      eyebrow: "The problem space",
      title: "Why redesigns so often backfire.",
      intro:
        "The failure pattern is well known — and it is never the visuals that cause it.",
      items: [
        {
          title: "The quiet decay",
          body: "Years of patches leave a site that looks tired, loads slow and argues nothing — while the team inside treats it as normal.",
        },
        {
          title: "Amnesia at relaunch",
          body: "URLs discarded without redirects, metadata dropped, content lost — rankings and history erased in one deploy.",
        },
        {
          title: "Redesign theater",
          body: "Only the visuals change: the structure, copy and flows that actually cost conversions survive untouched under new paint.",
        },
        {
          title: "The big-bang risk",
          body: "Everything ships at once with no baseline, so when numbers dip, nobody can say which change caused it.",
        },
      ],
    },
    scope: {
      eyebrow: "Scope of work",
      title: "What a redesign engagement ships.",
      intro:
        "A redesign with a memory — every asset counted, every risk planned, every improvement measurable.",
      items: [
        {
          title: "Audit & baseline",
          body: "Content, rankings, pages, speed and flows inventoried before anything changes — the redesign's ground truth.",
        },
        {
          title: "UX re-architecture",
          body: "Navigation, page roles and journeys rebuilt on what the audit says visitors actually do.",
        },
        {
          title: "UI modernization",
          body: "The visual language brought to today — tokens, type, components — without erasing what visitors recognize.",
        },
        {
          title: "SEO migration plan",
          body: "URL mapping, 301s, metadata and sitemap work planned before build — the rankings move with the site.",
        },
        {
          title: "Performance budget",
          body: "Load, stability and image weights set as budgets the new design must meet — decay does not get a second chance.",
        },
        {
          title: "Relaunch QA",
          body: "Every mapped URL checked, every form verified, analytics confirmed — the relaunch lands measured, not hoped.",
        },
      ],
    },
    process: {
      eyebrow: "Our approach",
      title: "How a redesign runs.",
      intro: "Five phases — the audit and migration plan come before any pixels.",
      steps: [
        {
          title: "Audit",
          body: "Every page, ranking, asset and flow inventoried; the baseline set that all improvements will be measured against.",
        },
        {
          title: "Strategy",
          body: "What to keep, what to rebuild, what to retire — decided with you on evidence, not taste.",
        },
        {
          title: "Re-architecture & design",
          body: "Structure first, then the modernized visual system — reviewed page by page against the baseline.",
        },
        {
          title: "Migration plan",
          body: "URL map, redirects, metadata and content moves prepared so the relaunch keeps the site's earned equity.",
        },
        {
          title: "Relaunch & QA",
          body: "Staged rollout, full link and form QA, analytics verified — then measured against the baseline, week by week.",
        },
      ],
    },
    proof: {
      eyebrow: "Proof, in production",
      title: "Rebuilt systems, running live.",
      intro:
        "Our own platforms carry redesign lessons at product scale — structure, performance and migration discipline in production.",
      caseSlugs: ["chattametro", "shamlai"],
    },
    faq: {
      eyebrow: "Questions",
      title: "Redesign, asked and answered.",
      intro: "Before starting a redesign.",
      items: [
        {
          q: "Will we lose our Google rankings?",
          a: "The migration plan exists to prevent exactly that — URL mapping, 301s and metadata moves are designed in before build, not patched after.",
        },
        {
          q: "Can you keep our current content?",
          a: "Yes — content is inventoried in the audit and carried over deliberately. You decide what survives, with evidence.",
        },
        {
          q: "Do we need a full rebuild?",
          a: "Not always. The audit decides: some sites need a structural redesign, others a focused modernization of the highest-cost pages.",
        },
        {
          q: "Can you work on our CMS?",
          a: "Yes — the design targets your stack. Or the same team rebuilds on a modern stack, as this site does on Cloudflare.",
        },
        {
          q: "How do we know the redesign worked?",
          a: "The baseline from the audit makes it measurable — speed, rankings and conversions compared against before, week by week.",
        },
      ],
    },
    cta: {
      title: "A site that has outlived its design?",
      body: "Start with the audit. One call to walk the site, then a proposal that names what it keeps, what it rebuilds and what it will no longer cost you.",
    },
  },
];

/* ════════════════════════════════════════════════════════════════
   DEVELOPMENT category (work log 96) — same spine, same voice, the
   engineering half of the "From strategy to scale" section. Slugs
   mirror musemind's URL convention for the shared services.
   ════════════════════════════════════════════════════════════════ */

export const DEVELOPMENT_SERVICE_DETAILS: ServiceDetail[] = [
  {
    slug: "mobile-app-development",
    category: "development",
    name: "Mobile App Development",
    metaTitle: "Mobile App Development Services",
      metaDescription:
        "Mobile apps engineered for the field: offline-first data, tuned APIs, performance budgets and release pipelines — run by us in production.",
    hero: {
      eyebrow: "Mobile app development services",
      headline: "Apps engineered for",
      accent: "the field, not the demo.",
      intro:
        "An app has to survive real networks, real interruptions and real users — not just a staged walkthrough. Intactic engineers mobile products offline-first, with the backend, release pipeline and monitoring designed as part of the app, not after it.",
      chips: [
        "Offline-first",
        "Native or PWA — decided honestly",
        "Performance budgets",
        "Ship + operate",
      ],
    },
    problems: {
      eyebrow: "The problem space",
      title: "Where mobile builds go wrong.",
      intro:
        "Most mobile projects fail the week after launch — for four engineering reasons, none of them mysterious.",
      items: [
        {
          title: "The demo build",
          body: "The app works on office Wi-Fi and dies on a mobile network — because connectivity was assumed, never engineered for.",
        },
        {
          title: "Offline fragility",
          body: "No local persistence, no retry, no sync strategy — one dropped signal and the user's work is gone.",
        },
        {
          title: "Backend coupling",
          body: "Every screen change needs a backend change, because the API was never designed as a product of its own.",
        },
        {
          title: "Release rot",
          body: "No pipeline, no staged rollout, no crash monitoring — updates ship by hand and regressions reach every user at once.",
        },
      ],
    },
    scope: {
      eyebrow: "Scope of work",
      title: "What a mobile build ships.",
      intro:
        "The full engineering of a mobile product — from the data layer to the store listing, with the operations that keep it alive.",
      items: [
        {
          title: "Platform decision, made honestly",
          body: "Native iOS/Android, Flutter or an installable PWA — chosen against your users and budget, not against our preferences.",
        },
        {
          title: "Offline-first data layer",
          body: "Local persistence, queued writes and conflict-safe sync — the app stays useful when the network does not.",
        },
        {
          title: "API design & backend",
          body: "Typed, versioned endpoints sized for mobile traffic — the same team designs and runs the backend.",
        },
        {
          title: "Performance engineering",
          body: "Startup time, render cost and payload budgets set as numbers the build must meet — measured, not hoped.",
        },
        {
          title: "Release pipeline",
          body: "Build automation, staged rollout and over-the-air content updates where the platform allows them.",
        },
        {
          title: "Monitoring & operations",
          body: "Crash reporting, uptime and usage monitoring from day one — because our own products run 24/7 under the same rules.",
        },
      ],
    },
    process: {
      eyebrow: "Our approach",
      title: "How a mobile build runs.",
      intro: "Five phases — engineering and design run together from the start.",
      steps: [
        {
          title: "Technical discovery",
          body: "Users, devices, networks and the real usage environment mapped; the platform decision made on evidence.",
        },
        {
          title: "Architecture & data layer",
          body: "The sync model, API surface and offline strategy settled before features — the parts that are expensive to change later.",
        },
        {
          title: "Build sprints",
          body: "Feature by feature, each sprint ending on a real device — not in a simulator.",
        },
        {
          title: "Hardening",
          body: "Edge states, poor networks, interruptions and battery cost tested deliberately before release.",
        },
        {
          title: "Launch & operate",
          body: "Staged rollout, monitoring and the first real weeks of usage — we stay on after the release, as we do for our own.",
        },
      ],
    },
    proof: {
      eyebrow: "Proof, in production",
      title: "Mobile products we run ourselves.",
      intro:
        "All three are installable, field-tested mobile platforms — offline-first where it matters, operated by us 24/7.",
      caseSlugs: ["chattametro", "shamlai", "ainangon"],
    },
    faq: {
      eyebrow: "Questions",
      title: "Mobile builds, asked and answered.",
      intro: "Before starting a mobile build.",
      items: [
        {
          q: "Native or PWA — which do you recommend?",
          a: "Whichever the usage actually demands. We run both in production: PWAs where reach and instant updates win, native or Flutter where deep platform APIs do.",
        },
        {
          q: "Can you take over an existing app?",
          a: "Yes — an audit first: codebase, pipeline, crash data and backend, then a phased stabilization plan instead of a rewrite reflex.",
        },
        {
          q: "Do you build the backend too?",
          a: "Yes — the same team designs, deploys and operates it. Our own products run serverless infrastructure with automated backups.",
        },
        {
          q: "What about app store publishing?",
          a: "We prepare the builds, listings and release pipeline. For PWA products, distribution is direct — no store review in the loop.",
        },
        {
          q: "How long does a mobile app take?",
          a: "Scoped products ship in weeks to a few months — architecture and the offline layer first, then feature sprints you review on real devices.",
        },
      ],
    },
    cta: {
      title: "An app that has to work in the real world?",
      body: "Bring the usage story — where and when it runs. The first call maps the technical reality; the proposal names the platform decision honestly.",
    },
  },

  {
    slug: "web-development",
    category: "development",
    name: "Web Development",
    metaTitle: "Web Development Services",
    metaDescription:
      "Fast, scalable web engineering: modern frameworks, edge delivery, real admin tooling, performance budgets and 24/7 operations — built and run by one team.",
    hero: {
      eyebrow: "Web development services",
      headline: "Websites engineered to",
      accent: "stay fast at scale.",
      intro:
        "Intactic builds the web the way it runs it: modern frameworks on edge infrastructure, a real admin behind every page, and performance budgets the build must actually meet. This very site is the demonstration.",
      chips: [
        "Edge-first delivery",
        "Real admin tooling",
        "Performance budgets",
        "We run what we build",
      ],
    },
    problems: {
      eyebrow: "The problem space",
      title: "Why web builds decay.",
      intro:
        "Four engineering failures turn this year's modern website into next year's legacy.",
      items: [
        {
          title: "Plugin pile-ups",
          body: "Every feature lands as another plugin or script — until the page ships megabytes of code nobody can remove safely.",
        },
        {
          title: "Slow under real traffic",
          body: "Fast on the developer's machine, slow on launch day — because load, caching and payload budgets were never engineered.",
        },
        {
          title: "Unmaintained dependencies",
          body: "No update discipline, no audit trail — until one vulnerable package or breaking upgrade holds the site hostage.",
        },
        {
          title: "No real admin",
          body: "Content changes need a developer or a fragile database dash — the site's owner never actually controls it.",
        },
      ],
    },
    scope: {
      eyebrow: "Scope of work",
      title: "What a web build ships.",
      intro:
        "Complete web engineering — architecture to operations, with the tooling that keeps the site yours.",
      items: [
        {
          title: "Architecture & stack",
          body: "Framework, rendering model and hosting chosen against your traffic and team — Next.js on the edge is our production default.",
        },
        {
          title: "Frontend engineering",
          body: "Typed components, a token-based system and motion that respects the GPU — the design system becomes real code.",
        },
        {
          title: "Backend & database",
          body: "Serverless APIs, typed data models and migrations that survive change — the same stack runs our own platforms.",
        },
        {
          title: "Admin & CMS tooling",
          body: "A real panel for content, leads and settings — live edits, not redeploy rituals. You own the controls.",
        },
        {
          title: "Performance & SEO foundations",
          body: "Image, font and script budgets, caching strategy, semantic markup and metadata — set as build gates, not wishes.",
        },
        {
          title: "Operations & backups",
          body: "Monitoring, scheduled backups and dependency discipline — the parts that keep a site healthy after launch day.",
        },
      ],
    },
    process: {
      eyebrow: "Our approach",
      title: "How a web build runs.",
      intro: "Five phases — the site is runnable before it is beautiful.",
      steps: [
        {
          title: "Technical discovery",
          body: "Traffic, content model, integrations and team skills mapped; the stack decision made with you.",
        },
        {
          title: "Architecture",
          body: "Data model, rendering strategy and infrastructure designed before components — the expensive-to-change parts first.",
        },
        {
          title: "Build sprints",
          body: "Pages and systems land sprint by sprint, each reviewed live on the staging deploy.",
        },
        {
          title: "Hardening",
          body: "Performance budgets measured, accessibility checked, every form and flow verified against failure.",
        },
        {
          title: "Launch & operate",
          body: "Domain cutover, monitoring and backups on — then we stay on, because we operate what we ship.",
        },
      ],
    },
    proof: {
      eyebrow: "Proof, in production",
      title: "Web platforms that carry real traffic.",
      intro:
        "Our own platforms run this exact stack — edge delivery, typed data layers and admin tooling in production, not slideware.",
      caseSlugs: ["chattametro", "shamlai"],
    },
    faq: {
      eyebrow: "Questions",
      title: "Web builds, asked and answered.",
      intro: "Before commissioning a web build.",
      items: [
        {
          q: "Which stack do you build on?",
          a: "Next.js with TypeScript on Cloudflare's edge is our production default — the stack this site and our own platforms run. We choose per project, not per fashion.",
        },
        {
          q: "Can you work with our existing site?",
          a: "Yes — audit first, then a phased rebuild that keeps URLs, content and rankings alive. See the redesign service for the migration discipline.",
        },
        {
          q: "Do we get an admin panel?",
          a: "Yes — a real one. This site's content, leads and settings are edited live from its own admin; the same tooling ships with client builds.",
        },
        {
          q: "Who hosts and maintains it?",
          a: "We can run it fully — monitoring, backups and updates included — or hand a documented system to your team. You choose the arrangement.",
        },
        {
          q: "How fast will the site be?",
          a: "Fast as a measured budget: payloads, image and font strategy and caching are build gates, and the result is verified on production before handover.",
        },
      ],
    },
    cta: {
      title: "A website that should be engineered better?",
      body: "Start with a technical call. We will walk your current stack, name what it costs, and propose the build — architecture, phases and budget in plain language.",
    },
  },

  {
    slug: "ios-app-development",
    category: "development",
    name: "iOS App Development",
    metaTitle: "iOS App Development Services",
      metaDescription:
        "iOS engineering to Apple's standard: HIG-aligned Swift builds, performance and battery discipline — with an honest native-vs-PWA call.",
    hero: {
      eyebrow: "iOS app development services",
      headline: "iOS apps built to",
      accent: "Apple's own standard.",
      intro:
        "iPhone users notice the seams — the wrong back gesture, the fighting scroll, the battery cost. Intactic engineers iOS products in the platform's own language, and we will tell you honestly when a PWA is the better instrument for your product.",
      chips: [
        "HIG-aligned",
        "Swift-first decisions",
        "Battery & performance discipline",
        "Honest native-vs-PWA call",
      ],
    },
    problems: {
      eyebrow: "The problem space",
      title: "Where iOS builds betray the platform.",
      intro:
        "iOS users are the least tolerant of seams on any platform — and four familiar ones betray them.",
      items: [
        {
          title: "The web-view shell",
          body: "A wrapped website posing as an app — wrong gestures, wrong keyboards, none of the platform's muscle.",
        },
        {
          title: "HIG violations",
          body: "Android patterns transplanted onto iOS — navigation, back behavior and controls that feel foreign on day one.",
        },
        {
          title: "Performance neglect",
          body: "Bloated startups, janky lists and silent battery drain — measured by nobody until the reviews say it aloud.",
        },
        {
          title: "Review roulette",
          body: "Submissions without rehearsal — privacy, payments and metadata surprises turning launch into a rejection loop.",
        },
      ],
    },
    scope: {
      eyebrow: "Scope of work",
      title: "What an iOS build ships.",
      intro:
        "iOS engineering done in the platform's idiom — from the first architecture decision to a rehearsed release.",
      items: [
        {
          title: "Platform architecture",
          body: "Native Swift, Flutter or an installable PWA — chosen against your users, timeline and budget, stated honestly.",
        },
        {
          title: "HIG-aligned implementation",
          body: "Navigation, gestures, forms and system controls in the platform's own language — seams the users never feel.",
        },
        {
          title: "Data & sync layer",
          body: "Local persistence, background-safe sync and conflict handling — the app behaves on a train tunnel's other side.",
        },
        {
          title: "Performance & battery discipline",
          body: "Startup, memory and energy budgets measured on real devices throughout the build — not at the end.",
        },
        {
          title: "Release rehearsal",
          body: "Privacy declarations, screenshots, metadata and review guidelines walked before submission — no surprises at the door.",
        },
        {
          title: "Post-launch operations",
          body: "Crash monitoring, staged updates and the OS-release rhythm — the maintenance discipline an Apple platform demands.",
        },
      ],
    },
    process: {
      eyebrow: "Our approach",
      title: "How an iOS build runs.",
      intro: "Five phases — rehearsed for the store before the store sees it.",
      steps: [
        {
          title: "Platform discovery",
          body: "Usage context, device fleet and feature demands mapped; the native-versus-PWA call made on evidence.",
        },
        {
          title: "Architecture",
          body: "Data, sync and navigation foundations set — the decisions review guidelines and performance both depend on.",
        },
        {
          title: "Build sprints",
          body: "Feature by feature on real iPhones — the oldest and newest devices in your fleet both stay in the loop.",
        },
        {
          title: "Hardening",
          body: "Interruptions, poor networks, accessibility and battery cost verified — then a full rehearsal of the store review path.",
        },
        {
          title: "Release & operate",
          body: "Staged rollout with monitoring on, and the OS-release cadence planned — an iOS product is a commitment, not a launch.",
        },
      ],
    },
    proof: {
      eyebrow: "Proof, in production",
      title: "Mobile platforms, built to platform standards.",
      intro:
        "Our own products are mobile-first and installable on iOS devices — engineered with the same state, sync and performance discipline this engagement carries.",
      caseSlugs: ["chattametro", "shamlai"],
    },
    faq: {
      eyebrow: "Questions",
      title: "iOS builds, asked and answered.",
      intro: "Before starting an iOS build.",
      items: [
        {
          q: "Do you always recommend native for iOS?",
          a: "No — we recommend what the product needs. Where deep platform APIs or App Store distribution matter, Swift; where reach and instant updates win, an installable PWA like our own products.",
        },
        {
          q: "Can you continue an existing Swift codebase?",
          a: "Yes — audit first, then stabilization and feature work inside your conventions, with the pipeline brought up to standard.",
        },
        {
          q: "Will the app pass review?",
          a: "That is what the rehearsal phase is for — privacy, payments and guideline walks happen before submission, not through rejection emails.",
        },
        {
          q: "Do you handle the App Store listing?",
          a: "Yes — builds, screenshots, metadata and the release cadence are part of the engagement.",
        },
        {
          q: "What does an iOS build cost in time?",
          a: "Scoped products run weeks to a few months — architecture first, then device-tested sprints, then the rehearsed release.",
        },
      ],
    },
    cta: {
      title: "An iOS product to build — properly?",
      body: "Bring the product story and your users' devices. The first call settles the honest platform question; the proposal carries it through.",
    },
  },

  {
    slug: "flutter-app-development",
    category: "development",
    name: "Flutter App Development",
    metaTitle: "Flutter App Development Services",
      metaDescription:
        "Flutter apps with native feel on both platforms: one design system, disciplined state architecture, offline sync and profiling on real devices.",
    hero: {
      eyebrow: "Flutter app development services",
      headline: "One codebase,",
      accent: "every phone.",
      intro:
        "Flutter's promise is one product on every screen — and its trap is a codebase that quietly grows two of everything. Intactic engineers Flutter apps on a shared design system and disciplined state architecture, so both platforms stay one product.",
      chips: [
        "Shared design system",
        "Disciplined state",
        "Offline sync",
        "Profiled on real devices",
      ],
    },
    problems: {
      eyebrow: "The problem space",
      title: "Where Flutter projects drift.",
      intro:
        "Cross-platform only pays when the discipline holds — otherwise four familiar drifts eat the savings.",
      items: [
        {
          title: "Two codebases in one",
          body: "Platform if-statements multiply until nothing is shared but the name — every feature costs double again.",
        },
        {
          title: "State spaghetti",
          body: "No architecture, just screens — until a simple change ripples through widgets nobody can trace.",
        },
        {
          title: "The uncanny valley",
          body: "Cupertino widgets dropped on Android and Material on iOS — a build that feels foreign on both platforms at once.",
        },
        {
          title: "Profiled never",
          body: "Performance measured by the eye on one flagship phone — while older devices silently struggle.",
        },
      ],
    },
    scope: {
      eyebrow: "Scope of work",
      title: "What a Flutter build ships.",
      intro:
        "Flutter engineering that stays one product on two platforms — architecture, theming, sync and release.",
      items: [
        {
          title: "Architecture & state discipline",
          body: "One state pattern, one routing spine, one dependency rule — chosen for the product's lifetime, not the tutorial.",
        },
        {
          title: "Shared design system",
          body: "The tokens and components built once in Flutter, with adaptive presentation per platform — one brand, native manners.",
        },
        {
          title: "Offline & sync layer",
          body: "Local persistence and conflict-safe sync built in from the start — the app stays useful beyond signal range.",
        },
        {
          title: "Native integrations",
          body: "Camera, storage, payments and push via clean platform channels — capability without spaghetti.",
        },
        {
          title: "Performance profiling",
          body: "Jank, memory and startup measured on real devices across the fleet — older phones stay first-class users.",
        },
        {
          title: "Dual-store release",
          body: "One pipeline shipping rehearsed builds to both stores — versions, metadata and rollout kept in step.",
        },
      ],
    },
    process: {
      eyebrow: "Our approach",
      title: "How a Flutter build runs.",
      intro: "Five phases — both platforms verified in every sprint.",
      steps: [
        {
          title: "Discovery & decision",
          body: "Users, devices and platform needs mapped; Flutter confirmed as the right instrument — honestly.",
        },
        {
          title: "Architecture & system",
          body: "State pattern, routing and the shared design system built first — the skeleton both platforms inherit.",
        },
        {
          title: "Build sprints",
          body: "Features land once and are verified on iOS and Android in the same sprint — drift caught while it is cheap.",
        },
        {
          title: "Hardening",
          body: "Offline paths, interruptions, permissions and performance profiled across the device fleet.",
        },
        {
          title: "Release & operate",
          body: "Dual-store rollout with monitoring — then the maintenance rhythm that keeps one codebase truly one.",
        },
      ],
    },
    proof: {
      eyebrow: "Proof, in production",
      title: "Cross-platform discipline, running live.",
      intro:
        "Our own platforms serve iOS and Android users daily from shared codebases — the state, sync and performance discipline this engagement carries.",
      caseSlugs: ["chattametro", "ainangon"],
    },
    faq: {
      eyebrow: "Questions",
      title: "Flutter builds, asked and answered.",
      intro: "Before starting a Flutter build.",
      items: [
        {
          q: "Is Flutter right for our product?",
          a: "Often — and honestly not always. The discovery phase makes the call on your users and platform needs; we run native and PWA too, so the recommendation has no bias to protect.",
        },
        {
          q: "Will it feel native on both platforms?",
          a: "That is the design system's job — shared tokens underneath, adaptive presentation above, verified on both devices every sprint.",
        },
        {
          q: "Can you take over an existing Flutter app?",
          a: "Yes — audit first, then the state and theming discipline restored in phases while the product keeps shipping.",
        },
        {
          q: "How do you handle platform-specific features?",
          a: "Through clean platform channels behind a shared interface — capability isolated where it belongs, never sprayed through the UI code.",
        },
        {
          q: "What does a Flutter build take?",
          a: "Scoped apps run weeks to a few months — architecture and the design system first, then sprints verified on both platforms.",
        },
      ],
    },
    cta: {
      title: "One product for every phone?",
      body: "Bring the platform shortlist — we will stress-test it on the first call, then architect the build so the savings actually materialize.",
    },
  },

  {
    slug: "software-development",
    category: "development",
    name: "Software Development",
    metaTitle: "Custom Software Development Services",
      metaDescription:
        "Custom software engineered around your workflow: typed data models, role-based systems, integrations and 24/7 operations — the discipline our own SaaS runs on.",
    hero: {
      eyebrow: "Software development services",
      headline: "Custom software built around",
      accent: "your actual workflow.",
      intro:
        "Off-the-shelf tools make the team work the way the tool thinks. Intactic engineers software around the way your operation actually runs — the same typed, tested and monitored discipline our own SaaS products live by every day.",
      chips: [
        "Workflow-first",
        "Typed, tested, monitored",
        "Integrations included",
        "We run SaaS ourselves",
      ],
    },
    problems: {
      eyebrow: "The problem space",
      title: "Why custom software fails its purpose.",
      intro:
        "Custom builds fail by drifting from the work they were meant to serve — in four familiar ways.",
      items: [
        {
          title: "The generic rebuild",
          body: "A million dollars of custom code that re-implements a template — the workflow never got analyzed, only assumed.",
        },
        {
          title: "Untyped foundations",
          body: "No data discipline — every feature guesses at the schema, and the system's truth decays one exception at a time.",
        },
        {
          title: "Integration islands",
          body: "The tool talks to nothing — accounts, inventory and staff keep working in spreadsheets around the 'system'.",
        },
        {
          title: "Owner-less operations",
          body: "Shipped without monitoring, backups or a runbook — the first real incident becomes an archaeology project.",
        },
      ],
    },
    scope: {
      eyebrow: "Scope of work",
      title: "What a software build ships.",
      intro:
        "Engineering the system as a product — from workflow truth to the operations that keep it standing.",
      items: [
        {
          title: "Workflow analysis",
          body: "How the operation actually runs — mapped on paper, edge cases and exceptions included, before any code.",
        },
        {
          title: "Architecture & data model",
          body: "Typed schemas, migrations and access rules — the system's truth made explicit and enforceable.",
        },
        {
          title: "Role-based systems",
          body: "Owner, admin, staff and auditor — what each sees and does, designed and tested as real screens.",
        },
        {
          title: "Systems & integrations",
          body: "Payments, inventory, communications and the tools you already run — connected, not appended.",
        },
        {
          title: "Testing & hardening",
          body: "The failure paths tested before users find them — bad data, concurrency, downtime and mistakes.",
        },
        {
          title: "Deployment & operations",
          body: "Monitoring, backups and a runbook — the same 24/7 discipline our own products operate under.",
        },
      ],
    },
    process: {
      eyebrow: "Our approach",
      title: "How a custom build runs.",
      intro: "Five phases — the workflow stays the source of truth throughout.",
      steps: [
        {
          title: "Workflow discovery",
          body: "The operation documented as it truly runs — including the spreadsheet workarounds, which are requirements in disguise.",
        },
        {
          title: "Architecture",
          body: "Data model and system boundaries designed against the workflow — reviewed with you before build.",
        },
        {
          title: "Build sprints",
          body: "Working software every sprint, tried by the people whose job it will automate.",
        },
        {
          title: "Hardening",
          body: "Failure paths, load and permissions verified deliberately — the incident list handled before production.",
        },
        {
          title: "Rollout & operate",
          body: "Migration, training, monitoring and backups — then we stay on, because we operate what we build.",
        },
      ],
    },
    proof: {
      eyebrow: "Proof, in production",
      title: "Software we run ourselves.",
      intro:
        "A POS SaaS operating real shops and a Legal AI platform serving chambers — both built on this discipline, both running today.",
      caseSlugs: ["shamlai", "ainangon"],
    },
    faq: {
      eyebrow: "Questions",
      title: "Software builds, asked and answered.",
      intro: "Before commissioning custom software.",
      items: [
        {
          q: "Build custom or buy off-the-shelf?",
          a: "We answer that honestly on the first call — sometimes the shelf wins. Custom pays when the workflow is the business advantage, as it was for our own POS and Legal AI platforms.",
        },
        {
          q: "Can you extend a system we already have?",
          a: "Yes — audit first, then typed boundaries around what works while the painful parts are rebuilt in phases.",
        },
        {
          q: "Who runs it after launch?",
          a: "We can, under the same 24/7 arrangement as our own products — or hand over a documented system and runbook your team owns.",
        },
        {
          q: "How do you keep the workflow accurate?",
          a: "The people doing the work review every sprint — the workflow doc stays the source of truth, and changes to it are deliberate.",
        },
        {
          q: "What does custom software take?",
          a: "Scoped systems run weeks to months — workflow and architecture first, then sprints of working software, then hardening and rollout.",
        },
      ],
    },
    cta: {
      title: "A workflow the software market never fit?",
      body: "Walk us through the work as it really happens — the first call is the workflow analysis, and the proposal is built on it.",
    },
  },

  {
    slug: "webflow-development",
    category: "development",
    name: "Webflow Development",
    metaTitle: "Webflow Development Services",
    metaDescription:
      "Webflow builds that stay easy to run: clean CMS architecture, component-built pages, interactions done right and a handover your team can actually edit.",
    hero: {
      eyebrow: "Webflow development services",
      headline: "Webflow builds that",
      accent: "stay easy to run.",
      intro:
        "Webflow wins when the build is disciplined — a clean CMS, component-built pages and a structure your team can edit without fear. Intactic builds Webflow sites that keep that promise, and hands over the keys honestly.",
      chips: [
        "Clean CMS architecture",
        "Component-built pages",
        "Editor-friendly handover",
        "Migration discipline",
      ],
    },
    problems: {
      eyebrow: "The problem space",
      title: "Why Webflow sites become unmanageable.",
      intro:
        "The tool is capable — undisciplined builds are what turn it into a trap.",
      items: [
        {
          title: "CMS chaos",
          body: "Every page a one-off collection — content updates become archaeology instead of editing.",
        },
        {
          title: "Div-soup pages",
          body: "No components, no classes discipline — one style change means rediscovering every page from scratch.",
        },
        {
          title: "Interaction bloat",
          body: "Motion stacked on motion — the site turns heavy, slow and impossible to modify safely.",
        },
        {
          title: "Locked-out owners",
          body: "Built fast, handed over never — the team needs the original freelancer for every small edit.",
        },
      ],
    },
    scope: {
      eyebrow: "Scope of work",
      title: "What a Webflow build ships.",
      intro:
        "A Webflow build organized like a real product — and a handover that genuinely hands over.",
      items: [
        {
          title: "CMS architecture",
          body: "Collections, references and localization planned before pages — content that edits cleanly forever.",
        },
        {
          title: "Component-built pages",
          body: "Symbols and class systems built like a design system — consistency without copy-paste drift.",
        },
        {
          title: "Interactions & motion",
          body: "Purposeful animation on the house butter curve — light, fast and documented so it stays editable.",
        },
        {
          title: "Migration & redirects",
          body: "URL mapping, 301s and metadata carried over — an existing site's equity moves with it.",
        },
        {
          title: "SEO foundations",
          body: "Semantic structure, metadata, sitemap and indexing verified inside Webflow — findability built in.",
        },
        {
          title: "Editor handover",
          body: "A recorded walkthrough and written conventions — your team runs the site, not the agency.",
        },
      ],
    },
    process: {
      eyebrow: "Our approach",
      title: "How a Webflow build runs.",
      intro: "Four phases — the structure is the deliverable, pages are its proof.",
      steps: [
        {
          title: "Structure first",
          body: "Content model, page roles and the class system planned — the architecture editing lives inside.",
        },
        {
          title: "Build",
          body: "Components and pages assembled on the system, reviewed live in the Designer as they land.",
        },
        {
          title: "Migration & SEO",
          body: "Redirects, metadata and indexing verified — then performance and forms checked before cutover.",
        },
        {
          title: "Handover",
          body: "Your team trained with written conventions — the site becomes theirs on day one.",
        },
      ],
    },
    proof: {
      eyebrow: "Proof, in production",
      title: "Web platforms built and run by us.",
      intro:
        "These are our own web platforms — different stacks, the same discipline: structure first, clean handover, operations that keep the site healthy.",
      caseSlugs: ["chattametro", "shamlai"],
    },
    faq: {
      eyebrow: "Questions",
      title: "Webflow builds, asked and answered.",
      intro: "Before commissioning a Webflow build.",
      items: [
        {
          q: "Is Webflow right for our site?",
          a: "For marketing sites and content-driven pages, usually yes. For products with data and user accounts, we will say so — and build on our own stack instead.",
        },
        {
          q: "Can you rebuild our existing site in Webflow?",
          a: "Yes — with the migration discipline: URL mapping, redirects and metadata carried over so rankings survive the move.",
        },
        {
          q: "Will our team be able to edit it?",
          a: "That is the design of the build — clean collections and documented conventions, plus a recorded handover session.",
        },
        {
          q: "Can you work from our design?",
          a: "Yes — or design it here first. The build follows the system either way.",
        },
        {
          q: "How long does a Webflow build take?",
          a: "Marketing sites run in weeks — structure and components first, then pages, migration checks and the handover.",
        },
      ],
    },
    cta: {
      title: "A Webflow site that should stay yours?",
      body: "Bring the content — or the site it replaces. The first call settles structure and scope; the build hands your team the keys.",
    },
  },

  {
    slug: "shopify-development",
    category: "development",
    name: "Shopify Development",
    metaTitle: "Shopify Development Services",
    metaDescription:
      "Shopify stores engineered for conversion: clean theme architecture, friction-free checkout, custom integrations and honest, measurable performance work.",
    hero: {
      eyebrow: "Shopify development services",
      headline: "Stores built to",
      accent: "sell without friction.",
      intro:
        "A Shopify store's job is arithmetic: fewer steps, faster pages, clearer choices — more sales from the traffic you already have. Intactic engineers stores for that arithmetic, with custom work kept exactly where it earns its keep.",
      chips: [
        "Conversion-first UX",
        "Clean theme architecture",
        "Custom where it earns",
        "Measured performance",
      ],
    },
    problems: {
      eyebrow: "The problem space",
      title: "Why Shopify stores underperform.",
      intro:
        "The platform is capable — four build mistakes leave its money on the table.",
      items: [
        {
          title: "Theme soup",
          body: "Sections stacked on apps stacked on hacks — slow pages nobody dares to change.",
        },
        {
          title: "Checkout friction",
          body: "Forced account walls, surprise costs and dead ends — each one a cart abandoned on principle.",
        },
        {
          title: "App dependence",
          body: "Every feature bought as a subscription — monthly fees compounding and page weight growing.",
        },
        {
          title: "Unmeasured everything",
          body: "Speed scores, conversion paths and inventory sync checked by nobody — problems discovered in the sales report.",
        },
      ],
    },
    scope: {
      eyebrow: "Scope of work",
      title: "What a Shopify build ships.",
      intro:
        "Store engineering from theme to checkout — custom only where it earns its keep.",
      items: [
        {
          title: "Theme architecture",
          body: "A clean, component-built theme — sections and blocks your team can rearrange without breaking the store.",
        },
        {
          title: "Conversion UX",
          body: "Product pages, cart and journey engineered around the decision to buy — clarity doing the selling.",
        },
        {
          title: "Custom features, sparingly",
          body: "Built only where an app cannot do it well — kept typed, tested and upgrade-safe.",
        },
        {
          title: "Commerce integrations",
          body: "Payments, logistics, accounting and inventory — connected so operations stop re-typing orders.",
        },
        {
          title: "Performance work",
          body: "Payload budgets, image strategy and app-audit — speed measured against revenue, not vanity scores.",
        },
        {
          title: "Analytics & handover",
          body: "Events, funnels and dashboards verified — then documentation your team operates from.",
        },
      ],
    },
    process: {
      eyebrow: "Our approach",
      title: "How a Shopify build runs.",
      intro: "Five phases — the funnel is measured before it is decorated.",
      steps: [
        {
          title: "Store audit & discovery",
          body: "Catalog, traffic and funnel mapped; what to keep, fix or retire decided on evidence.",
        },
        {
          title: "Theme architecture",
          body: "Sections, blocks and the design system built — the structure merchandising can grow inside.",
        },
        {
          title: "Build & integrations",
          body: "Pages, features and connections delivered sprint by sprint, verified against real orders.",
        },
        {
          title: "Hardening",
          body: "Performance budgets measured, checkout walked end-to-end, analytics verified on real purchases.",
        },
        {
          title: "Launch & support",
          body: "Cutover with redirects intact — then the measured rhythm of a store that keeps improving.",
        },
      ],
    },
    proof: {
      eyebrow: "Proof, in production",
      title: "Commerce engineering, running live.",
      intro:
        "Chatta Metro is a live multivendor commerce platform — vendor onboarding, storefronts and checkout flows engineered and operated by this team.",
      caseSlugs: ["chattametro"],
    },
    faq: {
      eyebrow: "Questions",
      title: "Shopify builds, asked and answered.",
      intro: "Before commissioning Shopify work.",
      items: [
        {
          q: "Do you build custom themes or customize bought ones?",
          a: "Both — but always on clean architecture. A bought theme gets rebuilt into components; a custom theme starts from your design system.",
        },
        {
          q: "Can you reduce our app subscriptions?",
          a: "Usually — the audit maps what each app costs in fees and page weight, and custom code replaces the ones that no longer earn it.",
        },
        {
          q: "Do you handle migration from another platform?",
          a: "Yes — products, customers, redirects and metadata moved with a verified cutover plan, so rankings and orders survive.",
        },
        {
          q: "What about wholesale or multi-currency?",
          a: "Both are engineered per store — B2B channels, markets and pricing rules set up and tested against real flows.",
        },
        {
          q: "How long does a store build take?",
          a: "Scoped stores run in weeks — audit and architecture first, then build sprints verified against real checkout flows.",
        },
      ],
    },
    cta: {
      title: "A store with friction to spare?",
      body: "Start with the audit — funnel, theme and app stack walked in one call. The proposal names what changes and what it earns.",
    },
  },

  {
    slug: "ecommerce-development",
    category: "development",
    name: "Ecommerce Development",
    metaTitle: "Ecommerce Development Services",
    metaDescription:
      "Scalable ecommerce engineering beyond the template: catalog and vendor systems, checkout flows, inventory truth and performance under real traffic.",
    hero: {
      eyebrow: "Ecommerce development services",
      headline: "Commerce platforms that",
      accent: "carry real weight.",
      intro:
        "When a store's needs outgrow the template — vendors, complex catalogs, real inventory truth — it stops being a website and becomes a system. Intactic engineers commerce platforms like systems, because we run one ourselves.",
      chips: [
        "Multivendor-capable",
        "Inventory as truth",
        "Checkout engineered",
        "Runs at edge speed",
      ],
    },
    problems: {
      eyebrow: "The problem space",
      title: "Where commerce platforms buckle.",
      intro:
        "Commerce breaks under its own success — in four places, every time.",
      items: [
        {
          title: "Catalog complexity",
          body: "Variants, bundles and vendor catalogs fought into a template's flat model — until products and pricing lie.",
        },
        {
          title: "Inventory disbelief",
          body: "No single source of truth — stock differs by channel, oversells happen, and trust erodes with every apology.",
        },
        {
          title: "Checkout decay",
          body: "Every forced fix adds a step — until the funnel leaks at points nobody can name, let alone fix.",
        },
        {
          title: "Traffic fragility",
          body: "The platform that breezed through testing folds on campaign day — scale never engineered, only hoped.",
        },
      ],
    },
    scope: {
      eyebrow: "Scope of work",
      title: "What a commerce build ships.",
      intro:
        "Commerce engineering for the weight the template cannot carry — platform, truth and scale.",
      items: [
        {
          title: "Platform & architecture",
          body: "Shopify, a custom build or a hybrid — chosen against your catalog and scale, with the data model designed for both.",
        },
        {
          title: "Catalog & vendor systems",
          body: "Variants, bundles, pricing rules and vendor onboarding modeled properly — products that stay truthful at any size.",
        },
        {
          title: "Inventory as truth",
          body: "One source of stock across channels, synced and reconciled — overselling engineered out, not apologized for.",
        },
        {
          title: "Checkout & payments",
          body: "The buying journey engineered step by step — payments, shipping logic and the edge cases money flows through.",
        },
        {
          title: "Performance at scale",
          body: "Edge delivery, caching and payload budgets sized for campaign days — the traffic spike treated as the design target.",
        },
        {
          title: "Operations",
          body: "Backups, monitoring and the order-flow runbook — commerce that keeps moving while the team sleeps.",
        },
      ],
    },
    process: {
      eyebrow: "Our approach",
      title: "How a commerce build runs.",
      intro: "Five phases — truth and scale designed in before features.",
      steps: [
        {
          title: "Commerce discovery",
          body: "Catalog, channels, vendors and volume mapped — including campaign days, which set the real bar.",
        },
        {
          title: "Architecture",
          body: "Data model, inventory truth and platform boundaries designed before build — reviewed with you.",
        },
        {
          title: "Build sprints",
          body: "Catalog, cart and checkout delivered in working slices, verified against real products and orders.",
        },
        {
          title: "Hardening",
          body: "Load, failure and reconciliation tested deliberately — campaign-day traffic simulated before it arrives.",
        },
        {
          title: "Launch & operate",
          body: "Cutover with redirects and data integrity verified — then monitoring that watches the revenue path.",
        },
      ],
    },
    proof: {
      eyebrow: "Proof, in production",
      title: "Commerce we run ourselves.",
      intro:
        "A live multivendor marketplace and a retail POS SaaS — catalog systems, inventory truth and edge-speed storefronts, engineered and operated in-house.",
      caseSlugs: ["chattametro", "shamlai"],
    },
    faq: {
      eyebrow: "Questions",
      title: "Commerce builds, asked and answered.",
      intro: "Before starting a commerce build.",
      items: [
        {
          q: "Should we stay on Shopify or go custom?",
          a: "The audit answers it honestly — Shopify carries most stores very far; the custom platform earns its keep when vendors, catalogs or volume outgrow it. We build and run both.",
        },
        {
          q: "Can you build a multivendor marketplace?",
          a: "Yes — vendor onboarding, storefronts, commissions and payouts are exactly what our own live marketplace runs, built on edge infrastructure.",
        },
        {
          q: "How do you guarantee inventory accuracy?",
          a: "One source of truth with channel sync and reconciliation — the architecture makes overselling a bug instead of a routine apology.",
        },
        {
          q: "Will the platform survive a big campaign?",
          a: "Campaign-day traffic is the design target — load tested before launch, edge-cached and budgeted, not hoped for.",
        },
        {
          q: "What does a commerce platform take?",
          a: "Scoped builds run weeks to months — discovery and architecture first, then verified build sprints, then load hardening and cutover.",
        },
      ],
    },
    cta: {
      title: "Commerce that outgrew its template?",
      body: "Bring the catalog and the traffic story — the first call maps where the weight is, and the proposal engineers for it.",
    },
  },
];

/* ════════════════════════════════════════════════════════════════
   ARTIFICIAL INTELLIGENCE category (work log 97) — same spine, same
   voice, the practical-AI shelf. HONESTY: Ainangon (our own live Legal
   AI platform) is the only real AI proof the company has, so every AI
   page cites it — and says plainly that one shipped platform is the
   reference. No invented enterprise client stories.
   ════════════════════════════════════════════════════════════════ */

export const AI_SERVICE_DETAILS: ServiceDetail[] = [
  {
    slug: "artificial-intelligence",
    category: "ai",
    name: "Artificial Intelligence",
    metaTitle: "Artificial Intelligence Services",
      metaDescription:
        "Practical AI built around real use cases: guardrails, evaluation and production operations — by the team that runs its own Legal AI platform.",
    hero: {
      eyebrow: "Artificial intelligence services",
      headline: "AI that works,",
      accent: "not AI that wows.",
      intro:
        "The AI market is full of demos that never survive contact with a real workflow. Intactic builds the other kind — AI scoped to a use case that pays, wrapped in guardrails and evaluation, operated like the software it is. We run our own Legal AI platform in production, so the advice and the engineering both come from shipping.",
      chips: [
        "Use-case first",
        "Guardrails & evaluation",
        "Built into real workflows",
        "Runs in production",
      ],
    },
    problems: {
      eyebrow: "The problem space",
      title: "Why AI projects stall.",
      intro:
        "Four familiar failures separate the demos from the platforms that earn their keep.",
      items: [
        {
          title: "AI theater",
          body: "A dazzling demo built on cherry-picked inputs — the first real user's messy data breaks it in a week.",
        },
        {
          title: "Hallucination in the wild",
          body: "Output shipped straight to users with no guardrails, no evaluation and no way to catch the confident wrong answer.",
        },
        {
          title: "Orphaned models",
          body: "The prototype works, then nobody owns the cost, the drift or the updates — accuracy quietly rots.",
        },
        {
          title: "Pilot purgatory",
          body: "Endless proof-of-concepts that never integrate with the tools the work actually lives in.",
        },
      ],
    },
    scope: {
      eyebrow: "Scope of work",
      title: "What an AI engagement ships.",
      intro:
        "The full path from use case to production AI — engineering and operations, not just a model call.",
      items: [
        {
          title: "Use-case selection",
          body: "Where AI pays in your operation — scored on value, data readiness and risk — and where a script would do.",
        },
        {
          title: "Data foundations",
          body: "The pipeline the model needs: collection, cleanup, boundaries and the access rules your data demands.",
        },
        {
          title: "Model strategy",
          body: "Frontier APIs, open weights or classical ML — chosen per task on capability, cost and privacy, not fashion.",
        },
        {
          title: "Guardrails & evaluation",
          body: "Output validation, refusal paths and a test set the system must pass — quality measured, not assumed.",
        },
        {
          title: "Workflow integration",
          body: "AI embedded where the work happens — the tools your team already runs, not another tab to check.",
        },
        {
          title: "Operations & monitoring",
          body: "Cost, latency and quality watched in production — the same 24/7 discipline our own AI platform runs under.",
        },
      ],
    },
    process: {
      eyebrow: "Our approach",
      title: "How an AI build runs.",
      intro: "Five phases — evaluation starts before the model does.",
      steps: [
        {
          title: "Use-case discovery",
          body: "The operation mapped to find the tasks worth automating — and the honesty to skip the ones that aren't.",
        },
        {
          title: "Evaluation setup",
          body: "Test data and success criteria agreed before building — so quality is a number, not a feeling.",
        },
        {
          title: "Prototype with guardrails",
          body: "A working slice on real data, wrapped in validation from the first week — not bolted on later.",
        },
        {
          title: "Production hardening",
          body: "Cost, latency, failure paths and adversarial inputs tested deliberately before users arrive.",
        },
        {
          title: "Operate & improve",
          body: "Monitoring and a feedback loop in production — the system keeps improving because someone owns it.",
        },
      ],
    },
    proof: {
      eyebrow: "Proof, in production",
      title: "The AI platform we run ourselves.",
      intro:
        "One shipped platform beats three slideware claims — Ainangon is our own Legal AI product, built by this team, serving a real chamber's daily work.",
      caseSlugs: ["ainangon"],
    },
    faq: {
      eyebrow: "Questions",
      title: "AI, asked and answered.",
      intro: "Before starting an AI engagement.",
      items: [
        {
          q: "Do we need our own custom model?",
          a: "Usually no — most value comes from well-scoped workflows on existing models. Where a custom model truly earns its keep, we build and evaluate one honestly.",
        },
        {
          q: "How do you stop hallucinations?",
          a: "Guardrails: output validation, source grounding, refusal paths and a measured test set — the system either passes the bar or doesn't ship.",
        },
        {
          q: "Is our data safe?",
          a: "Data boundaries are designed first — what leaves, what stays, who sees what. Self-hosted open models are an option when the data can't leave at all.",
        },
        {
          q: "Can you work with our existing systems?",
          a: "That is the integration discipline — AI embedded into the tools the work already lives in, without a rewrite.",
        },
        {
          q: "What does an AI project take?",
          a: "Scoped engagements run weeks to months — use-case and evaluation first, then guarded sprints on real data, then production hardening.",
        },
      ],
    },
    cta: {
      title: "A use case AI should carry?",
      body: "Bring the workflow, not the hype — the first call scores where AI pays in your operation, and the proposal starts only where it does.",
    },
  },

  {
    slug: "ai-product-development",
    category: "ai",
    name: "AI Product Development",
    metaTitle: "AI Product Development Services",
      metaDescription:
        "AI products from idea to launch: model-agnostic architecture, evaluation harnesses, trust-first UX and production operations — proven on our own platform.",
    hero: {
      eyebrow: "AI product development services",
      headline: "AI products taken",
      accent: "from idea to launch.",
      intro:
        "Shipping an AI product is product engineering with extra physics — uncertainty, cost and trust. Intactic takes AI products the whole way, because we did: Ainangon went from first workflow interview to a platform a real chamber runs on daily.",
      chips: [
        "Model-agnostic architecture",
        "Evaluation harness",
        "Trust-first UX",
        "We shipped our own",
      ],
    },
    problems: {
      eyebrow: "The problem space",
      title: "Where AI products die young.",
      intro:
        "AI products fail for product reasons more than model reasons — four of them, mostly.",
      items: [
        {
          title: "Demo-first products",
          body: "The demo becomes the roadmap — and the product ships without the boring parts that make it usable at all.",
        },
        {
          title: "No evaluation loop",
          body: "Quality is whatever the team saw last — no test set, no regression tracking, no way to know if a change helped.",
        },
        {
          title: "Distrust by design",
          body: "AI output dropped on users with no sources, no correction, no streaming — one bad answer and trust never returns.",
        },
        {
          title: "Model coupling",
          body: "The product is welded to one provider's quirks — the next pricing or behavior change breaks it at the seams.",
        },
      ],
    },
    scope: {
      eyebrow: "Scope of work",
      title: "What an AI product build ships.",
      intro:
        "Product engineering for the AI age — from feature definition to the operations that keep the product honest.",
      items: [
        {
          title: "AI feature definition",
          body: "What the product does with AI — scoped to jobs users actually have, with the fallback paths designed in.",
        },
        {
          title: "Model-agnostic architecture",
          body: "Provider boundaries and typed interfaces — models swappable, prompts versioned, costs visible.",
        },
        {
          title: "Evaluation harness",
          body: "The test set, scoring and regression loop the product must pass — quality tracked release over release.",
        },
        {
          title: "Trust-first UX",
          body: "Sources shown, corrections accepted, uncertainty communicated — output design that earns the user's confidence.",
        },
        {
          title: "Data pipeline",
          body: "Ingestion, indexing and retrieval engineered as a real system — the quality behind every answer.",
        },
        {
          title: "Launch & operations",
          body: "Monitoring, cost control and the improvement loop — the same discipline our own platform runs under.",
        },
      ],
    },
    process: {
      eyebrow: "Our approach",
      title: "How an AI product gets built.",
      intro: "Five phases — the evaluation loop closes before launch.",
      steps: [
        {
          title: "Product discovery",
          body: "Users, jobs and the AI's role defined — including where AI should stay out of the way.",
        },
        {
          title: "Architecture & evaluation",
          body: "The model-agnostic skeleton and the test harness built first — the parts too late to add later.",
        },
        {
          title: "Build sprints",
          body: "Feature slices shipped with their evaluation — every sprint lands with quality numbers attached.",
        },
        {
          title: "Trust hardening",
          body: "Failure paths, adversarial inputs and the correction experience verified with real users' real data.",
        },
        {
          title: "Launch & operate",
          body: "Staged rollout, monitoring and the feedback loop — then we stay on, as we do for our own.",
        },
      ],
    },
    proof: {
      eyebrow: "Proof, in production",
      title: "An AI product we shipped ourselves.",
      intro:
        "Ainangon is the reference build — a Legal AI platform for a real chamber, from workflow discovery to daily production use.",
      caseSlugs: ["ainangon"],
    },
    faq: {
      eyebrow: "Questions",
      title: "AI products, asked and answered.",
      intro: "Before building an AI product.",
      items: [
        {
          q: "Which models do you build on?",
          a: "Whatever the task, cost and privacy call for — behind a model-agnostic boundary, so the product survives provider changes.",
        },
        {
          q: "How do you measure AI quality?",
          a: "With the evaluation harness — a test set scored every release, so quality is tracked, not remembered.",
        },
        {
          q: "Can you take over our AI prototype?",
          a: "Yes — audit first, then the architecture and evaluation discipline restored in phases while the product keeps running.",
        },
        {
          q: "What if providers change pricing or behavior?",
          a: "The typed boundary holds — swap or split models without a rewrite, and costs are visible per feature.",
        },
        {
          q: "What does an AI product take?",
          a: "Scoped products run weeks to months — discovery and evaluation setup first, then guarded build sprints, then launch and operations.",
        },
      ],
    },
    cta: {
      title: "An AI product to take all the way?",
      body: "Bring the idea and its users — the first call scopes the AI's real job, and the proposal builds the trust parts in from day one.",
    },
  },

  {
    slug: "ai-strategy-consulting",
    category: "ai",
    name: "AI Strategy Consulting",
    metaTitle: "AI Strategy Consulting Services",
    metaDescription:
      "AI strategy from a team that ships: opportunity mapping, feasibility and data-readiness assessment, build-vs-buy calls and a roadmap in plain language.",
    hero: {
      eyebrow: "AI strategy consulting services",
      headline: "AI strategy built on",
      accent: "shipping, not slideware.",
      intro:
        "Most AI advice is written by people who have never run AI in production. Intactic's comes from operating our own Legal AI platform — where AI pays, where it doesn't, and a sequenced roadmap you can actually execute.",
      chips: [
        "Opportunity mapping",
        "Feasibility & data readiness",
        "Build-vs-buy honesty",
        "An executable roadmap",
      ],
    },
    problems: {
      eyebrow: "The problem space",
      title: "Where AI strategy goes wrong.",
      intro:
        "Strategy fails before engineering ever starts — in four predictable ways.",
      items: [
        {
          title: "Hype-driven roadmaps",
          body: "Every buzzword gets a workstream — and the roadmap is a press release nobody can execute.",
        },
        {
          title: "Pilot sprawl",
          body: "Ten unconnected experiments, no owner, no metrics — activity mistaken for progress.",
        },
        {
          title: "Build-vs-buy paralysis",
          body: "Months debating platforms while the data readiness question — the one that decides everything — goes unasked.",
        },
        {
          title: "No measurement",
          body: "Success defined as 'adopting AI' — so nobody can say what any of it returned.",
        },
      ],
    },
    scope: {
      eyebrow: "Scope of work",
      title: "What a strategy engagement ships.",
      intro:
        "The strategy work that survives contact with engineering — grounded in what it takes to run AI for real.",
      items: [
        {
          title: "Opportunity mapping",
          body: "Your operation walked end to end — candidate use cases scored on value, data readiness and risk.",
        },
        {
          title: "Feasibility & data assessment",
          body: "Whether each use case can actually work today — the data, the tooling and the honesty to defer the rest.",
        },
        {
          title: "Build-vs-buy calls",
          body: "Per use case, with the total cost of ownership stated — including the option of buying nothing.",
        },
        {
          title: "Sequenced roadmap",
          body: "What ships first, what waits and why — ordered by value and dependency, sized in realistic phases.",
        },
        {
          title: "Governance & risk basics",
          body: "Data boundaries, human oversight and accountability — the guardrails set before the builds start.",
        },
        {
          title: "Team enablement",
          body: "Who owns what after the engagement — the skills, roles and rhythm that keep the roadmap moving.",
        },
      ],
    },
    process: {
      eyebrow: "Our approach",
      title: "How the strategy work runs.",
      intro: "Four phases — every recommendation carries its evidence.",
      steps: [
        {
          title: "Operation walkthrough",
          body: "How the work actually gets done — processes, tools, data and the spreadsheets holding it together.",
        },
        {
          title: "Opportunity scoring",
          body: "Candidates scored on value, feasibility and risk — with the scoring shown, so the priorities are yours.",
        },
        {
          title: "Feasibility probes",
          body: "The top candidates tested against real data — small, fast experiments that settle the can-it-work question.",
        },
        {
          title: "Roadmap & handover",
          body: "The sequenced plan with costs, owners and metrics — presented in plain language, yours to run.",
        },
      ],
    },
    proof: {
      eyebrow: "Proof, in production",
      title: "Advice from operators, not observers.",
      intro:
        "Ainangon is the strategy we executed ourselves — scoped, built and run in production, and the reason the advice here has scar tissue.",
      caseSlugs: ["ainangon"],
    },
    faq: {
      eyebrow: "Questions",
      title: "AI strategy, asked and answered.",
      intro: "Before engaging for AI strategy.",
      items: [
        {
          q: "Do you also build what you recommend?",
          a: "Yes — and that is the point: the roadmap is written by the team that would build it, so nothing gets promised that cannot ship.",
        },
        {
          q: "Can you audit our current AI projects?",
          a: "Yes — projects reviewed against evaluation, cost and ownership, with a keep/fix/stop recommendation for each.",
        },
        {
          q: "What do we get at the end?",
          a: "The scored opportunity map, feasibility findings, build-vs-buy decisions and the sequenced roadmap — documents you can act on, not a deck.",
        },
        {
          q: "Do we need a data team first?",
          a: "Not necessarily — the feasibility assessment tells you honestly what your data readiness is and what is worth building first.",
        },
        {
          q: "How long does a strategy engagement take?",
          a: "Scoped engagements run in weeks — walkthrough and scoring first, quick feasibility probes, then the roadmap handover.",
        },
      ],
    },
    cta: {
      title: "An AI roadmap worth executing?",
      body: "Walk us through the operation — the first call maps where AI pays, and the strategy is built on evidence, not fashion.",
    },
  },

  {
    slug: "ai-workflow-automation",
    category: "ai",
    name: "AI Workflow Automation",
    metaTitle: "AI Workflow Automation Services",
      metaDescription:
        "Work that runs itself, end to end: deterministic automation where it suffices, AI where judgment matters, human checkpoints and monitoring.",
    hero: {
      eyebrow: "AI workflow automation services",
      headline: "Routine work,",
      accent: "automated end to end.",
      intro:
        "The point of AI in operations is the work that stops needing you — documents drafted, data reconciled, requests routed. Intactic automates the whole path: deterministic scripts where they suffice, AI where judgment matters, and a human checkpoint where it counts.",
      chips: [
        "End-to-end, not demos",
        "AI only where judgment pays",
        "Human-in-the-loop",
        "Monitored & alerting",
      ],
    },
    problems: {
      eyebrow: "The problem space",
      title: "Where automation lets people down.",
      intro:
        "Bad automation is worse than none — because now somebody trusts it. Four failures repeat.",
      items: [
        {
          title: "Silent breakage",
          body: "The automation fails on a Saturday and nobody knows until Monday's work is wrong — no alerts, no accounting.",
        },
        {
          title: "AI where a script would do",
          body: "An LLM billed per keystroke to do arithmetic — slow, expensive and nondeterministic for no reason.",
        },
        {
          title: "Brittle plumbing",
          body: "Integrations held together by scraped screens and hope — one UI change and the pipeline dies.",
        },
        {
          title: "No checkpoint design",
          body: "Fully automatic where judgment matters — the wrong invoice paid before a human ever looked.",
        },
      ],
    },
    scope: {
      eyebrow: "Scope of work",
      title: "What an automation build ships.",
      intro:
        "Automation engineered like software — observed, tested, alerting and owned.",
      items: [
        {
          title: "Workflow mapping",
          body: "The process documented as it truly runs — including the workarounds, which are the automation's real spec.",
        },
        {
          title: "Tool integration",
          body: "Your existing systems connected on proper APIs — the pipeline built to survive change, not scrape it.",
        },
        {
          title: "AI at the judgment steps",
          body: "Classification, drafting and reconciliation where models earn their keep — deterministic logic everywhere else.",
        },
        {
          title: "Human-in-the-loop design",
          body: "Review checkpoints where the stakes demand them — approvals surfaced, overrides recorded, trust earned.",
        },
        {
          title: "Monitoring & alerting",
          body: "Every run logged, every failure alerted — the automation that whispers before it screams.",
        },
        {
          title: "Error handling & fallbacks",
          body: "Retries, dead-letter paths and the manual fallback — a failure degrades the work instead of stopping it.",
        },
      ],
    },
    process: {
      eyebrow: "Our approach",
      title: "How an automation build runs.",
      intro: "Five phases — the first automation is the smallest safe one.",
      steps: [
        {
          title: "Workflow discovery",
          body: "The process walked end to end with the people doing it — volume, exceptions and stakes mapped.",
        },
        {
          title: "Architecture",
          body: "The path designed step by step — which steps are deterministic, which are AI, which keep a human.",
        },
        {
          title: "Build & connect",
          body: "One workflow automated at a time, each proven on real data before the next starts.",
        },
        {
          title: "Hardening",
          body: "Failure paths, retries and checkpoints tested deliberately — including the 'what if the AI is wrong' paths.",
        },
        {
          title: "Roll out & monitor",
          body: "The team trained, the dashboards on — and the automation reviewed as volume grows.",
        },
      ],
    },
    proof: {
      eyebrow: "Proof, in production",
      title: "Workflows we automated ourselves.",
      intro:
        "Ainangon automates real legal-chamber workflows — AI-assisted drafting and research under human checkpoints, running daily. The discipline is ours.",
      caseSlugs: ["ainangon"],
    },
    faq: {
      eyebrow: "Questions",
      title: "Automation, asked and answered.",
      intro: "Before automating a workflow.",
      items: [
        {
          q: "Which tools can you connect?",
          a: "Anything with a proper API — and we will tell you honestly when a tool's lack of one makes automation the wrong first move.",
        },
        {
          q: "What if the AI makes a mistake?",
          a: "It happens, which is why the design has validation, checkpoints and fallbacks — mistakes get caught at the gate, not in the ledger.",
        },
        {
          q: "How do we know it's working?",
          a: "Every run logged, success rates and exceptions on a dashboard, alerts on failure — you watch the numbers, not the rumors.",
        },
        {
          q: "Do we need to change our tools?",
          a: "Usually no — the automation connects what you already run. Where a tool genuinely blocks the path, the case for changing it is made with evidence.",
        },
        {
          q: "How long does an automation build take?",
          a: "Scoped workflows run in weeks — mapping and architecture first, then one proven workflow at a time.",
        },
      ],
    },
    cta: {
      title: "Work that should run itself?",
      body: "Bring the most repetitive process you own — the first call maps it step by step, and the proposal automates the safe parts first.",
    },
  },

  {
    slug: "ai-integration",
    category: "ai",
    name: "AI Integration",
    metaTitle: "AI Integration Services",
    metaDescription:
      "AI embedded into the systems you already run: integration architecture, guardrails, latency and cost engineering, and feedback loops — without a rewrite.",
    hero: {
      eyebrow: "AI integration services",
      headline: "AI embedded into",
      accent: "the systems you already run.",
      intro:
        "Your product and operations already work — the move is adding AI capability to them, not rebuilding around a model. Intactic integrates AI the way any serious subsystem gets added: typed boundaries, guardrails, measured cost, and a feedback loop that keeps it honest.",
      chips: [
        "No rewrite required",
        "Typed boundaries",
        "Guardrails & validation",
        "Cost per request visible",
      ],
    },
    problems: {
      eyebrow: "The problem space",
      title: "Where AI integrations go wrong.",
      intro:
        "Bolted-on AI fails in production for four reasons, every time.",
      items: [
        {
          title: "The rewrite reflex",
          body: "An AI feature somehow becomes a platform migration — the upgrade that costs a year and ships nothing.",
        },
        {
          title: "Unguarded output",
          body: "Model responses flow straight into the database or the UI — unvalidated, unmeasured, untrusted.",
        },
        {
          title: "Latency & cost surprises",
          body: "The feature works beautifully in testing, then the bill and the response times arrive with real traffic.",
        },
        {
          title: "No feedback loop",
          body: "Nobody captures what users corrected or rejected — so the integration never gets better than launch day.",
        },
      ],
    },
    scope: {
      eyebrow: "Scope of work",
      title: "What an integration build ships.",
      intro:
        "Production-grade integration — engineered like any other subsystem with strict interfaces.",
      items: [
        {
          title: "Integration architecture",
          body: "Where AI sits in your system, on typed boundaries — the product survives provider changes without a rewrite.",
        },
        {
          title: "Model & API selection",
          body: "Per task: capability, latency, cost and privacy weighed — open models where the data can't leave.",
        },
        {
          title: "Guardrails & validation",
          body: "Output schema validation, grounding and refusal paths — nothing reaches your data or users unverified.",
        },
        {
          title: "Latency & cost engineering",
          body: "Caching, streaming and budget caps — response times and per-request cost measured before real traffic teaches you.",
        },
        {
          title: "Privacy & data boundaries",
          body: "What is sent, stored and logged — designed to your compliance reality, documented in plain language.",
        },
        {
          title: "Feedback loops",
          body: "Corrections and rejections captured as signal — the integration improves from its first week in production.",
        },
      ],
    },
    process: {
      eyebrow: "Our approach",
      title: "How an integration runs.",
      intro: "Five phases — the boundary ships before the intelligence does.",
      steps: [
        {
          title: "System audit",
          body: "Your product and data mapped — where AI adds value and where the boundaries must sit.",
        },
        {
          title: "Architecture",
          body: "The typed interface, model choice and guardrail design settled before any feature work.",
        },
        {
          title: "Build & connect",
          body: "The integration lands in slices behind the boundary — each verified against your real data.",
        },
        {
          title: "Hardening",
          body: "Latency, cost and failure paths measured under load — adversarial inputs included.",
        },
        {
          title: "Ship & monitor",
          body: "Feature-flagged rollout with feedback capture on — cost and quality watched from day one.",
        },
      ],
    },
    proof: {
      eyebrow: "Proof, in production",
      title: "Integration discipline, running live.",
      intro:
        "Ainangon embeds AI into a working chamber's document and research flows — the same bounded, guarded pattern this engagement ships.",
      caseSlugs: ["ainangon"],
    },
    faq: {
      eyebrow: "Questions",
      title: "AI integration, asked and answered.",
      intro: "Before integrating AI.",
      items: [
        {
          q: "Do we have to rebuild our product?",
          a: "No — that is the boundary architecture's whole job: AI added as a subsystem, the product untouched where it already works.",
        },
        {
          q: "Which models can you integrate?",
          a: "Frontier APIs, open-weight self-hosted or classical ML — chosen per task, swap-safe behind the typed boundary.",
        },
        {
          q: "How do you handle sensitive data?",
          a: "Boundaries designed first — self-hosted models, redaction and access rules when the data cannot leave your control.",
        },
        {
          q: "What does it cost per request?",
          a: "A number you will know before launch — caching, budgets and per-feature accounting make cost a design input, not a surprise.",
        },
        {
          q: "How long does an integration take?",
          a: "Scoped integrations run in weeks — audit and boundary first, then verified slices, then hardening under real load.",
        },
      ],
    },
    cta: {
      title: "AI capability without the rewrite?",
      body: "Show us the system as it runs today — the first call finds where AI adds value, and the integration lands behind clean boundaries.",
    },
  },

  {
    slug: "enterprise-ai",
    category: "ai",
    name: "Enterprise AI",
    metaTitle: "Enterprise AI Services",
      metaDescription:
        "AI that scales across an operation: use-case portfolio, data foundations, governance, reliability and audit — plus the training that makes it stick.",
    hero: {
      eyebrow: "Enterprise AI services",
      headline: "AI that scales",
      accent: "across the whole operation.",
      intro:
        "One team's clever demo is not an enterprise capability. Scaling AI across departments takes a portfolio view — governance, roles, reliability and training designed for an organization. Intactic builds it the way we run our own platform: measured, owned and auditable.",
      chips: [
        "Portfolio, not pilots",
        "Governance & access design",
        "Reliability & audit",
        "Change management included",
      ],
    },
    problems: {
      eyebrow: "The problem space",
      title: "Where enterprise AI programs stall.",
      intro:
        "At organizational scale, the failure modes are structural — and predictable.",
      items: [
        {
          title: "Shadow AI",
          body: "Every team adopts its own tools with no governance — data leaves, answers contradict, nobody is accountable.",
        },
        {
          title: "One-demo scalability",
          body: "The showcase works for one team's data — and collapses the moment a second department's reality hits it.",
        },
        {
          title: "Data silos",
          body: "The knowledge is there, split across systems and inboxes — every AI initiative starts from the same wall.",
        },
        {
          title: "Ownership vacuum",
          body: "No one owns quality, cost or risk across the program — so every incident is everyone's and no one's.",
        },
      ],
    },
    scope: {
      eyebrow: "Scope of work",
      title: "What an enterprise program ships.",
      intro:
        "The organizational layer over the engineering — so capability scales without chaos.",
      items: [
        {
          title: "Use-case portfolio",
          body: "Across departments: candidates scored on value, readiness and risk — sequenced so early wins fund the rest.",
        },
        {
          title: "Shared data layer",
          body: "The shared layer under every use case — pipelines, boundaries and quality rules built once, reused everywhere.",
        },
        {
          title: "Governance & access",
          body: "Who may use what, on which data, with whose approval — the policy made real in roles and systems.",
        },
        {
          title: "Role-based AI tooling",
          body: "Owner, manager, staff and auditor each get what their work needs — capability without chaos.",
        },
        {
          title: "Reliability & audit",
          body: "Monitoring, evaluation and audit trails across the program — every answer traceable to its source.",
        },
        {
          title: "Change management",
          body: "Training, adoption tracking and the feedback rhythm — the part that decides whether any of it sticks.",
        },
      ],
    },
    process: {
      eyebrow: "Our approach",
      title: "How a program runs.",
      intro: "Five phases — foundations and governance land before scale.",
      steps: [
        {
          title: "Organizational discovery",
          body: "Departments, data and workflows mapped — the portfolio built on how the organization truly works.",
        },
        {
          title: "Foundations & governance",
          body: "The data layer, access model and oversight rules designed once — the base every use case inherits.",
        },
        {
          title: "Pilot with teeth",
          body: "The first use case shipped with full evaluation and governance — a template, not a one-off.",
        },
        {
          title: "Scale in waves",
          body: "Use cases rolled out on the shared foundations — each wave measured, each lesson folded back in.",
        },
        {
          title: "Operate & train",
          body: "Monitoring, audit and the training rhythm in place — the program owned, not just launched.",
        },
      ],
    },
    proof: {
      eyebrow: "Proof, in production",
      title: "A platform run to enterprise discipline.",
      intro:
        "Ainangon serves a real chamber's roles — owners, advocates, staff — on shared data foundations with access designed per role. The organizational pattern is ours.",
      caseSlugs: ["ainangon"],
    },
    faq: {
      eyebrow: "Questions",
      title: "Enterprise AI, asked and answered.",
      intro: "Before starting an enterprise program.",
      items: [
        {
          q: "Where should an enterprise start with AI?",
          a: "With the portfolio view — one scored map across departments, so the first build is a template for the rest, not a demo that dies.",
        },
        {
          q: "How does sensitive data stay safe?",
          a: "Governance first: data boundaries, access roles and audit trails designed before any use case — self-hosted models where the data can't leave.",
        },
        {
          q: "Central team or per-department tools?",
          a: "Shared foundations with role-based tooling on top — the pattern our own platform runs: one data layer, capability where the work happens.",
        },
        {
          q: "How do you measure ROI?",
          a: "Every use case ships with its metric — hours returned, errors caught, throughput gained — tracked from the pilot onward.",
        },
        {
          q: "How long does a program take?",
          a: "Foundations and the first governed pilot run in weeks to months; scale moves in measured waves after that.",
        },
      ],
    },
    cta: {
      title: "AI at the scale of the whole operation?",
      body: "Bring the departments and the data reality — the first call maps the portfolio, and the program starts with foundations that scale.",
    },
  },
];

/** Every shipped service page — all three categories (Design, Develop-
 *  ment, AI). Drives the route, sitemap and the category-scoped
 *  related-services chips. */
export const ALL_SERVICE_DETAILS: readonly ServiceDetail[] = [
  ...DESIGN_SERVICE_DETAILS,
  ...DEVELOPMENT_SERVICE_DETAILS,
  ...AI_SERVICE_DETAILS,
];


/** Slug → detail lookup for the /services/[slug] route (all categories). */
export const SERVICE_DETAIL_BY_SLUG: Readonly<Record<string, ServiceDetail>> =
  Object.fromEntries(ALL_SERVICE_DETAILS.map((s) => [s.slug, s]));

/** Code-side fallback for the route's DB-first reader. */
export function getServiceDetailFromCode(slug: string): ServiceDetail | null {
  return SERVICE_DETAIL_BY_SLUG[slug] ?? null;
}



