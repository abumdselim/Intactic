import type { Metadata } from "next";
import { finalizeMetadata } from "@/lib/seo";
import { applyMetaOverride } from "@/lib/meta";
import { CaseStudiesPage } from "@/components/site/case-studies/page-shell";
import { getCaseStudiesIndex } from "@/lib/content";

/** Required for output:"export" — the case-studies index is static. */
export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const page = (await getCaseStudiesIndex()) as {
    meta?: { title?: string; description?: string };
  };
  const title =
    page.meta?.title ?? "Case Studies — The evidence, in production";
  const description =
    page.meta?.description ??
    "How Intactic designs, builds and operates real platforms — one case study at a time.";
  return applyMetaOverride("/case-studies", finalizeMetadata({
    title,
    description,
    alternates: { canonical: "/case-studies" },
  }));
}

export default async function CaseStudiesRoute() {
  const data = await getCaseStudiesIndex();
  return <CaseStudiesPage page={data} />;
}
