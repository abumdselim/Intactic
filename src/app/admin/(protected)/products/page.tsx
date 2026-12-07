import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { getDb } from "@/lib/db";
import { PublishToggle } from "@/components/admin/publish-toggle";

export const dynamic = "force-dynamic";

/**
 * Products manager — two live documents:
 *   product:shamlai   → the flagship's deep page (/products/shamlai)
 *   products_index    → the /products overview page
 */
export default async function AdminProductsPage() {
  const db = getDb();
  const [shamlai, index] = await Promise.all([
    db.contentDoc.findUnique({ where: { key: "product:shamlai" } }),
    db.contentDoc.findUnique({ where: { key: "products_index" } }),
  ]);

  const rows = [
    {
      key: "product:shamlai",
      name: "Shamlai — flagship page",
      path: "/products/shamlai",
      doc: shamlai,
      editHref: "/admin/products/shamlai",
    },
    {
      key: "products_index",
      name: "Products overview page",
      path: "/products",
      doc: index,
      editHref: "/admin/products/products_index",
    },
  ];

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
          The flagship product&apos;s entire story — stats, gallery
          captions, features, AI steps, realities, FAQ, CTA — plus the
          products overview page. Structured edits, instant live results.
        </p>
      </header>

      <ul className="overflow-hidden rounded-2xl border border-navy/10 bg-white">
        {rows.map((r) => (
          <li
            key={r.key}
            className="flex flex-col gap-3 border-b border-navy/[0.07] px-4 py-4 last:border-b-0 sm:flex-row sm:items-center sm:gap-4 sm:px-5"
          >
            <div className="min-w-0 flex-1">
              <p className="text-[15px] font-bold text-navy">{r.name}</p>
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
              <Link
                href={r.editHref}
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
