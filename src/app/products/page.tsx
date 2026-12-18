import type { Metadata } from "next";
import { finalizeMetadata } from "@/lib/seo";
import { applyMetaOverride } from "@/lib/meta";
import { ProductsPage } from "@/components/site/products/page-shell";
import { getProductsIndex } from "@/lib/content";

/** Required for output:"export" — the products page is static. */
export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return applyMetaOverride("/products", finalizeMetadata({
  title: "Products — SaaS Platforms Built, Run & Scaled In-House",
  description:
    "Intactic builds and operates its own products — AI-native platforms designed, engineered and scaled end-to-end.",
  alternates: { canonical: "/products" },
  }));
}

export default async function ProductsRoute() {
  const data = await getProductsIndex();
  return <ProductsPage data={data} />;
}
