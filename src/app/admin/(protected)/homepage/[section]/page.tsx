import { notFound } from "next/navigation";
import { DocEditor } from "@/components/admin/doc-editor";
import { findHomepageSectionEntry, readDocRaw } from "@/lib/admin-content";

export const dynamic = "force-dynamic";

/**
 * Homepage section editor (work log 90, audit P7) — registry-driven:
 * /admin/homepage/<section> edits ContentDoc "homepage:<section>". A
 * freshly hidden section's raw row still opens here even though the
 * public reader returns null for it.
 */
export default async function AdminHomepageSectionEditPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  const entry = findHomepageSectionEntry(section);
  if (!entry) notFound();

  const data = (await entry.reader()) ?? (await readDocRaw(entry.docKey));
  if (!data) notFound();
  return (
    <DocEditor
      docKey={entry.docKey}
      title={entry.title}
      previewHref={entry.publicPath}
      initialData={data}
      helpNote="Saving is live on the homepage at the visitor's next request. The section's publish switch (in the manager list) removes the whole section from the live page."
    />
  );
}
