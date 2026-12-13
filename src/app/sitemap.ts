import type { MetadataRoute } from "next";
import { INDUSTRIES } from "@/components/site/industries/data";
import { ALL_SERVICE_DETAILS } from "@/components/site/services/detail-data";
import { getMetaOverrides } from "@/lib/meta";

/**
 * force-DYNAMIC since the Workers migration (audit P11, work log 92):
 * the old output:"export" requirement is gone — the site runs as a
 * Next server now, so the sitemap re-evaluates per request and a
 * noindex toggle in /admin/seo drops the route from it on the very
 * next crawl, with no rebuild.
 */
export const dynamic = "force-dynamic";

/**
 * Sitemap (SEO suite, client request 2026-12-03) — every indexable route
 * of the static export. Anchored to the same origin as metadataBase in
 * layout.tsx (the production domain intactic.net). The eight industry
 * detail pages (/industries/<slug>, client request 2026-12-03) are
 * included at 0.8 — content-rich, cross-linked from the home carousel.
 */
const SITE_URL = "https://intactic.net";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const routes: { path: string; priority: number; changeFrequency: "monthly" | "yearly" }[] = [
    { path: "", priority: 1, changeFrequency: "monthly" },
    { path: "/about", priority: 0.8, changeFrequency: "monthly" },
    { path: "/contact", priority: 0.9, changeFrequency: "monthly" },
    // Founder page (2026-12-08): intactic.net/selim — Abu Md. Selim.
    { path: "/selim", priority: 0.8, changeFrequency: "monthly" },
    { path: "/products", priority: 0.8, changeFrequency: "monthly" },
    // Case-study suite (client request, 2026-12-08): the index plus the
    // first case study (/case-studies/chattametro) — content-rich and
    // cross-linked from the header, footer and products pages.
    { path: "/case-studies", priority: 0.8, changeFrequency: "monthly" },
    { path: "/case-studies/chattametro", priority: 0.9, changeFrequency: "monthly" },
    { path: "/case-studies/shamlai", priority: 0.9, changeFrequency: "monthly" },
    { path: "/case-studies/ainangon", priority: 0.9, changeFrequency: "monthly" },
    // Flagship detail pages — 01 Ainangon, 02 Shamlai (the home flagship
    // series order; both routes are content-rich and cross-linked).
    { path: "/products/ainangon", priority: 0.9, changeFrequency: "monthly" },
    { path: "/products/shamlai", priority: 0.9, changeFrequency: "monthly" },
    // Pdfing Pro + Pharmasys (SEO batch 2026-12-12): live, indexable
    // and cross-linked detail pages that were missing from the sitemap.
    { path: "/products/pdfingpro", priority: 0.9, changeFrequency: "monthly" },
    { path: "/products/pharmasys", priority: 0.9, changeFrequency: "monthly" },
    // Service detail pages (work logs 95–97, client order 2026-12-13:
    // all three categories — Design, Development, AI — ship pages) plus
    // the /services index (log 98, the audit's front-door fix).
    { path: "/services", priority: 0.9, changeFrequency: "monthly" },
    ...ALL_SERVICE_DETAILS.map((s) => ({
      path: `/services/${s.slug}`,
      priority: 0.8,
      changeFrequency: "monthly" as const,
    })),
    ...INDUSTRIES.map((i) => ({
      path: `/industries/${i.slug}`,
      priority: 0.8,
      changeFrequency: "monthly" as const,
    })),
    { path: "/privacy", priority: 0.3, changeFrequency: "yearly" },
    { path: "/terms", priority: 0.3, changeFrequency: "yearly" },
    { path: "/cookies", priority: 0.3, changeFrequency: "yearly" },
  ];

  // /admin/seo noindex toggles remove routes from the sitemap (P11).
  // The homepage itself can never be excluded — a site whose only
  // indexable page opts out of the index is always a mistake.
  const overrides = await getMetaOverrides();
  const noindex = new Set(
    Object.entries(overrides)
      .filter(([, o]) => o.noindex)
      .map(([path]) => path)
      .filter((path) => path !== "/")
  );

  return routes
    .filter((r) => !noindex.has(r.path))
    .map((r) => ({
      url: `${SITE_URL}${r.path}`,
      lastModified: new Date(),
      changeFrequency: r.changeFrequency,
      priority: r.priority,
    }));
}
