import type { Metadata } from "next";
import { JsonLd } from "@/components/site/json-ld";
import { breadcrumbLd, finalizeMetadata } from "@/lib/seo";
import { applyMetaOverride } from "@/lib/meta";
import { notFound } from "next/navigation";
import { CaseDetailPage } from "@/components/site/case-studies/case-detail-page";
import { getCaseStudy } from "@/lib/content";

/** Server mode (work log 90, audit P5): ONE dynamic route serves every
    case-study slug — the three shipped studies AND any study created in
    the admin panel later. No generateStaticParams: the page renders per
    request from the runtime DB, so a new slug is live instantly. */
export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const c = (await getCaseStudy(slug)) as {
    meta?: { title?: string; description?: string };
    heroImage?: { src?: string; width?: number; height?: number };
  } | null;
  if (!c?.meta) return {};
  return applyMetaOverride(`/case-studies/${slug}`, finalizeMetadata({
    title: c.meta.title,
    description: c.meta.description,
    alternates: { canonical: `/case-studies/${slug}` },
    openGraph: c.heroImage?.src
      ? {
          title: c.meta.title,
          description: c.meta.description,
          /* OG image: the main branded banner (lib/seo.ts fallback) — the
             case-study hero/logo files are square or oversized, off the
             1200×630 share-card spec. */
        }
      : undefined,
  }));
}

export default async function CaseStudyRoute({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = await getCaseStudy(slug);
  if (!data) notFound();

  return (
    <>
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Case Studies", path: "/case-studies" },
          { name: slug, path: `/case-studies/${slug}` },
        ])}
      />
      <CaseDetailPage data={data} />
    </>
  );
}
