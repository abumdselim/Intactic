import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { getDb } from "@/lib/db";
import { INDUSTRIES } from "@/components/site/industries/data";
import { PublishToggle } from "@/components/admin/publish-toggle";
import { AddIndustryForm } from "@/components/admin/add-industry-form";
import { DeleteDocButton } from "@/components/admin/delete-doc-button";

export const dynamic = "force-dynamic";

/**
 * Industries manager (work log 90, audit P6) — the union of the code
 * industries AND every industry created in the admin (those render with
 * a "created in admin" badge and can be deleted; deleting removes the
 * page from the site since no code counterpart exists).
 */
export default async function AdminIndustriesPage() {
  const db = getDb();
  const docs = await db.contentDoc.findMany({
    where: { key: { startsWith: "industry:" } },
  });
  const bySlug = new Map(docs.map((d) => [d.key.slice(9), d]));
  const codeSlugs = new Set(INDUSTRIES.map((i) => i.slug));

  // industries created in the admin (audit P6) — no code counterpart
  const adminCreated = docs
    .filter((d) => !codeSlugs.has(d.key.slice(9)))
    .map((d) => {
      let name = d.key.slice(9);
      try {
        const parsed = JSON.parse(d.dataJson) as { name?: string };
        if (parsed.name) name = parsed.name;
      } catch {
        /* fall back to slug */
      }
      return { slug: d.key.slice(9), name, doc: d };
    });

  return (
    <div>
      <header className="mb-6">
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-ink/50">
          Content
        </p>
        <h1 className="font-heading mt-1 text-2xl font-bold tracking-tight text-navy sm:text-3xl">
          Industries
        </h1>
        <p className="mt-1.5 max-w-xl text-[13.5px] leading-relaxed text-ink/60">
          Every industry page&apos;s full copy — hero, stats, challenges,
          approach, deliverables, CTA — editable as structured forms. Saves
          are live on the public page the moment they land.
        </p>
      </header>

      <AddIndustryForm />

      <ul className="overflow-hidden rounded-2xl border border-navy/10 bg-white">
        {INDUSTRIES.map((ind) => {
          const doc = bySlug.get(ind.slug);
          return (
            <li
              key={ind.slug}
              className="flex flex-col gap-3 border-b border-navy/[0.07] px-4 py-4 last:border-b-0 sm:flex-row sm:items-center sm:gap-4 sm:px-5"
            >
              <div className="min-w-0 flex-1">
                <p className="text-[15px] font-bold text-navy">{ind.name}</p>
                <p className="mt-0.5 truncate text-[12.5px] text-ink/55">
                  /industries/{ind.slug} ·{" "}
                  {doc
                    ? `DB copy updated ${new Date(doc.updatedAt).toLocaleDateString("en-GB")}`
                    : "serving code data"}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex flex-col items-center gap-1">
                  <PublishToggle
                    docKey={`industry:${ind.slug}`}
                    published={doc?.published ?? true}
                  />
                  <span className="text-[9.5px] font-semibold uppercase tracking-[0.14em] text-ink/40">
                    {doc ? (doc.published ? "Live" : "Hidden") : "Live"}
                  </span>
                </div>
                <a
                  href={`/industries/${ind.slug}`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`View ${ind.name} live`}
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-navy/15 text-ink/55 transition-colors hover:border-orange-brand/60 hover:text-navy"
                >
                  <ExternalLink className="h-4 w-4" />
                </a>
                <Link
                  href={`/admin/industries/${ind.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-navy px-4 py-2.5 text-[12.5px] font-bold text-white transition-opacity hover:opacity-90"
                >
                  Edit <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </li>
          );
        })}

        {adminCreated.map((r) => (
          <li
            key={r.slug}
            className="flex flex-col gap-3 border-b border-navy/[0.07] px-4 py-4 last:border-b-0 sm:flex-row sm:items-center sm:gap-4 sm:px-5"
          >
            <div className="min-w-0 flex-1">
              <p className="flex items-center gap-2 text-[15px] font-bold text-navy">
                {r.name}
                <span className="rounded-full border border-orange-brand/40 bg-orange-brand/10 px-2 py-0.5 text-[9.5px] font-semibold uppercase tracking-[0.12em] text-[#8a5a00]">
                  created in admin
                </span>
              </p>
              <p className="mt-0.5 truncate text-[12.5px] text-ink/55">
                /industries/{r.slug} ·{" "}
                {r.doc.published ? "Live" : "Hidden"} · DB copy updated{" "}
                {new Date(r.doc.updatedAt).toLocaleDateString("en-GB")}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex flex-col items-center gap-1">
                <PublishToggle
                  docKey={`industry:${r.slug}`}
                  published={r.doc.published}
                />
                <span className="text-[9.5px] font-semibold uppercase tracking-[0.14em] text-ink/40">
                  {r.doc.published ? "Live" : "Hidden"}
                </span>
              </div>
              <a
                href={`/industries/${r.slug}`}
                target="_blank"
                rel="noreferrer"
                aria-label={`View ${r.name} live`}
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-navy/15 text-ink/55 transition-colors hover:border-orange-brand/60 hover:text-navy"
              >
                <ExternalLink className="h-4 w-4" />
              </a>
              <DeleteDocButton kind="industry" slug={r.slug} title={r.name} />
              <Link
                href={`/admin/industries/${r.slug}`}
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
