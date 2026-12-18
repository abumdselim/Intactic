/**
 * Emblem keys — the SINGLE plain-data source shared by:
 *   • the emblem registry (industries/emblems.tsx — components)
 *   • the admin emblem picker (doc-editor.tsx — the <select> options)
 *   • the server-side save validation (app/admin/actions.ts — the
 *     allow-list; a plain-data module is importable in server actions
 *     with zero React baggage)
 *
 * Industry.icon has always carried the INDUSTRY_ICONS registry keys
 * (industries/icons.tsx): the eight sector keys + the seven challenge
 * pictograms + the PixelGrid fallback. The emblem system maps the
 * eight sector keys to the 128-grid emblems and renders the GENERIC
 * drafting emblem for every other key — so any historically valid
 * value stays renderable (never broken art, F9) while the admin
 * picker offers the nine emblem choices (D10).
 */

export const EMBLEM_KEYS = [
  "edtech",
  "ecommerce",
  "legaltech",
  "pharma",
  "telecom",
  "retail",
  "software-ites",
  "startups",
  "generic",
] as const;

export type EmblemKey = (typeof EMBLEM_KEYS)[number];

export const EMBLEM_LABELS: Record<EmblemKey, string> = {
  edtech: "EdTech",
  ecommerce: "E-Commerce",
  legaltech: "Legal Tech",
  pharma: "Pharma",
  telecom: "Telecom",
  retail: "Retail",
  "software-ites": "Software & ITES",
  startups: "Startups",
  generic: "Generic (drafting sheet)",
};

/** Server-side allow-list for Industry.icon on admin saves (D10): every
    key the 24px family ever accepted, plus the emblem keys. */
export const EMBLEM_ICON_ALLOW_LIST: ReadonlySet<string> = new Set([
  ...EMBLEM_KEYS,
  "shield",
  "gauge",
  "users",
  "plug",
  "alert",
  "clock",
  "contract",
  "PixelGrid",
]);
