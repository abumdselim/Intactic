import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { getDb } from "@/lib/db";
import { PublishToggle } from "@/components/admin/publish-toggle";
import { PRODUCT_ENTRIES } from "@/lib/admin-content";

export const dynamic = "force-dynamic";

/**
 * Products manager — one row per live product document (work log 90,
 * audit P4). The list renders from the content registry, so all four
 * products + the overview page are editable; the DB-status line and the
 * publish switch mirror the industries manager's row design.
 */
export default async function AdminProductsPage() {
  const db = getDb();
  const docs = await db.contentDoc.findMany({
    where: {
      key: {
        in: PRODUCT_ENTRIES.map((e) => e.docKey),
      },
    },
  });
  const byKey = new Map(docs.map((d) => [d.key, d]));

  return (
    <div>
      <header className="mb-6">
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-ink/50">
          Content
        </p>
        <h1 className="font-heading mt-1 text-2xl font-bold tracking-tight text-navy sm:text-3xl">
          Products
        </h1>
        <p className="mt-1.5 max-w-xl text-[13.5px] leading-relaxed text-ink/60">
          Every product&apos;s entire story — stats, gallery captions,
          features, AI steps, realities, FAQ, CTA — plus the products
          overview page. Structured edits, instant live results.
        </p>
      </header>

      <ul className="overflow-hidden rounded-2xl border border-navy/10 bg-white">
        {PRODUCT_ENTRIES.map((entry) => {
          const doc = byKey.get(entry.docKey);
          const editKey = entry.docKey.startsWith("product:")
            ? entry.docKey.slice(8)
            : entry.docKey;
          return (
            <li
              key={entry.docKey}
              className="flex flex-col gap-3 border-b border-navy/[0.07] px-4 py-4 last:border-b-0 sm:flex-row sm:items-center sm:gap-4 sm:px-5"
            >
              <div className="min-w-0 flex-1">
                <p className="text-[15px] font-bold text-navy">{entry.title}</p>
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
                  href={`/admin/products/${editKey}`}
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
