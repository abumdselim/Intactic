/**
 * Home case-studies strip data (work log 90, audit P7) — extracted
 * verbatim from home-case-studies.tsx for homepage:home-case-studies.
 * Image paths are plain strings (P10 upgrades them to upload fields).
 */
export type CaseStoryData = {
  category: string;
  title: string;
  description: string;
  tileImage: string;
  tileAlt: string;
  tileFit: string;
  image: string;
  imageAlt: string;
  href: string;
  stats: { value: string; label: string }[];
};

export type HomeCasesSectionData = { cases: CaseStoryData[] };

export const HOME_CASES_SECTION_DATA: HomeCasesSectionData = {
  cases: [
    {
      category: "E-commerce, Multivendor",
      title: "Chatta Metro — hyper-local multivendor e-commerce for Chattogram",
      description:
        "A 25-page multivendor commerce platform: vendor onboarding at 0% commission, one reusable storefront template for every seller, edge delivery on Cloudflare Workers, and a serverless Postgres backbone with automated weekly backups.",
      tileImage: "/case-studies/chattametro/logo-home.png",
      tileAlt: "Chatta Metro",
      tileFit: "cover",
      image: "/case-studies/chattametro/logo-home.png",
      imageAlt: "Chatta Metro brand artwork",
      href: "/case-studies/chattametro",
      stats: [
        { value: "0%", label: "seller commission — the onboarding promise" },
        { value: "24h", label: "doorstep delivery promise across Chattogram" },
      ],
    },
    {
      category: "POS, SaaS",
      title: "Shamlai — the offline-first Bengali POS that never loses the খাতা",
      description:
        "A shop-management SaaS for Bangladesh's small and medium stores: POS sales, বাকির-খাতা, inventory and reports — all in Bengali, all running without internet. One atomic 7-table transaction per sale, AI that answers from the shop's own data.",
      tileImage: "/products/shamlai/shamlai-logo.png",
      tileAlt: "Shamlai",
      tileFit: "cover",
      image: "/products/shamlai/landing.webp",
      imageAlt: "Shamlai app landing screen",
      href: "/case-studies/shamlai",
      stats: [
        { value: "7", label: "tables in one atomic sale transaction" },
        { value: "100%", label: "Bengali UI — টাকা-পয়শায়, ঢাকা-ঘড়িতে" },
      ],
    },
    {
      category: "LegalTech, Legal AI",
      title:
        "Ainangon — Bangladesh's first AI-driven chamber management and Legal AI",
      description:
        "The complete digital command centre for Bangladesh's chambers and courts: 1,687 laws and 7,016 Supreme Court judgments in one corpus, an AI judgment synthesizer, statute-true calculators and a full law library in Bangla and English.",
      tileImage: "/products/ainangon/app-cases.png",
      tileAlt: "Ainangon",
      tileFit: "contain",
      image: "/products/ainangon/app-dashboard.png",
      imageAlt: "Ainangon dashboard screen",
      href: "/case-studies/ainangon",
      stats: [
        { value: "1,687", label: "laws in the corpus" },
        { value: "7,016", label: "Supreme Court judgments" },
      ],
    },
  ],
};
