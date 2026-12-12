import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { getDb } from "@/lib/db";
import { PublishToggle } from "@/components/admin/publish-toggle";
import { PAGE_ENTRIES } from "@/lib/admin-content";

export const dynamic = "force-dynamic";

/**
 * Pages manager (work log 90, audit P8): about / selim / contact-copy /
 * the three legal pages. The legal pages' publish switches carry a
 * standing warning — hiding a legal page 404s a page visitors and
 * contracts reference.
 */
export default async function AdminPagesPage() {
  const db = getDb();
  const docs = await db.contentDoc.findMany({
    where: { key: { startsWith: "page:" } },
  });
  const byKey = new Map(docs.map((d) => [d.key, d]));

  return (
    <div>
      <header className="mb-6">
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-ink/50">
          Content
        </p>
        <h1 className="font-heading mt-1 text-2xl font-bold tracking-tight text-navy sm:text-3xl">
          Pages
        </h1>
        <p className="mt-1.5 max-w-xl text-[13.5px] leading-relaxed text-ink/60">
          The static pages&apos; full copy — hero bands, sections, lists —
          as structured forms. Contact&apos;s form and direct lines live in
          Settings; everything else about these six pages lives here.
        </p>
      </header>

      <ul className="overflow-hidden rounded-2xl border border-navy/10 bg-white">
        {PAGE_ENTRIES.map((entry) => {
          const doc = byKey.get(entry.docKey);
          return (
            <li
              key={entry.docKey}
              className="flex flex-col gap-3 border-b border-navy/[0.07] px-4 py-4 last:border-b-0 sm:flex-row sm:items-center sm:gap-4 sm:px-5"
            >
              <div className="min-w-0 flex-1">
                <p className="flex flex-wrap items-center gap-2 text-[15px] font-bold text-navy">
                  {entry.title}
                  {entry.legal && (
                    <span className="rounded-full border border-amber-500/40 bg-amber-500/10 px-2 py-0.5 text-[9.5px] font-semibold uppercase tracking-[0.12em] text-amber-700">
                      legal — hiding takes the page offline (404)
                    </span>
                  )}
                </p>
                <p className="mt-0.5 truncate text-[12.5px] text-ink/55">
                  {entry.publicPath} ·{" "}
                  {doc
                    ? `DB copy updated ${new Date(doc.updatedAt).toLocaleDateString("en-GB")}`
                    : "serving code data"}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex flex-col items-center gap-1">
                  <PublishToggle
                    docKey={entry.docKey}
                    published={doc?.published ?? true}
                  />
                  <span className="text-[9.5px] font-semibold uppercase tracking-[0.14em] text-ink/40">
                    {doc ? (doc.published ? "Live" : "Hidden") : "Live"}
                  </span>
                </div>
                <a
                  href={entry.publicPath}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`View ${entry.title} live`}
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-navy/15 text-ink/55 transition-colors hover:border-orange-brand/60 hover:text-navy"
                >
                  <ExternalLink className="h-4 w-4" />
                </a>
                <Link
                  href={`/admin/pages/${entry.docKey.slice(5)}`}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-navy px-4 py-2.5 text-[12.5px] font-bold text-white transition-opacity hover:opacity-90"
                >
                  Edit <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
