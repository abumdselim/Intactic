/**
 * Cookies Policy page data (work log 90, audit P8) — extracted verbatim
 * from cookies/page.tsx for page:cookies. `backticks` render as the
 * inline code chip.
 */
import type { OfficialPageDoc } from "./page-doc";

export const COOKIES_PAGE_DOC: OfficialPageDoc = {
  eyebrow: "Cookies Policy",
  title: "Cookies, kept",
  accent: "minimal.",
  intro:
    "This policy lists everything intactic.net stores in your browser — it is a short list. Last updated: December 2026.",
  sections: [
    {
      title: "The one thing we store",
      paragraphs: [
        "When you click **Accept** on the cookie notice, your browser saves a single entry in its local storage on our behalf: `intactic-cookie-consent` with the value `accepted`. Its only purpose is to remember your choice so the notice does not appear again on your next visit.",
        "This entry lives on your device, never leaves it, and is not sent to us or to anyone else — the site has no way of reading it from our side. It is technically local storage rather than a classic cookie, but it is the closest thing to one on this site, so we treat it with the same transparency.",
      ],
    },
    {
      title: "What we do not use",
      paragraphs: [
        "This website sets no analytics cookies, no advertising or retargeting cookies, no session or login cookies, and no third-party pixels or trackers of any kind. Fonts are served from our own domain, so even typography does not trigger a request to an external font service.",
      ],
    },
    {
      title: "Changing your choice",
      paragraphs: [
        "Clearing this site's data in your browser (site settings → clear local storage for intactic.net) removes the stored preference, and the notice will simply ask again on your next visit. You can also browse in a private window — nothing is stored after it closes.",
      ],
    },
    {
      title: "Related pages",
      paragraphs: [
        "How we handle the data you share through the contact form is covered in the [Privacy Policy](/privacy). The ground rules for using this website are in the [Terms & Conditions](/terms).",
      ],
    },
    {
      title: "Contact",
      paragraphs: [
        "Questions about this policy: {email} · {phonePrimary} · {locations}. We answer every request personally.",
      ],
    },
  ],
};
