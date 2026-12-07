/**
 * Shared header content — single source of truth for both device views.
 * (See AGENT_INSTRUCTIONS.md §2.3 — device-view pattern.)
 *
 * Children are structured (musemind-style dropdown language, client
 * request 2026-12-03): each entry carries a one-line tagline and an
 * `icon` key resolved through MENU_ICONS (header/menu-icons.tsx).
 *
 * Mega-panel fields (client request 2026-12-08: "PC ভিউতে হেডারের
 * লিংকের ড্রপডাউন brainstation-23.com এর মতো উন্নত করতে হবে — আমাদের
 * pill হেডার ডীজাইনের সামঞ্জস্য রেখে"): the PC dropdown grows into a
 * full-width mega panel. The mobile drawer keeps rendering exactly the
 * fields it already knew (label/tagline/icon) — the new fields are
 * optional and consumed by desktop.tsx only (grep-verified).
 *
 *  intro    — the left rail's one-paragraph lead (own voice; the theme
 *             of the reference site's per-menu header copy, never its
 *             words).
 *  featured — the right rail's navy evidence card (the reference site's
 *             "featured case study / testimonial" column, rebuilt as the
 *             site's own dark-card language).
 *  href     — optional real route per child; falls back to the parent
 *             link's href (unchanged rule).
 */

export type NavChild = {
  label: string;
  tagline: string;
  icon: string;
  /** Optional real route — falls back to the parent link's href. */
  href?: string;
};

export type NavFeatured = {
  /** Micro label over the card title (uppercase tracked eyebrow). */
  eyebrow: string;
  title: string;
  tagline: string;
  /** Where the card navigates — always a real destination. */
  href: string;
  /** Icon key from MENU_ICONS shown inside the card. */
  icon: string;
  /** Short action label beside the trail arrow. */
  cta: string;
};

