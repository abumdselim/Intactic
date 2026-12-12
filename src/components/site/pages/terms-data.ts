/**
 * Terms & Conditions page data (work log 90, audit P8) — extracted
 * verbatim from terms/page.tsx for page:terms.
 */
import type { OfficialPageDoc } from "./page-doc";

export const TERMS_PAGE_DOC: OfficialPageDoc = {
  eyebrow: "Terms & Conditions",
  title: "Clear terms before we",
  accent: "begin.",
  intro:
    "These terms cover the use of this website and the ground rules for taking on work with Intactic Group. Project-specific agreements always take precedence over this page. Last updated: December 2026.",
  sections: [
    {
      title: "Use of this website",
      paragraphs: [
        "The content on this site — text, design, brand marks and illustrations — belongs to Intactic Group and may not be reused commercially without written permission. You may share links to our pages freely; you may not scrape, mirror or misrepresent them.",
      ],
    },
    {
      title: "Inquiries and proposals",
      paragraphs: [
        "Sending an inquiry (form, email or phone) does not by itself create a contract. Every engagement starts with a written proposal that states the scope, timeline and price. If anything on this site looks like an offer, it is an invitation to talk, not a binding one.",
      ],
    },
    {
      title: "Engagements",
      paragraphs: [
        "Client work runs on the signed proposal and its terms: agreed scope, milestone schedule and payment plan. Changes to scope are handled openly — a short written change note before the work happens, never a surprise invoice after it.",
        "Both sides keep each other's confidential information confidential, during the engagement and after it ends. Client material is used only to deliver the client's project.",
      ],
    },
    {
      title: "Intellectual property",
      paragraphs: [
        "On payment of the agreed milestones, the deliverables produced for a client become that client's property. We keep the right to show the work in our portfolio unless the client asks otherwise in writing — and internal tooling, reusable components and know-how developed along the way remain ours.",
      ],
    },
    {
      title: "Liability",
      paragraphs: [
        "The website is provided as-is: we keep it accurate and current, but figures and availability shown here are informative, not contractual. For engagements, our liability is defined in the signed proposal — neither side carries the other's indirect or consequential losses.",
      ],
    },
    {
      title: "Governing law and contact",
      paragraphs: [
        "These terms are governed by the laws of Bangladesh, where Intactic Group is headquartered. Disputes are resolved first by conversation — most end there — and otherwise in the courts of Dhaka. Questions: {email} · {phonePrimary} · {locations}.",
      ],
    },
  ],
};
