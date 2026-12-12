import Link from "next/link";
import { ArrowRight, Building2, Inbox, Package } from "lucide-react";
import { getDb } from "@/lib/db";
import { getIndustries } from "@/lib/content";
import { PRODUCT_ENTRIES } from "@/lib/admin-content";

export const dynamic = "force-dynamic";

/**
 * SiteControl dashboard — the operational pulse: lead pipeline, content
 * documents under management, and the freshest inquiries first.
 */

const STATUS_STYLE: Record<string, string> = {
  new: "bg-orange-brand/15 text-[#8a5a00] border-orange-brand/40",
  read: "bg-blue-500/10 text-blue-700 border-blue-500/30",
  replied: "bg-emerald-500/10 text-emerald-700 border-emerald-500/30",
  archived: "bg-navy/5 text-ink/50 border-navy/15",
};

function StatCard({
  label,
  value,
  sub,
  href,
  Icon,
}: {
  label: string;
  value: number | string;
  sub: string;
  href: string;
  Icon: React.ComponentType<{ className?: string }>;
}) {
  return (
    <Link
      href={href}
      className="group rounded-2xl border border-navy/10 bg-white p-5 transition-colors hover:border-orange-brand/50"
    >
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-ink/50">
          {label}
        </span>
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-navy/[0.04] text-navy/60 transition-colors group-hover:bg-orange-brand/15 group-hover:text-[#8a5a00]">
          <Icon className="h-4 w-4" />
        </span>
      </div>
      <p className="font-heading mt-2 text-3xl font-bold tracking-tight text-navy">
        {value}
      </p>
      <p className="mt-1 flex items-center gap-1 text-[12px] text-ink/50">
        {sub}
        <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
      </p>
    </Link>
  );
}

export default async function AdminDashboard() {
  const db = getDb();
  const [leadsTotal, leadsNew, leadsReplied, industries, recentLeads] =
    await Promise.all([
      db.lead.count(),
      db.lead.count({ where: { status: "new" } }),
      db.lead.count({ where: { status: "replied" } }),
      getIndustries(),
      db.lead.findMany({ orderBy: { createdAt: "desc" }, take: 5 }),
    ]);

  return (
    <div>
      <header className="mb-7">
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-ink/50">
          SiteControl
        </p>
        <h1 className="font-heading mt-1 text-2xl font-bold tracking-tight text-navy sm:text-3xl">
          Dashboard
        </h1>
        <p className="mt-1.5 max-w-xl text-[13.5px] leading-relaxed text-ink/60">
          Every change you save in this panel is live on the public site on
          the visitor&apos;s next request — instant, with no deploy and no
          git in the loop.
        </p>
      </header>

      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <StatCard
          label="New leads"
          value={leadsNew}
          sub="Awaiting first look"
          href="/admin/leads"
          Icon={Inbox}
        />
        <StatCard
          label="Total leads"
          value={leadsTotal}
          sub={`${leadsReplied} replied`}
          href="/admin/leads"
          Icon={Inbox}
        />
        <StatCard
          label="Industries"
          value={industries.length}
          sub="Live industry pages"
          href="/admin/industries"
          Icon={Building2}
        />
        <StatCard
          label="Products"
          value={PRODUCT_ENTRIES.filter((e) => e.docKey !== "products_index").length}
          sub="+ the overview page"
          href="/admin/products"
          Icon={Package}
        />
      </div>

      <section className="mt-8">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-heading text-[15px] font-bold text-navy">
            Latest inquiries
          </h2>
          <Link
            href="/admin/leads"
            className="flex items-center gap-1 text-[12.5px] font-semibold text-navy/70 transition-colors hover:text-navy"
          >
            All leads <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {recentLeads.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-navy/15 bg-white/60 p-8 text-center">
            <p className="text-[14px] font-semibold text-navy">
              No inquiries yet
            </p>
            <p className="mx-auto mt-1 max-w-md text-[12.5px] leading-relaxed text-ink/55">
              Submissions from the public contact form land here in real
              time — name, service, budget and the full project brief.
            </p>
          </div>
        ) : (
          <ul className="overflow-hidden rounded-2xl border border-navy/10 bg-white">
            {recentLeads.map((l) => (
              <li
                key={l.id}
                className="flex flex-col gap-2 border-b border-navy/[0.07] px-4 py-3.5 last:border-b-0 sm:flex-row sm:items-center sm:gap-4"
              >
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[14px] font-semibold text-navy">
                    {l.name}
                    <span className="ml-2 text-[12px] font-normal text-ink/50">
                      {l.email}
                    </span>
                  </p>
                  <p className="mt-0.5 truncate text-[12.5px] text-ink/55">
                    {l.service} · {l.budget}
                  </p>
                </div>
                <span
                  className={`inline-flex w-fit rounded-full border px-2.5 py-0.5 text-[11px] font-semibold capitalize ${
                    STATUS_STYLE[l.status] ?? STATUS_STYLE.archived
                  }`}
                >
                  {l.status}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
