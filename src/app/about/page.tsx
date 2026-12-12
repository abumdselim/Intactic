import type { Metadata } from "next";
import { finalizeMetadata } from "@/lib/seo";
import { OfficialPage, OfficialSection } from "@/components/site/official/page-shell";
import { NAV_LINKS } from "@/components/site/header/nav-data";

/** The "How we work" list — inlined (2026-12-08) so this page no longer
    depends on the retired "Capabilities" nav entry (client-marked
    screenshot removed it from the menus); the copy is unchanged. */
const HOW_WE_WORK = [
  { label: "Discover & strategy", tagline: "De-risk before you build" },
  { label: "Experience design", tagline: "Interfaces users trust" },
  { label: "Engineering", tagline: "Production-grade software" },
  { label: "Scale & support", tagline: "Grow without rewrites" },
];

/** Server mode (SiteControl, 2026-12-03): renders per request so the
    footer/contact settings follow the admin panel live. */
export const dynamic = "force-dynamic";

export const metadata: Metadata = finalizeMetadata({
  title: "About us",
  alternates: { canonical: "/about" },
  description:
    "Intactic is a design-led software company working from Dhaka and Singapore — design, engineering and scale under one roof, for businesses worldwide.",
});

/** About us — only facts the site already states; nothing invented. */
export default function AboutPage() {
  const services = NAV_LINKS.find((l) => l.label === "Services")!.children;
  const capabilities = HOW_WE_WORK;

  return (
    <OfficialPage
      eyebrow="About us"
      title="Design and engineering,"
      accent="one roof."
      intro="Intactic is a design-led software company crafting end-to-end digital products — from first sketch to production and beyond — for businesses that need one accountable team instead of five hand-offs."
    >
      <OfficialSection title="What we do">
        <p>
          We cover the full product cycle under one roof: strategy, design,
          engineering and long-term scale. The same senior team that sketches
          the first flows ships the production release and stays on for the
          growth phase — no agency-to-vendor relay, no lost context.
        </p>
        <ul className="mt-2 grid gap-2 sm:grid-cols-2">
          {services.map((s) => (
            <li key={s.label} className="flex items-start gap-3">
              <span className="bg-orange-brand mt-2 h-px w-4 shrink-0" aria-hidden="true" />
              <span>
                <span className="font-medium text-ink">{s.label}</span>
                <span className="block text-sm text-ink/60">
                  {s.tagline}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </OfficialSection>

      <OfficialSection title="How we work">
        <ul className="flex flex-col gap-2">
          {capabilities.map((c) => (
            <li key={c.label} className="flex items-start gap-3">
              <span className="bg-orange-brand mt-2 h-px w-4 shrink-0" aria-hidden="true" />
              <span>
                <span className="font-medium text-ink">{c.label}</span>
                <span className="block text-sm text-ink/60">
                  {c.tagline}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </OfficialSection>

      <OfficialSection title="Where we are">
        <p>
          We are based in Dhaka and Singapore and work remote-first with
          clients worldwide. Our working window — 10:00 AM to 12:00 AM
          Bangladesh Time (GMT+6), every day — is deliberately wide so that
          American mornings, European afternoons and Asian business hours all
          land inside a live conversation rather than an overnight reply.
        </p>
        <p>
          Clients rate us 4.9 out of 5 on average across 2024–2026 — a number
          we protect by keeping the people you meet on the first call in the
          work until the end.
        </p>
      </OfficialSection>

      <OfficialSection title="Work with us">
        <p>
          If your business needs a product designed, engineered or scaled —
          start with the{" "}
          <a href="/contact" className="text-navy underline decoration-navy/30 underline-offset-[3px] transition-colors hover:decoration-orange-brand">
            contact page
          </a>
          . One form or one email is enough; we take it from there.
        </p>
      </OfficialSection>
    </OfficialPage>
  );
}
