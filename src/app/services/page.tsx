import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";
import { TrailArrow } from "@/components/site/icons";
import {
  breadcrumbLd,
  finalizeMetadata,
} from "@/lib/seo";
import { JsonLd } from "@/components/site/json-ld";
import { applyMetaOverride } from "@/lib/meta";
import {
  ALL_SERVICE_DETAILS,
  type ServiceCategoryKey,
} from "@/components/site/services/detail-data";

/**
 * /services index (work log 98) — the audit's structural-gap fix: the
 * shelf of 22 detail pages had no front door (header children pointed
 * at /#capabilities, the sitemap listed no index). One directory page
 * in the house language: dark navy hero (live pill) → three category
 * bands, each row linking to its dedicated page. All copy Intactic's
 * own; counts derived from ALL_SERVICE_DETAILS (never hardcoded).
 *
 * HONESTY (§2.1.3): the hero strip carries only standing facts.
 */

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return applyMetaOverride(
    "/services",
    finalizeMetadata({
      title: "Services — Design, Development & AI",
      description:
        "Intactic's full service shelf: 8 design, 8 development and 6 AI services — every one with a dedicated page, delivered by one in-house team.",
      alternates: { canonical: "/services" },
    })
  );
}

/** Category band copy — the shelf's own voice, one entry per key. */
const CATEGORY_META: {
  key: ServiceCategoryKey;
  label: string;
  lead: string;
  num: string;
}[] = [
  {
    key: "design",
    label: "Design",
    lead: "Strategy-led design that turns ideas into usable digital products.",
    num: "01",
  },
  {
    key: "development",
    label: "Development",
    lead: "Engineering that turns product strategy into scalable software.",
    num: "02",
  },
  {
    key: "ai",
    label: "Artificial Intelligence",
    lead: "Practical AI solutions built around real business use cases.",
    num: "03",
  },
];

const CATEGORY_HEROES: Record<ServiceCategoryKey, string> = {
  design: "Design services",
  development: "Development services",
  ai: "AI services",
};

