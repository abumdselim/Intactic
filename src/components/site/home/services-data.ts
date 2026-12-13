/**
 * Services section data (work log 90, audit P7) — extracted verbatim
 * from services.tsx for homepage:services. Tab/service icons stay in
 * the component (mapped by category key + index); pure JSON-safe here.
 *
 * hrefs (work logs 95–97, client order 2026-12-13: Design → Develop-
 * ment → AI): every row now links to its dedicated /services/<slug>
 * page — all three categories ship detail pages.
 */
export type ServiceItem = { title: string; body: string; href: string };

export type ServiceCategoryData = {
  key: string;
  label: string;
  lead: string;
  services: ServiceItem[];
};

export type ServicesSectionData = { categories: ServiceCategoryData[] };

export const SERVICES_SECTION_DATA: ServicesSectionData = {
  categories: [
    {
      key: "design",
      label: "Design",
      lead: "Strategy-led design that turns ideas into usable digital products.",
      services: [
        {
          title: "UI/UX Design",
          body: "Intuitive interfaces shaped around real users and business goals.",
          href: "/services/ui-ux-design",
        },
        {
          title: "Brand Design",
          body: "Distinct brand systems built to stay consistent across channels.",
          href: "/services/brand-design",
        },
        {
          title: "Digital Product Design",
          body: "End-to-end product design from discovery through validation.",
          href: "/services/digital-product-design",
        },
        {
          title: "Website Design",
          body: "Conversion-focused websites built around user needs and goals.",
          href: "/services/website-design",
        },
        {
          title: "Mobile App UI UX Design",
          body: "Mobile experiences designed for clarity, speed, and daily use.",
          href: "/services/mobile-app-ui-ux-design",
        },
        {
          title: "SaaS UI UX Design",
          body: "Scalable SaaS experiences that simplify complex product workflows.",
          href: "/services/saas-ui-ux-design",
        },
        {
          title: "Creative Graphics Design",
          body: "Visual assets that keep campaigns clear, cohesive, and on-brand.",
          href: "/services/creative-graphics-design",
        },
        {
          title: "Website Redesign",
          body: "Modernize dated websites with stronger UX, visuals, and flows.",
          href: "/services/website-redesign",
        },
      ],
    },
    {
      key: "development",
      label: "Development",
      lead: "Engineering that turns product strategy into scalable software.",
      services: [
        {
          title: "Mobile App Development",
          body: "Reliable mobile apps built for performance, growth, and scale.",
          href: "/services/mobile-app-development",
        },
        {
          title: "Web Development",
          body: "Fast, scalable web experiences built for modern businesses.",
          href: "/services/web-development",
        },
        {
          title: "iOS App Development",
          body: "Native iOS apps optimized for Apple devices and user standards.",
          href: "/services/ios-app-development",
        },
        {
          title: "Flutter App Development",
          body: "Cross-platform apps with consistent performance across devices.",
          href: "/services/flutter-app-development",
        },
        {
          title: "Software Development",
          body: "Custom software engineered around your workflows and goals.",
          href: "/services/software-development",
        },
        {
          title: "Webflow Development",
          body: "Responsive Webflow builds that are flexible and easy to manage.",
          href: "/services/webflow-development",
        },
        {
          title: "Shopify Development",
          body: "High-converting Shopify stores built for smooth buying journeys.",
          href: "/services/shopify-development",
        },
        {
          title: "Ecommerce Development",
          body: "Scalable online stores designed for seamless shopping flows.",
          href: "/services/ecommerce-development",
        },
      ],
    },
    {
      key: "ai",
      label: "Artificial Intelligence",
      lead: "Practical AI solutions built around real business use cases.",
      services: [
        {
          title: "Artificial Intelligence",
          body: "Intelligent solutions that improve experiences, automate tasks, and drive business value.",
          href: "/services/artificial-intelligence",
        },
        {
          title: "AI Product Development",
          body: "Take AI products from first idea to a launched, usable product.",
          href: "/services/ai-product-development",
        },
        {
          title: "AI Strategy Consulting",
          body: "Identify high-value AI opportunities and build actionable roadmaps for adoption.",
          href: "/services/ai-strategy-consulting",
        },
        {
          title: "AI Workflow Automation",
          body: "Connect your tools so routine work runs itself, end to end.",
          href: "/services/ai-workflow-automation",
        },
        {
          title: "AI Integration",
          body: "Embed AI into existing products and systems to improve functionality and efficiency.",
          href: "/services/ai-integration",
        },
        {
          title: "Enterprise AI",
          body: "Scalable AI solutions that streamline complex operations and support business growth.",
          href: "/services/enterprise-ai",
        },
      ],
    },
  ],
};