export const NAV_LINKS: {
  label: string;
  href: string;
  note: string;
  intro?: string;
  featured?: NavFeatured;
  children: NavChild[];
}[] = [
  {
    // Client request (2026-12-03): "মেন্যুর ভেতরে শুরুতেই একটা Home নামে
    // লিংক থাকবে — একদম সবার শুরুতে" — the first entry of BOTH device
    // menus; an empty children list means a plain row (no accordion
    // chevron in the drawer, no mega dropdown on desktop).
    label: "Home",
    href: "/",
    note: "Back to the homepage",
    children: [],
  },
  {
    label: "Capabilities",
    href: "#capabilities",
    note: "What we do",
    intro:
      "Strategy, experience design, engineering and long-term scale — one senior team across the whole product cycle, so nothing gets lost between disciplines.",
    featured: {
      eyebrow: "The process",
      title: "How we work together",
      tagline: "Four steps from first sketch to a product in production.",
      href: "/#how-we-work",
      icon: "discover",
      cta: "See the four steps",
    },
    children: [
      { label: "Discover & strategy", tagline: "De-risk before you build", icon: "discover", href: "/#capabilities" },
      { label: "Experience design", tagline: "Interfaces users trust", icon: "design", href: "/#capabilities" },
      { label: "Engineering", tagline: "Production-grade software", icon: "engineer", href: "/#capabilities" },
      { label: "Scale & support", tagline: "Grow without rewrites", icon: "scale", href: "/#capabilities" },
    ],
  },
  {
    label: "Services",
    href: "#services",
    note: "Design & engineering",
    intro:
      "Web, mobile, product design and AI — delivered by the same team that sketches it, under one accountable roof.",
    featured: {
      eyebrow: "Live product",
      title: "Shamlai, in production",
      tagline: "Our AI shop-management flagship runs real stores today.",
      href: "/products/shamlai",
      icon: "live",
      cta: "See it live",
    },
    children: [
      { label: "Web & SaaS development", tagline: "Streamlined digital solutions", icon: "web", href: "/#capabilities" },
      { label: "Mobile apps", tagline: "Engaging user interaction", icon: "phone", href: "/#capabilities" },
      { label: "UI/UX design systems", tagline: "Crafting intuitive experiences", icon: "layers", href: "/#capabilities" },
      { label: "AI product development", tagline: "From idea to launch", icon: "spark", href: "/#capabilities" },
    ],
  },
  {
    label: "Products",
    // Real route (log 46) — the portfolio lives at /products; the home page
    // has no #products section, so an anchor here could never be followed.
    href: "/products",
    note: "Our own software",
    intro:
      "We don't just build for clients — we design, ship and operate our own products, and every one of them lives in production.",
    featured: {
      eyebrow: "The portfolio",
      title: "Built and run in-house",
      tagline: "The whole shelf, one page — products we own end to end.",
      href: "/products",
      icon: "grid",
      cta: "View the portfolio",
    },
    children: [
      { label: "Overview", tagline: "The Intactic portfolio", icon: "grid", href: "/products" },
      {
        label: "Shamlai — flagship",
        tagline: "AI shop management, live",
        icon: "live",
        href: "/products/shamlai",
      },
      { label: "Product engineering", tagline: "Built and run in-house", icon: "gear", href: "/products" },
    ],
  },
  {
    label: "Tech Stack",
    href: "#stack",
    note: "How we build",
    intro:
      "A TypeScript-first stack with AI where it earns its keep — every choice made for longevity, not novelty.",
    featured: {
      eyebrow: "Proof in production",
      title: "AI that ships",
      tagline: "Models running inside live products — not slideware.",
      href: "/products/shamlai",
      icon: "spark",
      cta: "See what's live",
    },
    children: [
      { label: "Frontend", tagline: "Modern TypeScript stacks", icon: "layout", href: "/#capabilities" },
      { label: "Backend & APIs", tagline: "Clean, scalable architecture", icon: "server", href: "/#capabilities" },
      { label: "Cloud & DevOps", tagline: "Ship with confidence", icon: "cloud", href: "/#capabilities" },
      { label: "AI & data", tagline: "Models in production", icon: "database", href: "/#capabilities" },
    ],
  },
  {
    label: "Case Studies",
    href: "#work",
    note: "Client outcomes",
    intro:
      "The evidence: live products, measured outcomes and the industries we know cold.",
    featured: {
      eyebrow: "In production",
      title: "Shamlai, end to end",
      tagline: "The flagship story — sketch, build, launch, operate.",
      href: "/products/shamlai",
      icon: "trend",
      cta: "Read the story",
    },
    children: [
      { label: "Featured work", tagline: "Selected engagements", icon: "star", href: "/products" },
      { label: "Client outcomes", tagline: "Measured business impact", icon: "trend", href: "/#how-we-work" },
      { label: "Industries", tagline: "Where we ship most", icon: "industries", href: "/#industries" },
    ],
  },
  {
    label: "Insights",
    href: "#blog",
    note: "Notes from the team",
    intro:
      "How we think — notes on design, engineering and running our own products.",
    featured: {
      eyebrow: "Inside Intactic",
      title: "How we work",
      tagline: "The principles behind every engagement.",
      href: "/about",
      icon: "note",
      cta: "Meet the team",
    },
    children: [
      { label: "Blog", tagline: "Notes from the team", icon: "doc", href: "/about" },
      { label: "Guides", tagline: "Playbooks we use", icon: "book", href: "/about" },
      { label: "Company notes", tagline: "How we work", icon: "note", href: "/about" },
    ],
  },
];

export const CONTACT = {
  email: "hello@intactic.net",
  phonePrimary: "+880 9678 791213",
  phonePrimaryHref: "tel:+8809678791213",
  phoneSecondary: "+880 1410 177888",
  phoneSecondaryHref: "tel:+8801410177888",
  locations: "Dhaka · Singapore",
} as const;
