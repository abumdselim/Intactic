import {
  getShamlai,
  getAinangon,
  getPdfingpro,
  getPharmasys,
  getProductsIndex,
  getCaseStudiesIndex,
  getCaseStudy,
} from "@/lib/content";
import { getDb } from "@/lib/db";
import { getHomepageSection, getPageDoc } from "@/lib/content";
import {
  CHATTA_METRO_CASE,
  SHAMLAI_CASE,
  AINANGON_CASE,
} from "@/components/site/case-studies/data";

/**
 * The content registry — the single source of truth for WHAT the admin
 * panel can edit (work log 90, audit P4). Every admin manager/editor
 * route renders from this list instead of hard-coding readers, so new
 * editable documents are one entry — not a new route.
 *
 *   kind        — the manager section the entry belongs to
 *   docKey      — the ContentDoc key the entry saves under
 *   title       — human label in the admin UI
 *   publicPath  — the live page (View live links)
 *   reader      — the DB-first/code-fallback reader for the CURRENT
 *                 effective data (same contract as every public page)
 */

export type AdminContentKind =
  | "product"
  | "industry"
  | "case-study"
  | "homepage-section"
  | "page";

export type AdminDocEntry = {
  kind: AdminContentKind;
  docKey: string;
  title: string;
  publicPath: string;
  reader: () => Promise<unknown>;
  /** Legal pages: hiding them 404s a required page — the manager warns. */
  legal?: boolean;
};

/* ── Products ─────────────────────────────────────────────────── */

export const PRODUCT_ENTRIES: AdminDocEntry[] = [
  {
    kind: "product",
    docKey: "product:shamlai",
    title: "Shamlai",
    publicPath: "/products/shamlai",
    reader: getShamlai,
  },
  {
    kind: "product",
    docKey: "product:ainangon",
    title: "Ainangon",
    publicPath: "/products/ainangon",
    reader: getAinangon,
  },
  {
    kind: "product",
    docKey: "product:pdfingpro",
    title: "Pdfing Pro",
    publicPath: "/products/pdfingpro",
    reader: getPdfingpro,
  },
  {
    kind: "product",
    docKey: "product:pharmasys",
    title: "Pharmasys",
    publicPath: "/products/pharmasys",
    reader: getPharmasys,
  },
  {
    kind: "product",
    docKey: "products_index",
    title: "Products overview",
    publicPath: "/products",
    reader: getProductsIndex,
  },
];

/* ── Case studies ─────────────────────────────────────────────── */

export const CASE_STUDY_ENTRIES: AdminDocEntry[] = [
  {
    kind: "case-study",
    docKey: "case_studies_index",
    title: "Case studies overview",
    publicPath: "/case-studies",
    reader: getCaseStudiesIndex,
  },
  {
    kind: "case-study",
    docKey: "case_study:chattametro",
    title: "Chattametro",
    publicPath: "/case-studies/chattametro",
    reader: () => getCaseStudy("chattametro"),
  },
  {
    kind: "case-study",
    docKey: "case_study:shamlai",
    title: "Shamlai",
    publicPath: "/case-studies/shamlai",
    reader: () => getCaseStudy("shamlai"),
  },
  {
    kind: "case-study",
    docKey: "case_study:ainangon",
    title: "Ainangon",
    publicPath: "/case-studies/ainangon",
    reader: () => getCaseStudy("ainangon"),
  },
];

/** Code fallback used when a NEW case study needs a blank template. */
export const CASE_STUDY_TEMPLATE_SOURCE = CHATTA_METRO_CASE;

/** Code fallback used when a NEW industry needs a blank template. */
export { INDUSTRIES as INDUSTRY_TEMPLATE_SOURCE } from "@/components/site/industries/data";

/**
 * Raw row read for the ADMIN EDITOR only (ignores `published`) — a
 * freshly created, not-yet-published document must still open in its
 * editor. Public readers never use this: unpublished means invisible
 * on the site.
 */
export async function readDocRaw(docKey: string): Promise<unknown | null> {
  const db = getDb();
  try {
    const row = await db.contentDoc.findUnique({ where: { key: docKey } });
    if (!row) return null;
    return JSON.parse(row.dataJson);
  } catch {
    return null;
  }
}

