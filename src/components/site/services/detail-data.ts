/**
 * Service detail pages data — the Design category (work log 95, client
 * request 2026-12-13: "musemind.com এর অনুকরণে … প্রথমে Design সেকশনের
 * সব গুলা সার্ভিস এর ভেতরের পেইজ বানাতে হবে").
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
 * qualitative where a number would be invented.
 *
 * The pages these drive live at /services/[slug] (template:
 * ./page-shell.tsx). Rows in the home Services section link here via
 * home/services-data.ts hrefs — Development + AI keep /contact until
 * their own detail pages are built (client's stated order: Design
 * first, then Development, then AI).
 */

export type ServiceDetailItem = { title: string; body: string };

export type ServiceDetailSection = {
  eyebrow: string;
  title: string;
  intro: string;
};

export type ServiceDetail = {
  /** URL slug — /services/<slug> (mirrors the home section's service name). */
  slug: string;
  /** Owning category key from home/services-data.ts. */
  category: "design";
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
        "Most interface problems are not visual. They are structural — and they surface as the same four failures.",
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
      title: "What the engagement includes.",
      intro:
        "A complete design engagement — from the first research question to a system engineering can build against.",
      items: [
        {
          title: "UX research & goal mapping",
          body: "User interviews, task flows and success metrics, so every screen answers a real need before it gets drawn.",
        },
        {
          title: "Information architecture",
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
          title: "Design system & tokens",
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
      title: "Frequently asked questions.",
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
        "Without a system behind the mark, the same four patterns appear — and each one quietly costs trust.",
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
      title: "Frequently asked questions.",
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
          title: "Design system & tokens",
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
      title: "How the engagement runs.",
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
      title: "Frequently asked questions.",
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
      "Conversion-focused website design: positioning and copy structure, mobile-first UX, corporate visual language, and SEO-aware foundations — built to sell, not decorate.",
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
      title: "What the engagement includes.",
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
      title: "Frequently asked questions.",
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
      "Mobile app UI/UX designed thumb-first: native patterns for iOS and Android, offline-aware states, motion and accessibility built in — a handoff developers can ship.",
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
        "The app store reviews tell the same four stories — all of them decided at design time, not at build time.",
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
      title: "What the engagement includes.",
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
      title: "Frequently asked questions.",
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
      title: "What the engagement includes.",
      intro:
        "The working interface of a SaaS product — designed for daily use, roles and growth, not screenshots.",
      items: [
        {
          title: "Workflow mapping",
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
      title: "Frequently asked questions.",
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
        "Graphics problems are rarely talent problems. They are system problems — the same four, every time.",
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
      title: "What the engagement includes.",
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
      title: "Frequently asked questions.",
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
      title: "What the engagement includes.",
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
      title: "Frequently asked questions.",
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

/** Slug → detail lookup for the /services/[slug] route. */
export const SERVICE_DETAIL_BY_SLUG: Readonly<Record<string, ServiceDetail>> =
  Object.fromEntries(DESIGN_SERVICE_DETAILS.map((s) => [s.slug, s]));

export function getDesignServiceDetail(slug: string): ServiceDetail | null {
  return SERVICE_DETAIL_BY_SLUG[slug] ?? null;
}

