/**
 * About page data (work log 90, audit P8) — extracted verbatim from
 * about/page.tsx for page:about. The services list mirrors the live
 * NAV_LINKS "Services" children; edit here, the page follows.
 */
import type { OfficialPageDoc } from "./page-doc";

export const ABOUT_PAGE_DOC: OfficialPageDoc = {
  eyebrow: "About us",
  title: "Design and engineering,",
  accent: "one roof.",
  intro:
    "Intactic is a design-led software company crafting end-to-end digital products — from first sketch to production and beyond — for businesses that need one accountable team instead of five hand-offs.",
  sections: [
    {
      title: "What we do",
      paragraphs: [
        "We cover the full product cycle under one roof: strategy, design, engineering and long-term scale. The same senior team that sketches the first flows ships the production release and stays on for the growth phase — no agency-to-vendor relay, no lost context.",
      ],
      list: [
        { label: "Web & SaaS development", tagline: "Streamlined digital solutions" },
        { label: "Mobile apps", tagline: "Engaging user interaction" },
        { label: "UI/UX design systems", tagline: "Crafting intuitive experiences" },
        { label: "AI product development", tagline: "From idea to launch" },
      ],
    },
    {
      title: "How we work",
      list: [
        { label: "Discover & strategy", tagline: "De-risk before you build" },
        { label: "Experience design", tagline: "Interfaces users trust" },
        { label: "Engineering", tagline: "Production-grade software" },
        { label: "Scale & support", tagline: "Grow without rewrites" },
      ],
    },
    {
      title: "Where we are",
      paragraphs: [
        "We are based in Dhaka and Singapore and work remote-first with clients worldwide. Our working window — 10:00 AM to 12:00 AM Bangladesh Time (GMT+6), every day — is deliberately wide so that American mornings, European afternoons and Asian business hours all land inside a live conversation rather than an overnight reply.",
        "Clients rate us 4.9 out of 5 on average across 2024–2026 — a number we protect by keeping the people you meet on the first call in the work until the end.",
      ],
    },
    {
      title: "Work with us",
      paragraphs: [
        "If your business needs a product designed, engineered or scaled — start with the [contact page](/contact). One form or one email is enough; we take it from there.",
      ],
    },
  ],
};
