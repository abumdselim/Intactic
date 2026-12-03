import type { Metadata } from "next";
import { ProductsPage } from "@/components/site/products/page-shell";
import { PRODUCTS_PAGE } from "@/components/site/products/data";

/** Required for output:"export" — the products page is static. */
export const dynamic = "force-static";

export const metadata: Metadata = {
  title: PRODUCTS_PAGE.meta.title,
  description: PRODUCTS_PAGE.meta.description,
  alternates: { canonical: "/products" },
  openGraph: {
    title: `${PRODUCTS_PAGE.meta.title} — Intactic`,
    description: PRODUCTS_PAGE.meta.description,
  },
};

export default function ProductsRoute() {
  return <ProductsPage />;
}
