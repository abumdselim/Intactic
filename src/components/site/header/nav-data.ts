/**
 * Shared header content — single source of truth for both device views.
 * (See AGENT_INSTRUCTIONS.md §2.3 — device-view pattern.)
 *
 * Children are structured (musemind-style dropdown language, client
 * request 2026-12-03): each entry carries a one-line tagline and an
 * `icon` key resolved through MENU_ICONS (header/menu-icons.tsx).
 */

export type NavChild = {
  label: string;
  tagline: string;
  icon: string;
  /** Optional real route — falls back to the parent link's href. */
  href?: string;
};

export const NAV_LINKS: {
  label: string;
  href: string;
  note: string;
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
    children: [
      { label: "Discover & strategy", tagline: "De-risk before you build", icon: "discover" },
      { label: "Experience design", tagline: "Interfaces users trust", icon: "design" },
      { label: "Engineering", tagline: "Production-grade software", icon: "engineer" },
      { label: "Scale & support", tagline: "Grow without rewrites", icon: "scale" },
    ],
  },
  {
    label: "Services",
    href: "#services",
    note: "Design & engineering",
    children: [
      { label: "Web & SaaS development", tagline: "Streamlined digital solutions", icon: "web" },
      { label: "Mobile apps", tagline: "Engaging user interaction", icon: "phone" },
      { label: "UI/UX design systems", tagline: "Crafting intuitive experiences", icon: "layers" },
      { label: "AI product development", tagline: "From idea to launch", icon: "spark" },
    ],
  },
  {
    label: "Products",
    // Real route (log 46) — the portfolio lives at /products; the home page
    // has no #products section, so an anchor here could never be followed.
    href: "/products",
    note: "Our own software",
    children: [
      { label: "Overview", tagline: "The Intactic portfolio", icon: "grid" },
      {
        label: "Shamlai — flagship",
        tagline: "AI shop management, live",
        icon: "live",
        href: "/products/shamlai",
      },
      { label: "Product engineering", tagline: "Built and run in-house", icon: "gear" },
    ],
  },
  {
    label: "Tech Stack",
    href: "#stack",
    note: "How we build",
    children: [
      { label: "Frontend", tagline: "Modern TypeScript stacks", icon: "layout" },
      { label: "Backend & APIs", tagline: "Clean, scalable architecture", icon: "server" },
      { label: "Cloud & DevOps", tagline: "Ship with confidence", icon: "cloud" },
      { label: "AI & data", tagline: "Models in production", icon: "database" },
    ],
  },
  {
    label: "Case Studies",
    href: "#work",
    note: "Client outcomes",
    children: [
      { label: "Featured work", tagline: "Selected engagements", icon: "star" },
      { label: "Client outcomes", tagline: "Measured business impact", icon: "trend" },
      { label: "Industries", tagline: "Where we ship most", icon: "industries" },
    ],
  },
  {
    label: "Insights",
    href: "#blog",
    note: "Notes from the team",
    children: [
      { label: "Blog", tagline: "Notes from the team", icon: "doc" },
      { label: "Guides", tagline: "Playbooks we use", icon: "book" },
      { label: "Company notes", tagline: "How we work", icon: "note" },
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
