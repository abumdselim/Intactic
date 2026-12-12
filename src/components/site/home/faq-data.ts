/**
 * FAQ section data (work log 90, audit P7) — extracted verbatim from
 * faq.tsx for homepage:faq.
 */
export type FaqItemData = { q: string; a: string };

export type FaqSectionData = { faqs: FaqItemData[] };

export const FAQ_SECTION_DATA: FaqSectionData = {
  faqs: [
    {
      q: "What does Intactic actually help businesses with?",
      a: "End-to-end digital products. Strategy, UX/UI design, engineering and AI development work as one team — from first sketch through production, launch and long-term support.",
    },
    {
      q: "Can you handle strategy, design and development under one roof?",
      a: "Yes — that is the operating model. Discovery, experience design, engineering and scale-and-support run as one accountable team, so nothing gets lost between disciplines and every decision stays product-led.",
    },
    {
      q: "Can you work with an existing product, or only build from scratch?",
      a: "Both. We regularly audit existing platforms, redesign critical flows, harden architecture and ship new features on live codebases — with zero-disruption release plans.",
    },
    {
      q: "What kinds of digital products does Intactic build?",
      a: "Web platforms, SaaS products, mobile apps, internal tools and AI-powered features. The common thread: production-grade engineering behind interfaces users trust.",
    },
    {
      q: "How does a project with Intactic usually start?",
      a: "With a free discovery call. We listen to your goals, review what exists today and return a clear proposal — scope, timeline, budget — before any commitment is made.",
    },
    {
      q: "How long does a typical engagement take?",
      a: "A focused first release ships in about six weeks. Larger platforms run in steady two-week iterations, each one ending in working software you can put in front of users.",
    },
    {
      q: "Can Intactic integrate AI into an existing product or workflow?",
      a: "Yes. We ship AI features that reach production — not demos: model-backed workflows, data pipelines, copilots and automation, measured against real business outcomes.",
    },
    {
      q: "Can you work alongside our in-house product or engineering team?",
      a: "Yes — embedded or parallel, whichever fits. We plug into your process, review culture and tooling, and document as we go so the work outlives the engagement.",
    },
  ],
};
