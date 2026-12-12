import type { Metadata } from "next";
import { JsonLd } from "@/components/site/json-ld";
import { breadcrumbLd, finalizeMetadata } from "@/lib/seo";
import { applyMetaOverride } from "@/lib/meta";
import { PdfingProProductPage } from "@/components/site/products/pdfingpro-page";
import { getPdfingpro } from "@/lib/content";

/** Required for output:"export" — the product detail page is static. */
export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const p = (await getPdfingpro()) as {
    meta?: { title?: string; description?: string };
  };
  const title = p.meta?.title ?? "Pdfing Pro";
  const description =
    p.meta?.description ??
    "Pdfing Pro — the privacy-focused PDF suite by Intactic, live at pdfingpro.intactic.net.";
  return applyMetaOverride("/products/pdfingpro", finalizeMetadata({
    title,
    description,
    alternates: { canonical: "/products/pdfingpro" },
    openGraph: {
      title,
      description,
      images: [{ url: "/products/pdfingpro/home.png", width: 1280, height: 800 }],
    },
  }));
}

export default async function PdfingProProductRoute() {
  const data = await getPdfingpro();
  return (
    <>
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Products", path: "/products" },
          { name: "Pdfing Pro", path: "/products/pdfingpro" },
        ])}
      />
      <PdfingProProductPage data={data} />
    </>
  );
}
