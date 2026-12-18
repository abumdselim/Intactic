import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";
import { Industries } from "@/components/site/industries";
import { TrailArrow } from "@/components/site/icons";
import { JsonLd } from "@/components/site/json-ld";
import { breadcrumbLd, finalizeMetadata } from "@/lib/seo";
import { applyMetaOverride } from "@/lib/meta";
import { getIndustries } from "@/lib/content";

/**
 * /industries index (work log 103): the sitemap advertised this URL and the
 * ten sector pages had no front door — the exact structural gap the
 * /services index closed (work log 98). House language: dark hero with
 * live pill → the approved "+" shelf-lattice (the homepage industries
 * redesign, emblem system v2) → the honest CTA band. DB-driven like the
 * detail pages: getIndustries() feeds the shelf, so an admin edit shows
 * here on the next visit; if the DB is unreachable the component's code
 * fallback keeps the page up.
 */
export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return applyMetaOverride(
    "/industries",
    finalizeMetadata({
      title: "Industries We Serve — Software for Your Sector",
      description:
        "From EdTech and e-commerce to legal tech and pharma — Intactic designs, engineers and runs sector-specific software for eight industries, in-house.",
      alternates: { canonical: "/industries" },
    })
  );
}

export default async function IndustriesIndexPage() {
  const industries = await getIndustries();

  return (
    <div className="flex min-h-screen flex-col bg-navy-deep">
      <Header live />
      <main className="flex-1">
        {/* ── Hero (dark, live pill) — mirrors /services' front door ── */}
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
          <div className="relative mx-auto max-w-[1400px] px-5 pb-14 pt-28 md:px-10 md:pb-16 md:pt-36">
            <nav aria-label="Breadcrumb" className="mb-6">
              <ol className="flex flex-wrap items-center gap-2 text-xs text-white/50">
                <li>
                  <Link href="/" className="transition-colors hover:text-white">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-white/80">
                  Industries
                </li>
              </ol>
            </nav>
            <p className="flex items-center gap-2.5 text-[11px] font-medium uppercase tracking-[0.22em] text-white/60">
              <span aria-hidden="true" className="bg-orange-brand h-px w-4 shrink-0" />
              Sector by sector
            </p>
            <h1 className="font-heading mt-4 max-w-[22ch] text-4xl font-bold leading-[1.05] tracking-tight text-white md:text-[3.6rem]">
              Eight sectors,{" "}
              <span className="text-orange-brand">one standard of craft.</span>
            </h1>
            <p className="mt-6 max-w-[62ch] leading-relaxed text-white/70 md:text-lg">
              EdTech to legal tech, pharma to telecom — every industry page
              below carries the same things: the sector's real workflow, the
              product we already built for it, and the honest version of what
              that engagement takes.
            </p>
            <div className="mt-8 flex flex-wrap gap-6 text-sm text-white/60">
              <span>
                <strong className="font-heading text-xl font-bold text-white">
                  {industries.length}
                </strong>{" "}
                sector pages
              </span>
              <span>
                <strong className="font-heading text-xl font-bold text-white">4</strong>{" "}
                in-house products in production
              </span>
              <span>
                <strong className="font-heading text-xl font-bold text-white">100%</strong>{" "}
                delivered by our own team
              </span>
            </div>
          </div>
        </section>

        {/* ── The shelf — the approved "+" lattice, DB-driven ────────── */}
        <Industries items={industries} />

        {/* ── CTA (honest band, same voice as /services) ─────────────── */}
        <section
          data-header-theme="dark"
          className="relative overflow-hidden border-t border-white/10 bg-navy-deep text-white"
        >
          <div className="relative mx-auto max-w-[1400px] px-5 py-20 md:px-10 md:py-24">
            <div className="grid items-center gap-8 md:grid-cols-[1.35fr_1fr] md:gap-12">
              <div>
                <h2 className="font-heading text-3xl font-semibold leading-tight text-white md:text-4xl">
                  Don't see your sector?{" "}
                  <span className="text-orange-brand">The workflow is the point.</span>
                </h2>
                <p className="mt-4 max-w-[52ch] leading-relaxed text-white/65">
                  The pages above are where we already ship. If your industry
                  runs on a different workflow, bring the problem — the first
                  call maps it honestly.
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
        </section>
      </main>
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Industries", path: "/industries" },
        ])}
      />
      <Footer />
    </div>
  );
}
