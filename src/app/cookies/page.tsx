import type { Metadata } from "next";
import { finalizeMetadata } from "@/lib/seo";
import { OfficialPage, OfficialSection } from "@/components/site/official/page-shell";
import { CONTACT } from "@/components/site/header/nav-data";

/** Server mode (SiteControl, 2026-12-03): renders per request so the
    footer/contact settings follow the admin panel live. */
export const dynamic = "force-dynamic";

export const metadata: Metadata = finalizeMetadata({
  title: "Cookies Policy",
  alternates: { canonical: "/cookies" },
  description:
    "Exactly what this website stores on your device: one cookie-consent preference in local storage. No analytics, no advertising cookies, no third-party trackers — in plain language.",
});

/** Cookies Policy — describes exactly what this site actually does: ONE
    localStorage preference (the cookie-notice choice) and nothing else.
    Linked from the cookie notice shown to new visitors (client request,
    2026-12-03) and from the footer Company column. */
export default function CookiesPage() {
  return (
    <OfficialPage
      eyebrow="Cookies Policy"
      title="Cookies, kept"
      accent="minimal."
      intro="This policy lists everything intactic.net stores in your browser — it is a short list. Last updated: December 2026."
    >
      <OfficialSection title="The one thing we store">
        <p>
          When you click <span className="font-medium text-ink">Accept</span>{" "}
          on the cookie notice, your browser saves a single entry in its local
          storage on our behalf:{" "}
          <code className="rounded-md bg-navy/[0.07] px-1.5 py-0.5 font-medium text-navy">intactic-cookie-consent</code>{" "}
          with the value{" "}
          <code className="rounded-md bg-navy/[0.07] px-1.5 py-0.5 font-medium text-navy">accepted</code>. Its only purpose is to
          remember your choice so the notice does not appear again on your
          next visit.
        </p>
        <p>
          This entry lives on your device, never leaves it, and is not sent to
          us or to anyone else — the site has no way of reading it from our
          side. It is technically local storage rather than a classic cookie,
          but it is the closest thing to one on this site, so we treat it with
          the same transparency.
        </p>
      </OfficialSection>

      <OfficialSection title="What we do not use">
        <p>
          This website sets no analytics cookies, no advertising or
          retargeting cookies, no session or login cookies, and no third-party
          pixels or trackers of any kind. Fonts are served from our own domain,
          so even typography does not trigger a request to an external font
          service.
        </p>
      </OfficialSection>

      <OfficialSection title="Changing your choice">
        <p>
          Clearing this site&apos;s data in your browser (site settings →
          clear local storage for intactic.net) removes the stored preference,
          and the notice will simply ask again on your next visit. You can also
          browse in a private window — nothing is stored after it closes.
        </p>
      </OfficialSection>

      <OfficialSection title="Related pages">
        <p>
          How we handle the data you share through the contact form is covered
          in the{" "}
          <a href="/privacy" className="text-navy underline decoration-navy/30 underline-offset-[3px] transition-colors hover:decoration-orange-brand">
            Privacy Policy
          </a>
          . The ground rules for using this website are in the{" "}
          <a href="/terms" className="text-navy underline decoration-navy/30 underline-offset-[3px] transition-colors hover:decoration-orange-brand">
            Terms &amp; Conditions
          </a>
          .
        </p>
      </OfficialSection>

      <OfficialSection title="Contact">
        <p>
          Questions about this policy: {CONTACT.email} · {CONTACT.phonePrimary}{" "}
          · {CONTACT.locations}. We answer every request personally.
        </p>
      </OfficialSection>
    </OfficialPage>
  );
}
