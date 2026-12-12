/**
 * AI-excellence section data (work log 90, audit P7) — extracted
 * verbatim from ai-excellence.tsx for homepage:ai-excellence. The
 * component's reference-calibration and badge icons are untouched —
 * ONLY the four stat cards' text lives here.
 */
export type AiStatData = {
  value: string;
  label: string;
  title: string;
  text: string;
};

export type AiExcellenceSectionData = { stats: AiStatData[] };

export const AI_EXCELLENCE_SECTION_DATA: AiExcellenceSectionData = {
  stats: [
    {
      value: "70%",
      label: "/ Faster Development",
      title: "Intelligent Coding",
      text: "AI-powered code synthesis and auto-completion reduce manual effort while maintaining enterprise-grade standards.",
    },
    {
      value: "99.9%",
      label: "/ Defect-Free Releases",
      title: "Bulletproof QA",
      text: "Self-learning test suites detect bugs early, with automated fixes for flawless deployments.",
    },
    {
      value: "40%",
      label: "/ Higher Efficiency",
      title: "Peak Performance",
      text: "ML algorithms optimize resource allocation, predict scaling needs, and eliminate bottlenecks in real-time.",
    },
    {
      value: "90%",
      label: "/ Faster Deployments",
      title: "Zero-Downtime DevOps",
      text: "AI-driven CI/CD pipelines automate rollbacks and canary releases for seamless updates.",
    },
  ],
};
