/**
 * Shared header content — single source of truth for both device views.
 * (See AGENT_INSTRUCTIONS.md §2.3 — device-view pattern.)
 */

export const NAV_LINKS: {
  label: string;
  href: string;
  note: string;
  children: string[];
}[] = [
  {
    label: "Capabilities",
    href: "#capabilities",
    note: "What we do",
    children: [
      "Discover & strategy",
      "Experience design",
      "Engineering",
      "Scale & support",
    ],
  },
  {
    label: "Services",
    href: "#services",
    note: "Design & engineering",
    children: [
      "Web & SaaS development",
      "Mobile apps",
      "UI/UX design systems",
      "AI product development",
    ],
  },
  {
    label: "Products",
    href: "#products",
    note: "Our own software",
    children: ["Overview", "Live products", "Product engineering"],
  },
  {
    label: "Tech Stack",
    href: "#stack",
    note: "How we build",
    children: [
      "Frontend",
      "Backend & APIs",
      "Cloud & DevOps",
      "AI & data",
    ],
  },
  {
    label: "Case Studies",
    href: "#work",
    note: "Client outcomes",
    children: ["Featured work", "Client outcomes", "Industries"],
  },
  {
    label: "Insights",
    href: "#blog",
    note: "Notes from the team",
    children: ["Blog", "Guides", "Company notes"],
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
