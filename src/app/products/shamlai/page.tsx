import type { Metadata } from "next";
import { JsonLd } from "@/components/site/json-ld";
import { breadcrumbLd, finalizeMetadata } from "@/lib/seo";
import { applyMetaOverride } from "@/lib/meta";
import { ShamlaiProductPage } from "@/components/site/products/shamlai-page";
import { getShamlai } from "@/lib/content";

/** Required for output:"export" — the product detail page is static. */
export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const p = (await getShamlai()) as { meta?: { title?: string; description?: string } };
  const title = p.meta?.title ?? "Shamlai";
  const description =
    p.meta?.description ??
    "Shamlai — AI-native shop management for Bangladeshi retail by Intactic.";
  return applyMetaOverride("/products/shamlai", finalizeMetadata({
    title,
    description,
    alternates: { canonical: "/products/shamlai" },
    openGraph: {
      title,
      description,
      images: [{ url: "/products/shamlai/dashboard.jpg", width: 1280, height: 800 }],
    },
  }));
}

export default async function ShamlaiProductRoute() {
  const data = await getShamlai();
  return (
    <>
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Products", path: "/products" },
          { name: "Shamlai", path: "/products/shamlai" },
        ])}
      />
      <ShamlaiProductPage data={data} />
    </>
  );
}
