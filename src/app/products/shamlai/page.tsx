import type { Metadata } from "next";
import { ShamlaiProductPage } from "@/components/site/products/shamlai-page";
import { SHAMLAI_PRODUCT } from "@/components/site/products/shamlai-data";

/** Required for output:"export" — the product detail page is static. */
export const dynamic = "force-static";

export const metadata: Metadata = {
  title: `${SHAMLAI_PRODUCT.meta.title} — Intactic`,
  description: SHAMLAI_PRODUCT.meta.description,
  alternates: { canonical: "/products/shamlai" },
  openGraph: {
    title: `${SHAMLAI_PRODUCT.meta.title} — Intactic`,
    description: SHAMLAI_PRODUCT.meta.description,
    images: [{ url: "/products/shamlai/dashboard.jpg", width: 1280, height: 800 }],
  },
};

export default function ShamlaiProductRoute() {
  return <ShamlaiProductPage />;
}
