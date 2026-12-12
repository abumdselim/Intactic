/**
 * Contact page data (work log 90, audit P8) — the page's editable COPY
 * for page:contact. The form, direct lines (email/phones/locations) and
 * availability board stay Settings/SettingsDefault-driven — this doc
 * never touches them.
 */
export type ContactPageDoc = {
  eyebrow: string;
  title: string;
  accent: string;
  intro: string;
  workingHours: string;
  workingHoursNote: string;
  replyNote: string;
  closing: { title: string; accent: string; body: string; ctaPrefix: string };
};

export const CONTACT_PAGE_DOC: ContactPageDoc = {
  eyebrow: "Contact",
  title: "Let's start the",
  accent: "conversation.",
  intro:
    "Tell us where your business is headed — we'll bring the design and engineering to get it there. One form, one email or one call: every path reaches the same senior team.",
  workingHours: "10:00 AM – 12:00 AM",
  workingHoursNote: "GMT+6, daily",
  replyNote:
    "We reply to every inquiry — the more context you share, the sharper our first response.",
  closing: {
    title: "Ready when",
    accent: "you are.",
    body: "Book no slots, fill no funnels — a single email starts the project conversation.",
    ctaPrefix: "Write to",
  },
};
