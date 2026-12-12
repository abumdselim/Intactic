import { cache } from "react";
import type { Metadata } from "next";
import { finalizeMetadata } from "@/lib/seo";
import { getDb } from "@/lib/db";

/**
 * ────────────────────────────────────────────────────────────────────────
 * Per-route META OVERRIDES (audit P11, work log 92) — the runtime half of
 * the /admin/seo editor. The SEO floor from the SEO batch (work log 87:
 * finalizeMetadata on every route) stays the code default; a saved
 * override in a `seo:<path>` ContentDoc row wins on the next request —
 * same DB-first/git-free architecture as every other SiteControl doc.
 *
 *   override = { title?, description?, ogImage?, noindex? }
 *
 *   • title       → replaces the page title (verbatim; the layout's
 *                   " — Intactic" template still applies, keeping the
 *                   site-wide branding consistent)
 *   • description → replaces the meta description (and OG/twitter)
 *   • ogImage     → replaces the OG image (site path or absolute URL;
 *                   uploaded via the P10 media pipeline)
 *   • noindex     → robots noindex,follow AND the route drops out of
 *                   sitemap.ts (which is force-dynamic now — server mode
 *                   made the old build-time export requirement obsolete)
 * ────────────────────────────────────────────────────────────────────────
 */

export type MetaOverride = {
  title?: string;
  description?: string;
  ogImage?: string;
  noindex?: boolean;
};

/** Hard caps — mirrored by the save action's validation. */
export const META_TITLE_MAX = 120;
export const META_DESCRIPTION_MAX = 320;

/**
 * The route registry the /admin/seo editor offers. Static routes listed
 * literally; industry details come from the single-source data module.
 * (Case-study slugs are listed literally — the same set sitemap.ts uses.)
 */
export const META_ROUTES: { path: string; label: string }[] = [
  { path: "/", label: "Homepage" },
  { path: "/about", label: "About us" },
  { path: "/contact", label: "Contact" },
  { path: "/selim", label: "Founder — Selim" },
  { path: "/products", label: "Products index" },
  { path: "/products/ainangon", label: "Product — Ainangon" },
  { path: "/products/shamlai", label: "Product — Shamlai" },
  { path: "/products/pdfingpro", label: "Product — Pdfing Pro" },
  { path: "/products/pharmasys", label: "Product — Pharmasys" },
  { path: "/case-studies", label: "Case studies index" },
  { path: "/case-studies/chattametro", label: "Case study — Chattametro" },
  { path: "/case-studies/shamlai", label: "Case study — Shamlai" },
  { path: "/case-studies/ainangon", label: "Case study — Ainangon" },
  { path: "/privacy", label: "Privacy policy" },
  { path: "/terms", label: "Terms of service" },
  { path: "/cookies", label: "Cookie policy" },
];

/** Industries appended from the data module (static import, no DB). */
export async function getMetaRouteRegistry(): Promise<
  { path: string; label: string }[]
> {
  const routes = [...META_ROUTES];
  try {
    const { INDUSTRIES } = await import(
      "@/components/site/industries/data"
    );
    for (const i of INDUSTRIES) {
      routes.push({
        path: `/industries/${i.slug}`,
        label: `Industry — ${i.name}`,
      });
    }
  } catch {
    /* registry without industries is still usable */
  }
  return routes;
}

/** The ContentDoc key for a route path: seo:/products/ainangon */
export const seoKeyFor = (path: string) => `seo:${path}`;

/**
 * All live overrides, keyed by route path. One findMany per request
 * (React cache dedupes the per-render calls: page + sitemap share it).
 * A DB hiccup returns {} — the code defaults serve, the site never
 * breaks because of the SEO layer (content.ts's rule).
 */
export const getMetaOverrides = cache(
  async (): Promise<Record<string, MetaOverride>> => {
    try {
      const db = getDb();
      const rows = await db.contentDoc.findMany({
        where: { key: { startsWith: "seo:" } },
      });
      const map: Record<string, MetaOverride> = {};
      for (const row of rows) {
        if (!row.published) continue;
        try {
          const parsed = JSON.parse(row.dataJson) as MetaOverride;
          if (parsed && typeof parsed === "object") {
            map[row.key.slice(4)] = sanitizeOverride(parsed);
          }
        } catch {
          /* a corrupt row falls back to the code default */
        }
      }
      return map;
    } catch {
      return {};
    }
  }
);

function sanitizeOverride(o: MetaOverride): MetaOverride {
  const out: MetaOverride = {};
  if (typeof o.title === "string" && o.title.trim()) {
    out.title = o.title.trim().slice(0, META_TITLE_MAX);
  }
  if (typeof o.description === "string" && o.description.trim()) {
    out.description = o.description.trim().slice(0, META_DESCRIPTION_MAX);
  }
  if (
    typeof o.ogImage === "string" &&
    (o.ogImage.startsWith("/") || o.ogImage.startsWith("https://")) &&
    /\.(png|jpe?g|webp|gif|avif)(\?.*)?$/i.test(o.ogImage)
  ) {
    out.ogImage = o.ogImage;
  }
  if (o.noindex === true) out.noindex = true;
  return out;
}

/**
 * The single seam every public page calls instead of finalizeMetadata
 * directly: apply the DB override (if any) to the page's code default,
 * THEN finalize (work log 87's complete OG/twitter set) — the override
 * can never reintroduce the missing-og:site_name class of bugs.
 */
export async function applyMetaOverride(
  path: string,
  m: Metadata
): Promise<Metadata> {
  const o = (await getMetaOverrides())[path];
  if (!o) return finalizeMetadata(m);

  if (o.title) m = { ...m, title: o.title };
  if (o.description) m = { ...m, description: o.description };
  if (o.ogImage) {
    m = {
      ...m,
      openGraph: { ...m.openGraph, images: [{ url: o.ogImage }] },
    };
  }
  if (o.noindex) {
    m = { ...m, robots: { index: false, follow: true } };
  }
  return finalizeMetadata(m);
}
