/**
 * Privacy Policy page data (work log 90, audit P8) — extracted verbatim
 * from privacy/page.tsx for page:privacy. Inline conventions: {email}
 * tokens render live CONTACT values; [label](href) renders links.
 */
import type { OfficialPageDoc } from "./page-doc";

export const PRIVACY_PAGE_DOC: OfficialPageDoc = {
  eyebrow: "Privacy Policy",
  title: "Your data, treated with",
  accent: "respect.",
  intro:
    "This policy explains what we collect through intactic.net, what we never do with it, and the choices you control. Last updated: December 2026.",
  sections: [
    {
      title: "What we collect",
      paragraphs: [
        "The contact form on this site does not send data to our servers. When you submit it, your browser composes an email to {email} with the details you typed — name, company, email, preferred service, budget range and project description. That email travels through your own email provider, and the content exists only in your sent folder and our inbox.",
        "We store one preference in your browser's local storage: your cookie-notice choice. No analytics identifiers, advertising trackers or third-party pixels are placed by this website. The exact entry and how to remove it is documented in the [Cookies Policy](/cookies).",
      ],
    },
    {
      title: "How we use it",
      paragraphs: [
        "Inquiry emails are read by the Intactic team to respond to your request and, if we move forward, to scope the work. We never sell, rent or share your details with third parties for marketing. We do not add you to mailing lists — if you want our updates, you have to ask for them.",
      ],
    },
    {
      title: "Retention",
      paragraphs: [
        "Correspondence stays in our mailbox for as long as our professional relationship requires. You can ask us to delete any or all of it at any time — one email to {email} is enough, and we confirm the deletion in writing.",
      ],
    },
    {
      title: "Your choices",
      paragraphs: [
        "You control the cookie preference from the notice itself — accept once and it is remembered on your device; clear your browser storage and the site will simply ask again. You may also contact us entirely outside this website: call us at {phonePrimary} or email {email} directly, skipping the form altogether.",
      ],
    },
    {
      title: "Contact",
      paragraphs: [
        "Questions about this policy: {email} · {phonePrimary} · {locations}. We answer every privacy request personally.",
      ],
    },
  ],
};
