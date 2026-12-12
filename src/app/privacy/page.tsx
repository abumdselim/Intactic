import type { Metadata } from "next";
import { finalizeMetadata } from "@/lib/seo";
import { OfficialPage, OfficialSection } from "@/components/site/official/page-shell";
import { CONTACT } from "@/components/site/header/nav-data";

/** Server mode (SiteControl, 2026-12-03): renders per request so the
    footer/contact settings follow the admin panel live. */
export const dynamic = "force-dynamic";

export const metadata: Metadata = finalizeMetadata({
  title: "Privacy Policy",
  alternates: { canonical: "/privacy" },
  description:
    "How Intactic handles the data you share through this website: the contact form, the cookie preference, and the principles we hold ourselves to.",
});

/** Privacy Policy — describes exactly what this site actually does:
    a mailto-composed inquiry form and one localStorage cookie preference. */
export default function PrivacyPage() {
  return (
    <OfficialPage
      eyebrow="Privacy Policy"
      title="Your data, treated with"
      accent="respect."
      intro="This policy explains what we collect through intactic.net, what we never do with it, and the choices you control. Last updated: December 2026."
    >
      <OfficialSection title="What we collect">
        <p>
          The contact form on this site does not send data to our servers.
          When you submit it, your browser composes an email to{" "}
          {CONTACT.email} with the details you typed — name, company, email,
          preferred service, budget range and project description. That email
          travels through your own email provider, and the content exists
          only in your sent folder and our inbox.
        </p>
        <p>
          We store one preference in your browser&apos;s local storage: your
          cookie-notice choice. No analytics identifiers, advertising
          trackers or third-party pixels are placed by this website. The
          exact entry and how to remove it is documented in the{" "}
          <a href="/cookies" className="text-navy underline decoration-navy/30 underline-offset-[3px] transition-colors hover:decoration-orange-brand">
            Cookies Policy
          </a>
          .
        </p>
      </OfficialSection>

      <OfficialSection title="How we use it">
        <p>
          Inquiry emails are read by the Intactic team to respond to your
          request and, if we move forward, to scope the work. We never sell,
          rent or share your details with third parties for marketing. We do
          not add you to mailing lists — if you want our updates, you have to
          ask for them.
        </p>
      </OfficialSection>

      <OfficialSection title="Retention">
        <p>
          Correspondence stays in our mailbox for as long as our professional
          relationship requires. You can ask us to delete any or all of it at
          any time — one email to {CONTACT.email} is enough, and we confirm
          the deletion in writing.
        </p>
      </OfficialSection>

      <OfficialSection title="Your choices">
        <p>
          You control the cookie preference from the notice itself — accept
          once and it is remembered on your device; clear your browser
          storage and the site will simply ask again. You may also contact us
          entirely outside this website: call us at {CONTACT.phonePrimary} or
          email {CONTACT.email} directly, skipping the form altogether.
        </p>
      </OfficialSection>

      <OfficialSection title="Contact">
        <p>
          Questions about this policy: {CONTACT.email} · {CONTACT.phonePrimary}{" "}
          · {CONTACT.locations}. We answer every privacy request personally.
        </p>
      </OfficialSection>
    </OfficialPage>
  );
}
