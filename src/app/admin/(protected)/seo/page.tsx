import { SeoManager, type SeoRoute } from "@/components/admin/seo-manager";
import { getMetaOverrides, getMetaRouteRegistry } from "@/lib/meta";

export const dynamic = "force-dynamic";

/**
 * /admin/seo (audit P11, work log 92) — per-route meta overrides on top
 * of the code defaults (finalizeMetadata everywhere, work log 87).
 * The registry is the sitemap's route set; a saved override wins on the
 * next request, noindex also drops the route from sitemap.ts.
 */
export default async function AdminSeoPage() {
  const [registry, overrides] = await Promise.all([
    getMetaRouteRegistry(),
    getMetaOverrides(),
  ]);

  const routes: SeoRoute[] = registry.map(({ path, label }) => ({
    path,
    label,
    override: overrides[path] ?? null,
  }));

  return (
    <div>
      <header className="mb-6">
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-ink/50">
          Search
        </p>
        <h1 className="font-heading mt-1 text-2xl font-bold tracking-tight text-navy sm:text-3xl">
          SEO
        </h1>
        <p className="mt-1.5 max-w-xl text-[13.5px] leading-relaxed text-ink/60">
          Per-page search appearance — meta title, description, social share
          image and indexability. Every route already ships a crafted default;
          leave a field empty to keep it.
        </p>
      </header>
      <SeoManager routes={routes} />
    </div>
  );
}
