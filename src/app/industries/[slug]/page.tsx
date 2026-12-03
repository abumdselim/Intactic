import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { IndustryPage } from "@/components/site/industries/page-shell";
import { INDUSTRIES, getIndustry } from "@/components/site/industries/data";

/** Required for output:"export" — all industry pages are static. */
export const dynamic = "force-static";

export function generateStaticParams() {
  return INDUSTRIES.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustry(slug);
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
  const industry = getIndustry(slug);
  if (!industry) notFound();
  return <IndustryPage industry={industry} />;
}
