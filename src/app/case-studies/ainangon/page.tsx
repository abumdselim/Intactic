import type { Metadata } from "next";
import { AINANGON_CASE } from "@/components/site/case-studies/data";
import { CaseDetailPage } from "@/components/site/case-studies/case-detail-page";

/** Required for output:"export" — the case-study detail page is static. */
export const dynamic = "force-dynamic";

export function generateMetadata(): Metadata {
  return {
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
  };
}

export default function AinangonCaseRoute() {
  return <CaseDetailPage data={AINANGON_CASE} />;
}
