import Link from "next/link";
import { getDb } from "@/lib/db";
import { LeadActions } from "@/components/admin/lead-actions";

export const dynamic = "force-dynamic";

/**
 * Leads — the inquiry pipeline. Every contact-form submission lands here
 * (POST /api/leads → SQLite). Tab filters by status; each row expands to
 * the full brief. Responsive: cards on mobile, richer rows from sm up.
 */

const TABS = ["all", "new", "read", "replied", "archived"] as const;

const STATUS_STYLE: Record<string, string> = {
  new: "bg-orange-brand/15 text-[#8a5a00] border-orange-brand/40",
  read: "bg-blue-500/10 text-blue-700 border-blue-500/30",
  replied: "bg-emerald-500/10 text-emerald-700 border-emerald-500/30",
  archived: "bg-navy/5 text-ink/50 border-navy/15",
};

export default async function AdminLeadsPage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string }>;
}) {
  const db = getDb();
  const { tab } = await searchParams;
  const active = TABS.includes(tab as (typeof TABS)[number]) ? tab : "all";

  const leads = await db.lead.findMany({
    where: active === "all" ? {} : { status: active },
    orderBy: { createdAt: "desc" },
  });
  const counts = await db.lead.groupBy({ by: ["status"], _count: true });
  const countOf = (s: string) =>
    counts.find((c) => c.status === s)?._count ?? 0;
  // (audit 2026-12-12) the old guard — Object.values(countOf).length —
  // measured a FUNCTION (always empty) so the All tab showed 0 even when
  // leads existed. Reduce with an init of 0 instead: correct when there
  // are counts, correct on an empty inbox, never throws.
  const total = counts.reduce((acc, c) => acc + c._count, 0);

  return (
    <div>
      <header className="mb-6">
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-ink/50">
          Inbox
        </p>
        <h1 className="font-heading mt-1 text-2xl font-bold tracking-tight text-navy sm:text-3xl">
          Leads
        </h1>
        <p className="mt-1.5 max-w-xl text-[13.5px] leading-relaxed text-ink/60">
          Contact-form submissions, captured in the database the moment a
          visitor sends them — triage by status and keep the pipeline clean.
        </p>
      </header>

      {/* status tabs */}
      <div className="mb-5 flex flex-wrap gap-1.5">
        {TABS.map((t) => {
          const n = t === "all" ? total : countOf(t);
          const on = t === active;
          return (
            <Link
              key={t}
              href={t === "all" ? "/admin/leads" : `/admin/leads?tab=${t}`}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[12.5px] font-semibold capitalize transition-colors ${
                on
                  ? "border-navy bg-navy text-white"
                  : "border-navy/15 bg-white text-ink/60 hover:border-navy/35 hover:text-navy"
              }`}
            >
              {t}
              <span
                className={`rounded-full px-1.5 py-px text-[10.5px] ${
                  on ? "bg-white/20 text-white" : "bg-navy/[0.06] text-ink/50"
                }`}
              >
                {n}
              </span>
            </Link>
          );
        })}
      </div>

      {leads.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-navy/15 bg-white/60 p-10 text-center">
          <p className="text-[14px] font-semibold text-navy">
            {active === "all" ? "No leads yet" : `No ${active} leads`}
          </p>
          <p className="mx-auto mt-1 max-w-md text-[12.5px] leading-relaxed text-ink/55">
            The public contact form writes here instantly — submit one from
            the live site to see the flow end to end.
          </p>
        </div>
      ) : (
        <ul className="flex flex-col gap-3">
          {leads.map((l) => (
            <li
              key={l.id}
              className="rounded-2xl border border-navy/10 bg-white p-4 sm:p-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-[15px] font-bold text-navy">{l.name}</p>
                  <a
                    href={`mailto:${l.email}`}
                    className="mt-0.5 block break-all text-[13px] font-medium text-ink/60 transition-colors hover:text-navy"
                  >
                    {l.email}
                  </a>
                </div>
                <span
                  className={`inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-semibold capitalize ${
                    STATUS_STYLE[l.status] ?? STATUS_STYLE.archived
                  }`}
                >
                  {l.status}
                </span>
              </div>

              <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-[12.5px] text-ink/60">
                <span>
                  <span className="font-semibold text-ink/75">Service:</span>{" "}
                  {l.service}
                </span>
                <span>
                  <span className="font-semibold text-ink/75">Budget:</span>{" "}
                  {l.budget}
                </span>
                <span>
                  <span className="font-semibold text-ink/75">Sent:</span>{" "}
                  {new Date(l.createdAt).toLocaleString("en-GB", {
                    dateStyle: "medium",
                    timeStyle: "short",
                  })}
                </span>
              </div>

              <p className="mt-3 whitespace-pre-line rounded-xl bg-navy/[0.03] p-3.5 text-[13.5px] leading-relaxed text-ink/80">
                {l.details}
              </p>

              <div className="mt-3.5 border-t border-navy/[0.07] pt-3.5">
                <LeadActions id={l.id} status={l.status} />
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
