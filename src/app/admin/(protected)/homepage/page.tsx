import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { getDb } from "@/lib/db";
import { PublishToggle } from "@/components/admin/publish-toggle";
import { HOMEPAGE_SECTION_ENTRIES } from "@/lib/admin-content";

export const dynamic = "force-dynamic";

/**
 * Homepage manager (work log 90, audit P7) — one row per section. The
 * publish switch REMOVES the section from the live homepage (it renders
 * nothing, fallback data or not); Edit opens the structured editor.
 */
export default async function AdminHomepagePage() {
  const db = getDb();
  const docs = await db.contentDoc.findMany({
    where: { key: { startsWith: "homepage:" } },
  });
  const byKey = new Map(docs.map((d) => [d.key, d]));

  return (
    <div>
      <header className="mb-6">
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-ink/50">
          Content
        </p>
        <h1 className="font-heading mt-1 text-2xl font-bold tracking-tight text-navy sm:text-3xl">
          Homepage sections
        </h1>
        <p className="mt-1.5 max-w-xl text-[13.5px] leading-relaxed text-ink/60">
          Every section of the landing page — its headings, paragraphs,
          cards, stats and FAQ — as structured forms. Switch a section off
          and it disappears from the live homepage instantly.
        </p>
      </header>

      <ul className="overflow-hidden rounded-2xl border border-navy/10 bg-white">
        {HOMEPAGE_SECTION_ENTRIES.map((entry) => {
          const doc = byKey.get(entry.docKey);
          return (
            <li
              key={entry.docKey}
              className="flex flex-col gap-3 border-b border-navy/[0.07] px-4 py-4 last:border-b-0 sm:flex-row sm:items-center sm:gap-4 sm:px-5"
            >
              <div className="min-w-0 flex-1">
                <p className="text-[15px] font-bold text-navy">{entry.title}</p>
                <p className="mt-0.5 truncate text-[12.5px] text-ink/55">
                  {entry.docKey} ·{" "}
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
                  href="/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`View ${entry.title} on the live homepage`}
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-navy/15 text-ink/55 transition-colors hover:border-orange-brand/60 hover:text-navy"
                >
                  <ExternalLink className="h-4 w-4" />
                </a>
                <Link
                  href={`/admin/homepage/${entry.docKey.slice(9)}`}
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
