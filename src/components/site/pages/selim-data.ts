/**
 * Founder (selim) page data (work log 90, audit P8) — the editable copy
 * of selim/page.tsx for page:selim. The portrait block, the Person
 * JSON-LD and the closing band stay code-owned; THIS module carries the
 * words. Story paragraphs support [label](href) links.
 */
import type { OfficialPageDoc } from "./page-doc";

export type SelimPageDoc = OfficialPageDoc & {
  /** The portrait card's caption. */
  portraitCaption: string;
  /** The founder story paragraphs beside the portrait. */
  story: string[];
  /** The closing band. */
  closing: { title: string; accent: string; body: string; cta: string };
};

export const SELIM_PAGE_DOC: SelimPageDoc = {
  eyebrow: "The founder",
  title: "Abu Md. Selim,",
  accent: "the visionary lead.",
  intro:
    "Founder of Intactic. He leads the team that designs, engineers and operates everything the company puts its name on — one accountable roof over strategy, design, engineering and AI, from first sketch to production and beyond.",
  sections: [
    {
      title: "What he leads",
      paragraphs: [
        "He keeps the portfolio and the client work on one stack and one standard — nothing outsourced, nothing handed off. The current state of that standard:",
      ],
      stats: [
        { value: "04", label: "Live products" },
        { value: "98%", label: "Clients return" },
        { value: "05", label: "Industries in focus" },
        { value: "100%", label: "In-house team" },
      ],
    },
    {
      title: "How he works",
      list: [
        {
          label: "One roof, one team",
          tagline:
            "No agency-to-vendor relay — the people you meet on the first call stay in the work until the end.",
        },
        {
          label: "Design-led, engineering-grade",
          tagline:
            "Every product starts at the sketch and ships as production-grade software — calm, deliberate, built to last.",
        },
        {
          label: "Honest numbers",
          tagline:
            "The company is new and says so: no invented experience, no borrowed metrics — the evidence is what runs in production.",
        },
        {
          label: "Built, then operated",
          tagline:
            "Intactic doesn't just deliver; it runs what it builds. Every product in the portfolio is live and maintained in-house.",
        },
      ],
    },
  ],
  portraitCaption: "Abu Md. Selim — Founder, Intactic Group",
  story: [
    "Selim founded Intactic on a simple conviction: a business shouldn't need five vendors to ship one product. Strategy, design, engineering and AI sit under one accountable roof — the same senior team that sketches the first flow carries the work through the production release and the growth phase.",
    "Under his lead the company designs, builds and operates its own portfolio — four live products, headlined by [Shamlai](/products/shamlai), the AI shop-management flagship running real stores today — alongside client engagements in the industries Intactic knows best.",
    "The standard he holds the team to is one you can verify: real products in production, a 100% in-house team from first call to final release, and only numbers the company can stand behind — like the 98% of clients who return for the next build.",
  ],
  closing: {
    title: "Meet the team he",
    accent: "leads.",
    body: "One form or one email is enough — it reaches the same senior team Selim leads, and it takes it from there.",
    cta: "Start a conversation",
  },
};
