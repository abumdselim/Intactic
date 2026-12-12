import { notFound } from "next/navigation";
import { DocEditor } from "@/components/admin/doc-editor";
import { findCaseStudyEntry, readDocRaw } from "@/lib/admin-content";

export const dynamic = "force-dynamic";

const INDEX_HELP =
  "This document drives the /case-studies grid. The studies array is the list of cards — use a row's add button to append a card for a new case study (title, slug and image must match the study's detail document).";

/**
 * Case-study document editor (work log 90, audit P5) — registry-driven:
 *   /admin/case-studies/case_studies_index → the overview page data
 *   /admin/case-studies/<slug>             → one case study's document
 * A study created with "Add case study" goes live at
 * /case-studies/<slug> as soon as its document is published.
 */
export default async function AdminCaseStudyEditPage({
  params,
}: {
  params: Promise<{ key: string }>;
}) {
  const { key } = await params;
  const entry = findCaseStudyEntry(key);
  if (!entry) notFound();

  // registry reader first (code fallback included); a not-yet-published
  // admin-created study has no code data, so fall back to the raw row
  const data = (await entry.reader()) ?? (await readDocRaw(entry.docKey));
  if (!data) notFound();
  return (
    <DocEditor
      docKey={entry.docKey}
      title={entry.title}
      previewHref={entry.publicPath}
      initialData={data}
      helpNote={entry.docKey === "case_studies_index" ? INDEX_HELP : undefined}
    />
  );
}
