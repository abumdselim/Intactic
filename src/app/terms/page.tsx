import type { Metadata } from "next";
import { finalizeMetadata } from "@/lib/seo";
import { OfficialPage, OfficialSection } from "@/components/site/official/page-shell";
import { CONTACT } from "@/components/site/header/nav-data";

/** Server mode (SiteControl, 2026-12-03): renders per request so the
    footer/contact settings follow the admin panel live. */
export const dynamic = "force-dynamic";

export const metadata: Metadata = finalizeMetadata({
  title: "Terms & Conditions",
  alternates: { canonical: "/terms" },
  description:
    "The terms that govern the use of intactic.net and the basis on which Intactic Group takes on client work.",
});

/** Terms & Conditions — plain-language corporate terms for the website
    and for engagements; no invented legal references. */
export default function TermsPage() {
  return (
    <OfficialPage
      eyebrow="Terms & Conditions"
      title="Clear terms before we"
      accent="begin."
      intro="These terms cover the use of this website and the ground rules for taking on work with Intactic Group. Project-specific agreements always take precedence over this page. Last updated: December 2026."
    >
      <OfficialSection title="Use of this website">
        <p>
          The content on this site — text, design, brand marks and
          illustrations — belongs to Intactic Group and may not be reused
          commercially without written permission. You may share links to our
          pages freely; you may not scrape, mirror or misrepresent them.
        </p>
      </OfficialSection>

      <OfficialSection title="Inquiries and proposals">
        <p>
          Sending an inquiry (form, email or phone) does not by itself create
          a contract. Every engagement starts with a written proposal that
          states the scope, timeline and price. If anything on this site
          looks like an offer, it is an invitation to talk, not a binding
          one.
        </p>
      </OfficialSection>

      <OfficialSection title="Engagements">
        <p>
          Client work runs on the signed proposal and its terms: agreed
          scope, milestone schedule and payment plan. Changes to scope are
          handled openly — a short written change note before the work
          happens, never a surprise invoice after it.
        </p>
        <p>
          Both sides keep each other&apos;s confidential information
          confidential, during the engagement and after it ends. Client
          material is used only to deliver the client&apos;s project.
        </p>
      </OfficialSection>

      <OfficialSection title="Intellectual property">
        <p>
          On payment of the agreed milestones, the deliverables produced for
          a client become that client&apos;s property. We keep the right to
          show the work in our portfolio unless the client asks otherwise in
          writing — and internal tooling, reusable components and know-how
          developed along the way remain ours.
        </p>
      </OfficialSection>

      <OfficialSection title="Liability">
        <p>
          The website is provided as-is: we keep it accurate and current, but
          figures and availability shown here are informative, not
          contractual. For engagements, our liability is defined in the
          signed proposal — neither side carries the other&apos;s indirect
          or consequential losses.
        </p>
      </OfficialSection>

      <OfficialSection title="Governing law and contact">
        <p>
          These terms are governed by the laws of Bangladesh, where Intactic
          Group is headquartered. Disputes are resolved first by
          conversation — most end there — and otherwise in the courts of
          Dhaka. Questions: {CONTACT.email} · {CONTACT.phonePrimary} ·{" "}
          {CONTACT.locations}.
        </p>
      </OfficialSection>
    </OfficialPage>
  );
}
