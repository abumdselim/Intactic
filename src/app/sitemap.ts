import type { MetadataRoute } from "next";

/** Required for output:"export" — the sitemap is generated at build time. */
export const dynamic = "force-static";

/**
 * Sitemap (SEO suite, client request 2026-12-03) — every indexable route
 * of the static export. Anchored to the same origin as metadataBase in
 * layout.tsx (the production domain intactic.tech).
 */
const SITE_URL = "https://intactic.tech";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes: { path: string; priority: number; changeFrequency: "monthly" | "yearly" }[] = [
    { path: "", priority: 1, changeFrequency: "monthly" },
    { path: "/about", priority: 0.8, changeFrequency: "monthly" },
    { path: "/contact", priority: 0.9, changeFrequency: "monthly" },
    { path: "/privacy", priority: 0.3, changeFrequency: "yearly" },
    { path: "/terms", priority: 0.3, changeFrequency: "yearly" },
    { path: "/cookies", priority: 0.3, changeFrequency: "yearly" },
  ];

  return routes.map((r) => ({
    url: `${SITE_URL}${r.path}`,
    lastModified: new Date(),
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
}