/* ── Homepage sections (work log 90, audit P7) ───────────────── */

const HOMEPAGE_SECTIONS: { key: string; title: string }[] = [
  { key: "hero", title: "Hero" },
  { key: "capabilities", title: "Capabilities" },
  { key: "services", title: "Services" },
  { key: "ai-excellence", title: "AI Excellence" },
  { key: "our-process", title: "Our Process" },
  { key: "flagship-products", title: "Flagship Products" },
  { key: "home-case-studies", title: "Case Studies (home strip)" },
  { key: "work-together", title: "Work Together" },
  { key: "faq", title: "FAQ" },
];

export const HOMEPAGE_SECTION_ENTRIES: AdminDocEntry[] = HOMEPAGE_SECTIONS.map(
  (s) => ({
    kind: "homepage-section" as const,
    docKey: `homepage:${s.key}`,
    title: s.title,
    publicPath: "/",
    reader: () => getHomepageSection(s.key),
  })
);

/* ── Static pages (work log 90, audit P8) ────────────────────── */

const STATIC_PAGES: { key: string; title: string; path: string; legal?: boolean }[] = [
  { key: "about", title: "About us", path: "/about" },
  { key: "selim", title: "Founder (Selim)", path: "/selim" },
  { key: "contact", title: "Contact (copy)", path: "/contact" },
  { key: "privacy", title: "Privacy Policy", path: "/privacy", legal: true },
  { key: "terms", title: "Terms & Conditions", path: "/terms", legal: true },
  { key: "cookies", title: "Cookies Policy", path: "/cookies", legal: true },
];

export const PAGE_ENTRIES: AdminDocEntry[] = STATIC_PAGES.map((p) => ({
  kind: "page" as const,
  docKey: `page:${p.key}`,
  title: p.title,
  publicPath: p.path,
  legal: p.legal,
  reader: () => getPageDoc(p.key),
}));

/** All registry entries (managers merge the lists they need). */
export const ALL_ENTRIES: AdminDocEntry[] = [
  ...PRODUCT_ENTRIES,
  ...CASE_STUDY_ENTRIES,
  ...HOMEPAGE_SECTION_ENTRIES,
  ...PAGE_ENTRIES,
];

/** Look up an entry by its exact ContentDoc key. */
export function findEntry(docKey: string): AdminDocEntry | undefined {
  return ALL_ENTRIES.find((e) => e.docKey === docKey);
}

/**
 * blankLike — walk any JSON value and produce a same-shaped skeleton
 * ("" / 0 / false / [] / {}). Used when the admin creates a NEW case
 * study or industry: the template keeps the code document's exact
 * structure so DocEditor shows every field to fill in.
 */
export function blankLike(v: unknown): unknown {
  if (typeof v === "string") return "";
  if (typeof v === "number") return 0;
  if (typeof v === "boolean") return false;
  if (Array.isArray(v)) {
    // keep ONE blank row of the element shape (if object) so the
    // editor renders the row template; empty arrays render no fields.
    if (v.length && typeof v[0] === "object" && v[0] !== null) {
      return [blankLike(v[0])];
    }
    return [];
  }
  if (typeof v === "object" && v !== null) {
    const out: Record<string, unknown> = {};
    for (const [k, val] of Object.entries(v)) out[k] = blankLike(val);
    return out;
  }
  return null;
}

/** The editor route uses `key` without the prefix (e.g. "shamlai"). */
export function findProductEntry(key: string): AdminDocEntry | undefined {
  return PRODUCT_ENTRIES.find(
    (e) => e.docKey === `product:${key}` || e.docKey === key
  );
}

export function findCaseStudyEntry(key: string): AdminDocEntry | undefined {
  return CASE_STUDY_ENTRIES.find(
    (e) => e.docKey === `case_study:${key}` || e.docKey === key
  );
}

export function findHomepageSectionEntry(
  key: string
): AdminDocEntry | undefined {
  return HOMEPAGE_SECTION_ENTRIES.find(
    (e) => e.docKey === `homepage:${key}` || e.docKey === key
  );
}

export function findPageEntry(key: string): AdminDocEntry | undefined {
  return PAGE_ENTRIES.find(
    (e) => e.docKey === `page:${key}` || e.docKey === key
  );
}
