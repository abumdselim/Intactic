import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { IndustryPage } from "@/components/site/industries/page-shell";
import { getIndustry } from "@/lib/content";

/** Server mode (SiteControl, 2026-12-03): rendered per request from the
    runtime DB — an admin edit is live on the page's next visit. */
export const dynamic = "force-dynamic";

/** Slugs with shipped isometric hero art (art pack v2, 2026-12-03): their
 *  OG image derives from the hero illustration — JPEG (webp OG is
 *  unreliable on social platforms), 1600×1000. */
const HERO_OG: Record<string, true> = {
  edtech: true,
  ecommerce: true,
  legaltech: true,
  pharma: true,
  telecom: true,
  retail: true,
  "software-ites": true,
  startups: true,
};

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
      images: [
        HERO_OG[industry.slug]
          ? {
              url: `/images/industries/${industry.slug}-hero-og.jpg`,
              width: 1600,
              height: 1000,
            }
          : {
              url: `/industries/${industry.slug}-hero.jpg`,
              width: 1600,
              height: 900,
            },
      ],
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
