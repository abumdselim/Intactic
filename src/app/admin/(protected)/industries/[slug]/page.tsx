import { notFound } from "next/navigation";
import { DocEditor } from "@/components/admin/doc-editor";
import { getIndustry } from "@/lib/content";
import { readDocRaw } from "@/lib/admin-content";

export const dynamic = "force-dynamic";

/**
 * Industry editor — the full Industry document in structured forms via
 * DocEditor. Edits save to ContentDoc "industry:<slug>"; the public page
 * (force-dynamic) renders them on the next request.
 *
 * Audit P6: a freshly created, not-yet-published industry has no code
 * counterpart — the raw row read (published state ignored) keeps its
 * editor open while the public page stays hidden.
 */
export default async function AdminIndustryEditPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const industry =
    (await getIndustry(slug)) ?? (await readDocRaw(`industry:${slug}`));
  if (!industry) notFound();

  return (
    <DocEditor
      docKey={`industry:${slug}`}
      title={(industry as { name?: string }).name ?? slug}
      previewHref={`/industries/${slug}`}
      initialData={industry}
    />
  );
}
