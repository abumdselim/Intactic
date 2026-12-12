/**
 * Capabilities section data (work log 90, audit P7) — extracted verbatim
 * from capabilities.tsx for homepage:capabilities. Icons stay in the
 * component (by index); this module is pure JSON-safe content.
 */
export type CapabilitiesSectionData = {
  items: { title: string; body: string }[];
  stats: { value: string; label: string; note: string }[];
};

export const CAPABILITIES_SECTION_DATA: CapabilitiesSectionData = {
  items: [
    {
      title: "Discover, strategize and validate.",
      body: "Product thinking, user research and roadmaps that de-risk your investment before a single screen is designed.",
    },
    {
      title: "Design experiences users trust.",
      body: "UX architecture, UI systems and brand-grade visual craft — validated with real users, not assumptions.",
    },
    {
      title: "Engineer and ship production software.",
      body: "Web platforms, SaaS products, mobile apps and APIs built with modern TypeScript stacks and clean architecture.",
    },
    {
      title: "Scale, optimize and support.",
      body: "Performance tuning, cloud infrastructure, analytics and long-term product partnership after launch.",
    },
  ],
  stats: [
    {
      value: "04",
      label: "Live products in production",
      note: "Fully functional and serving real users",
    },
    {
      value: "98%",
      label: "Clients who return",
      note: "Retention across every completed engagement",
    },
    {
      value: "08",
      label: "Industries in focus",
      note: "Sectors we serve with dedicated playbooks",
    },
    {
      value: "100%",
      label: "In-house team",
      note: "Dedicated design & engineering, no outsourcing",
    },
  ],
};
