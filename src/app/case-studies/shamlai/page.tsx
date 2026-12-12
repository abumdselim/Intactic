import type { Metadata } from "next";
import { JsonLd } from "@/components/site/json-ld";
import { breadcrumbLd, finalizeMetadata } from "@/lib/seo";
import { SHAMLAI_CASE } from "@/components/site/case-studies/data";
import { CaseDetailPage } from "@/components/site/case-studies/case-detail-page";

/** Required for output:"export" — the case-study detail page is static. */
export const dynamic = "force-dynamic";

export function generateMetadata(): Metadata {
  return finalizeMetadata({
    title: SHAMLAI_CASE.meta.title,
    description: SHAMLAI_CASE.meta.description,
    alternates: { canonical: "/case-studies/shamlai" },
    openGraph: {
      title: SHAMLAI_CASE.meta.title,
      description: SHAMLAI_CASE.meta.description,
      images: [
        { url: SHAMLAI_CASE.heroImage.src, width: SHAMLAI_CASE.heroImage.width, height: SHAMLAI_CASE.heroImage.height },
      ],
    },
  });
}

export default function ShamlaiCaseRoute() {
  return (
    <>
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Case Studies", path: "/case-studies" },
          { name: "Shamlai", path: "/case-studies/shamlai" },
        ])}
      />
      <CaseDetailPage data={SHAMLAI_CASE} />
    </>
  );
}
