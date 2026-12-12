import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { getDb } from "@/lib/db";
import { PublishToggle } from "@/components/admin/publish-toggle";
import { AddCaseStudyForm } from "@/components/admin/add-case-study-form";
import { DeleteDocButton } from "@/components/admin/delete-doc-button";
import { CASE_STUDY_ENTRIES } from "@/lib/admin-content";

export const dynamic = "force-dynamic";

/**
 * Case studies manager (work log 90, audit P5): the overview document,
 * every case-study page (code-known + admin-created), inline creation
 * and — for admin-created studies — deletion.
 */
export default async function AdminCaseStudiesPage() {
  const db = getDb();
  const [docs, dbRows] = await Promise.all([
    db.contentDoc.findMany({
      where: { key: { in: CASE_STUDY_ENTRIES.map((e) => e.docKey) } },
    }),
    db.contentDoc.findMany({
      where: { key: { startsWith: "case_study:" } },
    }),
  ]);
  const byKey = new Map(docs.map((d) => [d.key, d]));

  // rows created in the admin — slugs with no registry entry
  const known = new Set(CASE_STUDY_ENTRIES.map((e) => e.docKey));
  const adminCreated = dbRows.filter((d) => !known.has(d.key));

  const rows = [
    ...CASE_STUDY_ENTRIES.map((entry) => ({
      key: entry.docKey,
      name: entry.title,
      path: entry.publicPath,
      doc: byKey.get(entry.docKey),
      adminCreated: false,
      slug: entry.docKey.startsWith("case_study:")
        ? entry.docKey.slice(12)
        : "",
    })),
    ...adminCreated.map((d) => ({
      key: d.key,
      name: `case_study:${d.key.slice(12)}`,
      path: `/case-studies/${d.key.slice(12)}`,
      doc: d,
      adminCreated: true,
      slug: d.key.slice(12),
    })),
  ];

  return (
    <div>
      <header className="mb-6">
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-ink/50">
          Content
        </p>
        <h1 className="font-heading mt-1 text-2xl font-bold tracking-tight text-navy sm:text-3xl">
          Case studies
        </h1>
        <p className="mt-1.5 max-w-xl text-[13.5px] leading-relaxed text-ink/60">
          The evidence, in production — the overview page and every case
          study&apos;s full document. New studies created here go live at
          /case-studies/&lt;slug&gt; the moment you publish them.
        </p>
      </header>

      <AddCaseStudyForm />

      <ul className="overflow-hidden rounded-2xl border border-navy/10 bg-white">
        {rows.map((r) => (
          <li
            key={r.key}
            className="flex flex-col gap-3 border-b border-navy/[0.07] px-4 py-4 last:border-b-0 sm:flex-row sm:items-center sm:gap-4 sm:px-5"
          >
            <div className="min-w-0 flex-1">
              <p className="flex items-center gap-2 text-[15px] font-bold text-navy">
                {r.name}
                {r.adminCreated && (
                  <span className="rounded-full border border-orange-brand/40 bg-orange-brand/10 px-2 py-0.5 text-[9.5px] font-semibold uppercase tracking-[0.12em] text-[#8a5a00]">
                    created in admin
                  </span>
                )}
              </p>
              <p className="mt-0.5 truncate text-[12.5px] text-ink/55">
                {r.path} ·{" "}
                {r.doc
                  ? `DB copy updated ${new Date(r.doc.updatedAt).toLocaleDateString("en-GB")}`
                  : "serving code data"}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex flex-col items-center gap-1">
                <PublishToggle
                  docKey={r.key}
                  published={r.doc?.published ?? true}
                />
                <span className="text-[9.5px] font-semibold uppercase tracking-[0.14em] text-ink/40">
                  {r.doc ? (r.doc.published ? "Live" : "Hidden") : "Live"}
                </span>
              </div>
              <a
                href={r.path}
                target="_blank"
                rel="noreferrer"
                aria-label={`View ${r.name} live`}
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-navy/15 text-ink/55 transition-colors hover:border-orange-brand/60 hover:text-navy"
              >
                <ExternalLink className="h-4 w-4" />
              </a>
              {r.adminCreated && (
                <DeleteDocButton kind="case-study" slug={r.slug} title={r.name} />
              )}
              <Link
                href={`/admin/case-studies/${r.key.startsWith("case_study:") ? r.key.slice(12) : r.key}`}
                className="inline-flex items-center gap-1.5 rounded-xl bg-navy px-4 py-2.5 text-[12.5px] font-bold text-white transition-opacity hover:opacity-90"
              >
                Edit <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
