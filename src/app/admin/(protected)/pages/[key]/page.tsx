import { notFound } from "next/navigation";
import { DocEditor } from "@/components/admin/doc-editor";
import { findPageEntry, readDocRaw } from "@/lib/admin-content";

export const dynamic = "force-dynamic";

const CONVENTIONS_HELP =
  "Inline conventions: {email}, {phonePrimary}, {phoneSecondary}, {locations} render the live contact values; [label](href) renders an inline link; **bold** and `code chip` are supported. Contact's form and direct lines come from Settings — this document never changes them.";

/** Page editor (work log 90, audit P8) — registry-driven:
    /admin/pages/<key> edits ContentDoc page:<key>. */
export default async function AdminPageEditPage({
  params,
}: {
  params: Promise<{ key: string }>;
}) {
  const { key } = await params;
  const entry = findPageEntry(key);
  if (!entry) notFound();

  const data = (await entry.reader()) ?? (await readDocRaw(entry.docKey));
  if (!data) notFound();
  return (
    <DocEditor
      docKey={entry.docKey}
      title={entry.title}
      previewHref={entry.publicPath}
      initialData={data}
      helpNote={CONVENTIONS_HELP}
    />
  );
}
