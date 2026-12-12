import { getDb } from "@/lib/db";
import { INDUSTRIES, type Industry } from "@/components/site/industries/data";
import { PRODUCTS_PAGE, type ProductsPageData } from "@/components/site/products/data";
import { SHAMLAI_PRODUCT } from "@/components/site/products/shamlai-data";
import { AINANGON_PRODUCT } from "@/components/site/products/ainangon-data";
import { PDFINGPRO_PRODUCT } from "@/components/site/products/pdfingpro-data";
import { PHARMASYS_PRODUCT } from "@/components/site/products/pharmasys-data";
import {
  CASE_STUDIES_PAGE,
  CHATTA_METRO_CASE,
  SHAMLAI_CASE,
  AINANGON_CASE,
} from "@/components/site/case-studies/data";
import { CONTACT } from "@/components/site/header/nav-data";

/**
 * Content readers — the git-independent LIVE pipeline (client request,
 * 2026-12-03: admin panel changes must hit the public site instantly,
 * never through a commit/redeploy).
 *
 * RULE: DB FIRST, CODE AS THE SAFETY NET.
 *   • A ContentDoc row (full JSON document) OVERRIDES the code data file.
 *   • A missing/corrupt row silently falls back to the code data — an
 *     empty database or a bad save can never take the site down.
 *   • Public pages are force-dynamic, so every request renders the
 *     current DB state: admin save → next visitor sees it. Instant.
 */

/* ── Industries ──────────────────────────────────────────────── */

export async function getIndustries(): Promise<Industry[]> {
  const db = getDb();
  try {
    const rows = await db.contentDoc.findMany({
      where: { key: { startsWith: "industry:" } },
    });
    if (!rows.length) return INDUSTRIES;
    const overridden = new Map(
      rows.map((r) => [r.key.slice("industry:".length), r])
    );
    const base = INDUSTRIES.map((b) => {
      const row = overridden.get(b.slug);
      // no DB doc → serve the CODE data (audit fix, 2026-12-03: returning
      // null here silently dropped the industry from the site the moment
      // its row was reset — the fallback contract is DB-first, never
      // DB-only)
      if (!row) return b;
      overridden.delete(b.slug);
      if (!row.published) return null; // explicitly hidden in the admin
      try {
        return JSON.parse(row.dataJson) as Industry;
      } catch {
        return b; // corrupt row → code fallback, site stays up
      }
    }).filter((i): i is Industry => i !== null);
    // industries created in the admin (no code counterpart), in doc order
    for (const row of rows) {
      const slug = row.key.slice("industry:".length);
      if (overridden.has(slug) && row.published) {
        try {
          base.push(JSON.parse(row.dataJson) as Industry);
        } catch {
          /* skip corrupt */
        }
      }
    }
    return base;
  } catch {
    return INDUSTRIES; // DB unreachable → code data, site stays up
  }
}

export async function getIndustry(slug: string): Promise<Industry | null> {
  const db = getDb();
  try {
    const row = await db.contentDoc.findUnique({
      where: { key: `industry:${slug}` },
    });
    if (row && row.published) {
      try {
        return JSON.parse(row.dataJson) as Industry;
      } catch {
        /* fall through to code */
      }
    }
    if (row && !row.published) return null; // unpublished = hidden
  } catch {
    /* fall through to code */
  }
  return INDUSTRIES.find((i) => i.slug === slug) ?? null;
}

/* ── Products ────────────────────────────────────────────────── */

export async function getProductsIndex(): Promise<ProductsPageData> {
  const db = getDb();
  try {
    const row = await db.contentDoc.findUnique({
      where: { key: "products_index" },
    });
    if (row?.published) return JSON.parse(row.dataJson) as ProductsPageData;
  } catch {
    /* fall through */
  }
  return PRODUCTS_PAGE;
}

export async function getShamlai() {
  const db = getDb();
  try {
    const row = await db.contentDoc.findUnique({
      where: { key: "product:shamlai" },
    });
    if (row?.published) return JSON.parse(row.dataJson);
  } catch {
    /* fall through */
  }
  return SHAMLAI_PRODUCT;
}

export async function getAinangon() {
  const db = getDb();
  try {
    const row = await db.contentDoc.findUnique({
      where: { key: "product:ainangon" },
    });
    if (row?.published) return JSON.parse(row.dataJson);
  } catch {
    /* fall through */
  }
  return AINANGON_PRODUCT;
}

export async function getPdfingpro() {
  const db = getDb();
  try {
    const row = await db.contentDoc.findUnique({
      where: { key: "product:pdfingpro" },
    });
    if (row?.published) return JSON.parse(row.dataJson);
  } catch {
    /* fall through */
  }
  return PDFINGPRO_PRODUCT;
}

