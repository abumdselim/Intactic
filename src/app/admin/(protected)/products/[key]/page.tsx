import { notFound } from "next/navigation";
import { DocEditor } from "@/components/admin/doc-editor";
import { findProductEntry } from "@/lib/admin-content";

export const dynamic = "force-dynamic";

/**
 * Product document editor — one registry-driven route serves ALL product
 * documents (work log 90, audit P4):
 *   /admin/products/shamlai         → the flagship's deep page data
 *   /admin/products/ainangon        → Ainangon
 *   /admin/products/pdfingpro       → Pdfing Pro
 *   /admin/products/pharmasys       → Pharmasys
 *   /admin/products/products_index  → the /products overview data
 * The reader is DB-first/code-fallback, exactly like the public page.
 */
export default async function AdminProductEditPage({
  params,
}: {
  params: Promise<{ key: string }>;
}) {
  const { key } = await params;
  const entry = findProductEntry(key);
  if (!entry) notFound();

  const data = await entry.reader();
  return (
    <DocEditor
      docKey={entry.docKey}
      title={entry.title}
      previewHref={entry.publicPath}
      initialData={data}
    />
  );
}
