import type { Metadata } from "next";
import { JsonLd } from "@/components/site/json-ld";
import { breadcrumbLd, finalizeMetadata } from "@/lib/seo";
import { AINANGON_CASE } from "@/components/site/case-studies/data";
import { CaseDetailPage } from "@/components/site/case-studies/case-detail-page";

/** Required for output:"export" — the case-study detail page is static. */
export const dynamic = "force-dynamic";

export function generateMetadata(): Metadata {
  return finalizeMetadata({
    title: AINANGON_CASE.meta.title,
    description: AINANGON_CASE.meta.description,
    alternates: { canonical: "/case-studies/ainangon" },
    openGraph: {
      title: AINANGON_CASE.meta.title,
      description: AINANGON_CASE.meta.description,
      images: [
        { url: AINANGON_CASE.heroImage.src, width: AINANGON_CASE.heroImage.width, height: AINANGON_CASE.heroImage.height },
      ],
    },
  });
}

export default function AinangonCaseRoute() {
  return (
    <>
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Case Studies", path: "/case-studies" },
          { name: "Ainangon", path: "/case-studies/ainangon" },
        ])}
      />
      <CaseDetailPage data={AINANGON_CASE} />
    </>
  );
}