export async function getPharmasys() {
  const db = getDb();
  try {
    const row = await db.contentDoc.findUnique({
      where: { key: "product:pharmasys" },
    });
    if (row?.published) return JSON.parse(row.dataJson);
  } catch {
    /* fall through */
  }
  return PHARMASYS_PRODUCT;
}

/* ── Case studies ────────────────────────────────────────────── */

export async function getCaseStudiesIndex() {
  const db = getDb();
  try {
    const row = await db.contentDoc.findUnique({
      where: { key: "case_studies_index" },
    });
    if (row?.published) return JSON.parse(row.dataJson);
  } catch {
    /* fall through */
  }
  return CASE_STUDIES_PAGE;
}

export async function getCaseStudy(slug: string) {
  const db = getDb();
  try {
    const row = await db.contentDoc.findUnique({
      where: { key: `case_study:${slug}` },
    });
    if (row?.published) return JSON.parse(row.dataJson);
  } catch {
    /* fall through */
  }
  if (slug === "chattametro") return CHATTA_METRO_CASE;
  if (slug === "shamlai") return SHAMLAI_CASE;
  if (slug === "ainangon") return AINANGON_CASE;
  return null;
}

/* ── Homepage sections ───────────────────────────────────────── */

/**
 * Per-section readers for the homepage (work log 90, audit P7). The
 * contract mirrors every other reader — DB FIRST, CODE AS SAFETY NET —
 * with ONE addition: a row saved with published=false means the admin
 * HID the section, so the reader returns null and the homepage skips it
 * entirely (fallback data exists but is deliberately not served).
 */
import { HERO_SECTION_DATA } from "@/components/site/home/hero-data";
import { CAPABILITIES_SECTION_DATA } from "@/components/site/home/capabilities-data";
import { SERVICES_SECTION_DATA } from "@/components/site/home/services-data";
import { OUR_PROCESS_SECTION_DATA } from "@/components/site/home/our-process-data";
import { AI_EXCELLENCE_SECTION_DATA } from "@/components/site/home/ai-excellence-data";
import { FLAGSHIP_SECTION_DATA } from "@/components/site/home/flagship-products-data";
import { HOME_CASES_SECTION_DATA } from "@/components/site/home/home-case-studies-data";
import { WORK_TOGETHER_SECTION_DATA } from "@/components/site/home/work-together-data";
import { FAQ_SECTION_DATA } from "@/components/site/home/faq-data";

export const HOMEPAGE_SECTION_DEFAULTS: Record<string, unknown> = {
  hero: HERO_SECTION_DATA,
  capabilities: CAPABILITIES_SECTION_DATA,
  services: SERVICES_SECTION_DATA,
  "our-process": OUR_PROCESS_SECTION_DATA,
  "ai-excellence": AI_EXCELLENCE_SECTION_DATA,
  "flagship-products": FLAGSHIP_SECTION_DATA,
  "home-case-studies": HOME_CASES_SECTION_DATA,
  "work-together": WORK_TOGETHER_SECTION_DATA,
  faq: FAQ_SECTION_DATA,
};

export async function getHomepageSection(
  section: string
): Promise<unknown | null> {
  const fallback = HOMEPAGE_SECTION_DEFAULTS[section] ?? null;
  const db = getDb();
  try {
    const row = await db.contentDoc.findUnique({
      where: { key: `homepage:${section}` },
    });
    if (!row) return fallback; // no doc → code data
    if (!row.published) return null; // hidden in the admin
    try {
      return JSON.parse(row.dataJson);
    } catch {
      return fallback; // corrupt row → code data, site stays up
    }
  } catch {
    return fallback; // DB unreachable → code data, site stays up
  }
}

/* ── Site settings ───────────────────────────────────────────── */

export type SiteSettings = {
  email: string;
  phonePrimary: string;
  phonePrimaryHref: string;
  phoneSecondary: string;
  phoneSecondaryHref: string;
  /** The footer's own hotline row (kept separate: the live footer and the
   *  contact page show different numbers today — both stay exact). */
  phoneFooter: string;
  phoneFooterHref: string;
  locations: string;
};

export const SETTINGS_DEFAULTS: SiteSettings = {
  email: CONTACT.email,
  phonePrimary: CONTACT.phonePrimary,
  phonePrimaryHref: CONTACT.phonePrimaryHref,
  phoneSecondary: CONTACT.phoneSecondary,
  phoneSecondaryHref: CONTACT.phoneSecondaryHref,
  phoneFooter: "096 7879 1213",
  phoneFooterHref: "tel:09678791213",
  locations: CONTACT.locations,
};

export async function getSettings(): Promise<SiteSettings> {
  const db = getDb();
  const out = { ...SETTINGS_DEFAULTS };
  try {
    const rows = await db.siteSetting.findMany();
    for (const r of rows) {
      if (r.key in out && r.value.trim()) {
        (out as Record<string, string>)[r.key] = r.value.trim();
      }
    }
  } catch {
    /* defaults */
  }
  return out;
}
