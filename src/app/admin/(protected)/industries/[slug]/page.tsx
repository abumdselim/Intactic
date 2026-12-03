import { notFound } from "next/navigation";
import { DocEditor } from "@/components/admin/doc-editor";
import { getIndustry } from "@/lib/content";

export const dynamic = "force-dynamic";

/**
 * Industry editor — the full Industry document in structured forms via
 * DocEditor. Edits save to ContentDoc "industry:<slug>"; the public page
 * (force-dynamic) renders them on the next request.
 */
export default async function AdminIndustryEditPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const industry = await getIndustry(slug);
  if (!industry) notFound();

  return (
    <DocEditor
      docKey={`industry:${slug}`}
      title={industry.name}
      previewHref={`/industries/${slug}`}
      initialData={industry}
    />
  );
}
