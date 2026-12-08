import Link from "next/link";
import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";
import type { CaseStudiesPageData } from "./data";
import { CaseStudyList } from "./list";

/**
 * Case Studies index page — /case-studies (client request, 2026-12-08:
 * "Brainstation-23.com এর অনুকরণে আমাদের এখানে কেস স্টাডী সেকশনটা বানাও").
 *
 * Same section language as the /products page template:
 *   • HERO (dark navy) — breadcrumb, eyebrow, headline, intro, the
 *     company-true stat strip. <Header live /> so the pill behaves
 *     exactly like home.
 *   • INDEX (light #d9eaf3 canvas) — the reference site's filterable
 *     case-study list (Topics/Industry chips with live counts, entries
 *     with date · reading time · tags), rebuilt in our own cards.
 *   • CTA — navy promo card (the FAQ/industry promo language).
 *
 * Single responsive template: single column under md, grids from md up.
 */

export function CaseStudiesPage({ page }: { page: CaseStudiesPageData }) {
  return (
    <>
      <Header live />
      <main className="flex-1">
        {/* ── HERO ── */}
        <section
          id="top"
          data-header-theme="dark"
          className="relative overflow-hidden bg-navy-deep text-white"
        >
          {/* brand blooms — mirrored from home/industry heroes */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-56 right-[-10%] h-[34rem] w-[70vw] rounded-full opacity-25 blur-3xl"
            style={{
              background:
                "radial-gradient(closest-side, rgba(245,165,36,0.35), rgba(7,15,32,0))",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[-20%] left-[-10%] h-[26rem] w-[50vw] rounded-full opacity-30 blur-3xl"
            style={{
              background:
                "radial-gradient(closest-side, rgba(27,58,128,0.55), rgba(7,15,32,0))",
            }}
          />

          <div className="relative mx-auto max-w-[1400px] px-5 pb-16 pt-28 md:px-10 md:pb-24 md:pt-40">
            {/* breadcrumb */}
            <nav aria-label="Breadcrumb" className="mb-6">
              <ol className="flex flex-wrap items-center gap-2 text-xs text-white/50">
                <li>
                  <Link href="/" className="transition-colors hover:text-white">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-white/80">
                  {page.hero.breadcrumb}
                </li>
              </ol>
            </nav>

            <p className="flex items-center gap-2.5 text-[11px] font-medium uppercase tracking-[0.22em] text-white/60">
              <span className="bg-orange-brand h-px w-4 shrink-0" aria-hidden="true" />
              {page.hero.eyebrow}
            </p>
            <h1 className="font-heading mt-4 max-w-[820px] text-4xl font-semibold leading-[1.06] tracking-tight sm:text-5xl md:text-6xl">
              {page.hero.headline}{" "}
              <span className="text-white/45">{page.hero.accent}</span>
            </h1>
            <p className="mt-6 max-w-[640px] leading-relaxed text-white/65">
              {page.hero.intro}
            </p>

            {/* stat strip — company-true facts */}
            <div className="mt-10 grid gap-4 border-t border-white/10 pt-8 sm:grid-cols-3">
              {page.hero.statStrip.map((s) => (
                <div key={s.label} className="flex items-baseline gap-3">
                  <span className="font-heading text-2xl font-semibold text-white">
                    {s.value}
                  </span>
                  <span className="text-[12.5px] leading-snug text-white/55">
                    {s.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── INDEX — the filterable case-study list ── */}
        <section className="bg-[#d9eaf3] py-16 md:py-24">
          <div className="mx-auto max-w-[1400px] px-5 md:px-10">
            <CaseStudyList cases={page.cases} />
          </div>
        </section>

        {/* ── CTA — navy promo card ── */}
        <section className="bg-navy-deep py-16 md:py-24">
          <div className="mx-auto max-w-[1400px] px-5 md:px-10">
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-navy-soft px-6 py-10 md:px-12 md:py-14">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-30 blur-3xl"
                style={{
                  background:
                    "radial-gradient(closest-side, rgba(245,165,36,0.4), rgba(7,15,32,0))",
                }}
              />
              <div className="relative flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
                <div className="max-w-[620px]">
                  <h2 className="font-heading text-2xl font-semibold leading-tight text-white md:text-3xl">
                    {page.cta.title}
                  </h2>
                  <p className="mt-3 leading-relaxed text-white/65">
                    {page.cta.body}
                  </p>
                </div>
                <Link
                  href="/contact"
                  className="bg-orange-brand inline-flex shrink-0 items-center gap-2 rounded-full px-7 py-3.5 text-[14px] font-semibold text-navy-deep transition-transform hover:scale-[1.02]"
                >
                  {page.cta.button}
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
