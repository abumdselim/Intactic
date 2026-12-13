import type { Metadata } from "next";
import { JsonLd } from "@/components/site/json-ld";
import { breadcrumbLd, faqPageLd, finalizeMetadata } from "@/lib/seo";
import { applyMetaOverride } from "@/lib/meta";
import { notFound } from "next/navigation";
import { ServicePage } from "@/components/site/services/page-shell";
import { getServiceDetailFromCode } from "@/components/site/services/detail-data";
import { getService } from "@/lib/content";

/** Server mode (SiteControl, 2026-12-03): rendered per request from the
    runtime DB — a `service:<slug>` ContentDoc row (admin-published)
    overrides the code data; missing/corrupt rows fall back to code. */
export const dynamic = "force-dynamic";

/** All three categories ship detail pages (work logs 95–97 — the
    client's stated Design → Development → AI order, complete). One
    route, one slug space across categories. */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = (await getService(slug)) ?? getServiceDetailFromCode(slug);
  if (!service) return {};
  return applyMetaOverride(`/services/${slug}`, finalizeMetadata({
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: { canonical: `/services/${service.slug}` },
  }));
}

export default async function ServiceDetailRoute({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = (await getService(slug)) ?? getServiceDetailFromCode(slug);
  if (!service) notFound();
  return (
    <>
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/#services" },
          { name: service.name, path: `/services/${service.slug}` },
        ])}
      />
      {/* FAQ rich results (log 98) — the visible accordion is the source */}
      <JsonLd data={faqPageLd(service.faq.items)} />
      <ServicePage service={service} />
    </>
  );
}
