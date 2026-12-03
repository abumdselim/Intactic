import { notFound } from "next/navigation";
import { DocEditor } from "@/components/admin/doc-editor";
import { getShamlai, getProductsIndex } from "@/lib/content";

export const dynamic = "force-dynamic";

/**
 * Product document editor — one route serves both live documents:
 *   /admin/products/shamlai         → the flagship's deep page data
 *   /admin/products/products_index  → the /products overview data
 */
export default async function AdminProductEditPage({
  params,
}: {
  params: Promise<{ key: string }>;
}) {
  const { key } = await params;

  if (key === "shamlai") {
    const data = await getShamlai();
    const name = (data as { name?: string }).name ?? "Shamlai";
    return (
      <DocEditor
        docKey="product:shamlai"
        title={name}
        previewHref="/products/shamlai"
        initialData={data}
      />
    );
  }
  if (key === "products_index") {
    const data = await getProductsIndex();
    return (
      <DocEditor
        docKey="products_index"
        title="Products overview"
        previewHref="/products"
        initialData={data}
      />
    );
  }
  notFound();
}
