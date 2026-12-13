/**
 * Shared header content — single source of truth for both device views.
 * (See AGENT_INSTRUCTIONS.md §2.3 — device-view pattern.)
 *
 * Children are structured (brand-style dropdown language, client
 * request 2026-12-03): each entry carries a one-line tagline and an
 * `icon` key resolved through MENU_ICONS (header/menu-icons.tsx).
 *
 * Mega-panel fields (client request 2026-12-08: "PC ভিউতে হেডারের
 * লিংকের ড্রপডাউন reference design এর মতো উন্নত করতে হবে — আমাদের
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
    // RETIRED (client-marked screenshot, 2026-12-08): the "Capabilities"
    // nav entry is REMOVED from both device menus — the section itself
    // (id="capabilities") stays on the page and remains reachable via
    // the footer link, the hero scroll cue and breadcrumbs; only the
    // header item is retired.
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
      // Real detail pages (log 98 — the audit found these still pointed
      // at /#capabilities; every service now ships its own route).
      { label: "Web & SaaS development", tagline: "Streamlined digital solutions", icon: "web", href: "/services/web-development" },
      { label: "Mobile apps", tagline: "Engaging user interaction", icon: "phone", href: "/services/mobile-app-development" },
      { label: "UI/UX design systems", tagline: "Crafting intuitive experiences", icon: "layers", href: "/services/ui-ux-design" },
      { label: "AI product development", tagline: "From idea to launch", icon: "spark", href: "/services/ai-product-development" },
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
        label: "Ainangon — flagship",
        tagline: "Chamber management & Legal AI, live",
        icon: "live",
        href: "/products/ainangon",
      },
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
    // Real route (client request, 2026-12-08): the case-study index lives
    // at /case-studies (the reference-site listing language, our own
    // cards) — an anchor here could never be followed, same rule as
    // /products (log 46).
    label: "Case Studies",
    href: "/case-studies",
    note: "Client outcomes",
    intro:
      "The evidence: real platforms in production, what they do today and the discipline that carried them there.",
    featured: {
      eyebrow: "First case study",
      title: "Chatta Metro, in production",
      tagline: "Multivendor e-commerce for Chattogram, built and run by us.",
      href: "/case-studies/chattametro",
      icon: "trend",
      cta: "Read the case",
    },
    children: [
      { label: "Overview", tagline: "Every case, one page", icon: "star", href: "/case-studies" },
      {
        label: "Chatta Metro",
        tagline: "Multivendor e-commerce, live",
        icon: "trend",
        href: "/case-studies/chattametro",
      },
      {
        label: "Shamlai",
        tagline: "Offline-first Bengali POS, live",
        icon: "live",
        href: "/case-studies/shamlai",
      },
      {
        label: "Ainangon",
        tagline: "AI chamber management & Legal AI, live",
        icon: "spark",
        href: "/case-studies/ainangon",
      },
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
