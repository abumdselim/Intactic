import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { IndustryPage } from "@/components/site/industries/page-shell";
import { getIndustry } from "@/lib/content";

/** Server mode (SiteControl, 2026-12-03): rendered per request from the
    runtime DB — an admin edit is live on the page's next visit. */
export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const industry = await getIndustry(slug);
  if (!industry) return {};
  return {
    title: industry.metaTitle,
    description: industry.metaDescription,
    alternates: { canonical: `/industries/${industry.slug}` },
    openGraph: {
      title: `${industry.metaTitle} — Intactic`,
      description: industry.metaDescription,
      images: [{ url: `/industries/${industry.slug}-hero.jpg`, width: 1600, height: 900 }],
    },
  };
}

export default async function IndustryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const industry = await getIndustry(slug);
  if (!industry) notFound();
  return <IndustryPage industry={industry} />;
}