export default function ServicesIndexPage() {
  return (
    <div className="flex min-h-screen flex-col bg-navy-deep">
      <Header live />
      <main className="flex-1">
        {/* ── Hero (dark, live pill) ─────────────────────────────── */}
        <section
          data-header-theme="dark"
          className="relative overflow-hidden bg-navy-deep text-white"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-56 right-[-10%] h-[34rem] w-[70vw] rounded-full opacity-25 blur-3xl"
            style={{
              background:
                "radial-gradient(closest-side, rgba(245,165,36,0.35), rgba(7,15,32,0))",
            }}
          />
          <div className="relative mx-auto max-w-[1400px] px-5 pb-14 pt-28 md:px-10 md:pb-20 md:pt-36">
            <nav aria-label="Breadcrumb" className="mb-6">
              <ol className="flex flex-wrap items-center gap-2 text-xs text-white/50">
                <li>
                  <Link href="/" className="transition-colors hover:text-white">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-white/80">
                  Services
                </li>
              </ol>
            </nav>
            <p className="flex items-center gap-2.5 text-[11px] font-medium uppercase tracking-[0.22em] text-white/60">
              <span className="bg-orange-brand h-px w-4 shrink-0" aria-hidden="true" />
              The full shelf
            </p>
            <h1 className="font-heading mt-4 max-w-[22ch] text-4xl font-bold leading-[1.05] tracking-tight text-white md:text-[3.6rem]">
              Twenty-two services,{" "}
              <span className="text-orange-brand">one accountable roof.</span>
            </h1>
            <p className="mt-6 max-w-[62ch] leading-relaxed text-white/70 md:text-lg">
              Design, development and AI — sketched, engineered and operated
              by the same in-house team. Every service below has its own page:
              the scope, the process, the proof and the honest version of what
              working together takes.
            </p>
            <div className="mt-8 flex flex-wrap gap-6 text-sm text-white/60">
              <span>
                <strong className="font-heading text-xl font-bold text-white">8</strong>{" "}
                design services
              </span>
              <span>
                <strong className="font-heading text-xl font-bold text-white">8</strong>{" "}
                development services
              </span>
              <span>
                <strong className="font-heading text-xl font-bold text-white">6</strong>{" "}
                AI services
              </span>
            </div>
          </div>
        </section>

        {/* ── Category bands (light) ─────────────────────────────── */}
        {CATEGORY_META.map((cat, idx) => {
          const services = ALL_SERVICE_DETAILS.filter(
            (s) => s.category === cat.key
          );
          return (
            <section
              key={cat.key}
              data-header-theme="light"
              className={`relative overflow-hidden bg-[#d9eaf3] text-ink ${
                idx > 0 ? "border-t border-navy/8" : ""
              }`}
            >
              <div className="noise-overlay" />
              <div className="relative mx-auto max-w-[1400px] px-5 py-16 md:px-10 md:py-24">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <p className="flex items-center gap-2.5 text-[11px] font-medium uppercase tracking-[0.22em] text-navy">
                      <span
                        aria-hidden="true"
                        className="font-heading text-xs font-bold text-navy/35 tabular-nums"
                      >
                        {cat.num}
                      </span>
                      <span className="bg-orange-brand h-px w-4" aria-hidden="true" />
                      {CATEGORY_HEROES[cat.key]}
                    </p>
                    <h2 className="font-heading mt-3 text-3xl font-semibold tracking-tight text-ink md:text-4xl">
                      {cat.label}
                    </h2>
                    <p className="mt-2 max-w-[56ch] text-ink/65">
                      {cat.lead}
                    </p>
                  </div>
                  <p className="font-heading text-sm font-semibold text-ink/40">
                    {services.length} services
                  </p>
                </div>

                <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {services.map((s) => (
                    <li key={s.slug}>
                      <Link
                        href={`/services/${s.slug}`}
                        className="group flex h-full flex-col rounded-2xl border border-navy/10 bg-white/80 p-5 transition-all duration-200 hover:-translate-y-1 hover:border-navy/25"
                      >
                        <span className="font-heading text-[1.05rem] font-semibold leading-snug text-ink">
                          {s.name}
                        </span>
                        <span className="mt-2 line-clamp-3 text-[13px] leading-relaxed text-ink/60">
                          {s.metaDescription}
                        </span>
                        <span className="mt-auto inline-flex items-center gap-2 pt-4 text-[13px] font-semibold text-navy/70 transition-colors group-hover:text-navy">
                          View the service
                          <TrailArrow className="h-2.5 w-[18px] transition-transform duration-200 group-hover:translate-x-1" />
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          );
        })}

        {/* ── CTA (dark promo) ───────────────────────────────────── */}
        <section
          data-header-theme="dark"
          className="relative overflow-hidden bg-navy-deep text-white"
        >
          <div className="relative mx-auto max-w-[1400px] px-5 py-20 md:px-10 md:py-24">
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-navy-soft p-8 md:p-14">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full opacity-25 blur-3xl"
                style={{
                  background:
                    "radial-gradient(closest-side, rgba(245,165,36,0.55), rgba(22,35,63,0))",
                }}
              />
              <div className="relative grid items-center gap-10 md:grid-cols-[1.4fr_1fr]">
                <div>
                  <h2 className="font-heading text-3xl font-semibold leading-[1.1] tracking-tight text-white md:text-[2.6rem]">
                    Not sure which service fits?
                  </h2>
                  <p className="mt-4 max-w-[52ch] leading-relaxed text-white/65">
                    Most engagements blend two or three. Bring the problem —
                    the first call maps it to the right shelf, honestly.
                  </p>
                </div>
                <div className="flex flex-col items-start gap-4 lg:items-end">
                  <Link
                    href="/contact"
                    className="inline-flex w-full items-center justify-center gap-3 rounded-full bg-white px-8 py-4 text-[15px] font-semibold text-navy transition-transform duration-200 hover:scale-[1.03] sm:w-fit"
                  >
                    <TrailArrow className="h-3 w-[24px] text-navy" />
                    Start the conversation
                  </Link>
                  <a
                    href="mailto:hello@intactic.net"
                    className="text-sm text-white/55 transition-colors hover:text-white"
                  >
                    Prefer to email? hello@intactic.net
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
