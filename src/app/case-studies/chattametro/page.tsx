import type { Metadata } from "next";
import { JsonLd } from "@/components/site/json-ld";
import { breadcrumbLd, finalizeMetadata } from "@/lib/seo";
import { ChattametroCasePage } from "@/components/site/case-studies/chattametro-page";
import { getCaseStudy } from "@/lib/content";

/** Required for output:"export" — the case-study detail page is static. */
export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const c = (await getCaseStudy("chattametro")) as {
    meta?: { title?: string; description?: string };
  };
  const title =
    c.meta?.title ?? "Chatta Metro — multivendor e-commerce, case study";
  const description =
    c.meta?.description ??
    "How Intactic built Chatta Metro: a multivendor e-commerce platform for Chattogram on the edge.";
  return finalizeMetadata({
    title,
    description,
    alternates: { canonical: "/case-studies/chattametro" },
    openGraph: {
      title,
      description,
      images: [{ url: "/case-studies/chattametro/logo.png", width: 1024, height: 1024, alt: "Chatta Metro — multivendor e-commerce by Intactic" }],
    },
  });
}

export default async function ChattametroCaseRoute() {
  return (
    <>
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Case Studies", path: "/case-studies" },
          { name: "Chatta Metro", path: "/case-studies/chattametro" },
        ])}
      />
      <ChattametroCasePage />
    </>
  );
}
