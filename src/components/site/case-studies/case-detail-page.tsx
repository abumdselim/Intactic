import Link from "next/link";
import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";
import type { CaseStudyDetail } from "./data";
import { TrailArrow } from "../icons";

/**
 * Generic case-study detail template — one shared renderer for every
 * /case-studies/<slug> route (client request, 2026-12-08: first
 * Chattametro.com, then Shamlai and Ainangon — "রেপো ও PAT এমনকি
 * বিস্তারিত ও তো তোমার কাছে আছে").
 *
 * Section language (the products flagship page recipe, carried over):
 *   • HERO (dark) — eyebrow, headline, one line, chips, the hero
 *     medallion and the honest fact strip.
 *   • OVERVIEW (light) — two-paragraph lead.
 *   • CHALLENGE (dark) — numbered cards on the hairline grid.
 *   • SOLUTION (light) — numbered "what we built" blocks.
 *   • RESULTS (paper) — the honest production-facts list (no invented
 *     metrics — the site's honesty rule, §2.1.3).
 *   • STACK (dark) — quiet chip strip + why.
 *   • CTA (navy promo) — contact + back to the index.
 *
 * Single responsive template: single column under md, grids from md up.
 */

/* ── Section heading — the shared page language ── */

function SectionHeading({
  eyebrow,
  title,
  accent,
  dark = false,
}: {
  eyebrow: string;
  title: string;
  accent: string;
  dark?: boolean;
}) {
  return (
    <div className="max-w-[760px]">
      <p
        className={`flex items-center gap-2.5 text-[11px] font-medium uppercase tracking-[0.22em] ${
          dark ? "text-white/55" : "text-navy"
        }`}
      >
        <span className="bg-orange-brand h-px w-4 shrink-0" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2
        className={`font-heading mt-4 text-3xl font-semibold leading-[1.1] tracking-tight sm:text-4xl md:text-5xl ${
          dark ? "text-white" : "text-ink"
        }`}
      >
        {title} <span className={dark ? "text-white/45" : "text-ink/45"}>{accent}</span>
      </h2>
    </div>
  );
}

export function CaseDetailPage({ data }: { data: CaseStudyDetail }) {
  const c = data;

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

          <div className="relative mx-auto grid max-w-[1400px] items-center gap-10 px-5 pb-16 pt-28 md:grid-cols-[1.1fr_0.9fr] md:px-10 md:pb-24 md:pt-40 lg:gap-14">
            <div>
              <nav aria-label="Breadcrumb" className="mb-6">
                <ol className="flex flex-wrap items-center gap-2 text-xs text-white/50">
                  <li>
                    <Link href="/" className="transition-colors hover:text-white">
                      Home
                    </Link>
                  </li>
                  <li aria-hidden="true">/</li>
                  <li>
                    <Link href="/case-studies" className="transition-colors hover:text-white">
                      Case Studies
                    </Link>
                  </li>
                  <li aria-hidden="true">/</li>
                  <li aria-current="page" className="text-white/80">
                    {c.name}
                  </li>
                </ol>
              </nav>

              <p className="flex items-center gap-2.5 text-[11px] font-medium uppercase tracking-[0.22em] text-white/60">
                <span className="bg-orange-brand h-px w-4 shrink-0" aria-hidden="true" />
                {c.hero.eyebrow}
              </p>
              <h1 className="font-heading mt-4 text-4xl font-semibold leading-[1.06] tracking-tight sm:text-5xl md:text-6xl">
                {c.hero.headline}{" "}
                <span className="text-white/45">{c.hero.accent}</span>
              </h1>
              <p className="mt-6 max-w-[620px] leading-relaxed text-white/65">
                {c.hero.line}
              </p>

              <div className="mt-7 flex flex-wrap gap-2">
                {c.hero.chips.map((chip) => (
                  <span
                    key={chip}
                    className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-[12px] font-medium text-white/75"
                  >
                    {chip}
                  </span>
                ))}
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                {c.liveUrl ? (
                  <a
                    href={c.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="bg-orange-brand inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-[14px] font-semibold text-navy-deep transition-transform hover:scale-[1.02]"
                  >
                    {c.liveLabel ?? `Visit ${c.liveUrl}`}
                    <TrailArrow className="h-4 w-4" />
                  </a>
                ) : null}
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-3.5 text-[14px] font-semibold text-white/85 transition-colors hover:border-white/45"
                >
                  Build one like it
                </Link>
              </div>
            </div>

            {/* hero medallion — the case study's visual */}
            <div className="mx-auto w-full max-w-[440px] md:justify-self-end">
              <div
                className={`overflow-hidden rounded-3xl border border-white/10 bg-white shadow-[0_40px_100px_-40px_rgba(2,8,20,0.6)] ${
                  c.heroImage.fit === "contain" ? "p-8" : ""
                }`}
              >
                <img
                  src={c.heroImage.src}
                  alt={c.heroImage.alt}
                  width={c.heroImage.width}
                  height={c.heroImage.height}
                  className={`block h-auto w-full ${
                    c.heroImage.fit === "contain" ? "object-contain" : "object-cover"
                  }`}
                />
              </div>
            </div>
          </div>

          {/* fact strip */}
          <div className="relative border-t border-white/10">
            <div className="mx-auto grid max-w-[1400px] gap-6 px-5 py-8 sm:grid-cols-2 md:grid-cols-4 md:px-10">
              {c.facts.map((f) => (
                <div key={f.label} className="flex items-baseline gap-3">
                  <span className="font-heading text-3xl font-semibold text-white">
                    {f.value}
                  </span>
                  <span className="text-[12.5px] leading-snug text-white/55">
                    {f.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── OVERVIEW — light ── */}
        <section className="bg-[#d9eaf3] py-16 md:py-24">
          <div className="mx-auto max-w-[1400px] px-5 md:px-10">
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
              <SectionHeading
                eyebrow={c.overview.eyebrow}
                title={c.overview.title}
                accent={c.overview.accent}
              />
              <div className="space-y-5 leading-relaxed text-ink/70 lg:pt-2">
                {c.overview.body?.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── CHALLENGE — dark ── */}
        <section className="bg-navy-deep py-16 md:py-24">
          <div className="mx-auto max-w-[1400px] px-5 md:px-10">
            <SectionHeading
              eyebrow={c.challenge.eyebrow}
              title={c.challenge.title}
              accent={c.challenge.accent}
              dark
            />
            <div className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 md:grid-cols-2">
              {c.challenge.bullets?.map((b, i) => (
                <div key={b.title} className="bg-navy-soft p-7 md:p-9">
                  <span className="font-heading text-[13px] font-semibold tracking-[0.2em] text-white/35">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-heading mt-3 text-xl font-semibold text-white">
                    {b.title}
                  </h3>
                  <p className="mt-3 text-[14.5px] leading-relaxed text-white/60">
                    {b.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── SOLUTION — light ── */}
        <section className="bg-[#d9eaf3] py-16 md:py-24">
          <div className="mx-auto max-w-[1400px] px-5 md:px-10">
            <SectionHeading
              eyebrow={c.solution.eyebrow}
              title={c.solution.title}
              accent={c.solution.accent}
            />
            <div className="mt-12 space-y-px overflow-hidden rounded-3xl border border-navy/10">
              {c.solution.bullets?.map((b, i) => (
                <div
                  key={b.title}
                  className={`grid gap-4 bg-white p-7 md:grid-cols-[auto_1fr] md:gap-8 md:p-9 ${
                    i % 2 === 1 ? "bg-[#f2f8fc]" : ""
                  }`}
                >
                  <span className="font-heading text-[13px] font-semibold tracking-[0.2em] text-navy/35 md:pt-1">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-heading text-xl font-semibold text-ink">
                      {b.title}
                    </h3>
                    <p className="mt-3 max-w-[820px] text-[14.5px] leading-relaxed text-ink/65">
                      {b.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── RESULTS — paper ── */}
        <section className="bg-white py-16 md:py-24">
          <div className="mx-auto max-w-[1400px] px-5 md:px-10">
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
              <div>
                <SectionHeading
                  eyebrow={c.results.eyebrow}
                  title={c.results.title}
                  accent={c.results.accent}
                />
                <p className="mt-5 leading-relaxed text-ink/60">{c.results.intro}</p>
              </div>
              <ul className="space-y-4 lg:pt-2">
                {c.results.bullets?.map((r) => (
                  <li key={r} className="flex gap-3.5">
                    <span
                      className="bg-orange-brand mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full"
                      aria-hidden="true"
                    />
                    <span className="leading-relaxed text-ink/70">{r}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ── STACK — dark chip strip ── */}
        <section className="bg-navy-deep py-16 md:py-24">
          <div className="mx-auto max-w-[1400px] px-5 md:px-10">
            <SectionHeading
              eyebrow={c.stack.eyebrow}
              title={c.stack.title}
              accent={c.stack.accent}
              dark
            />
            <p className="mt-5 max-w-[720px] leading-relaxed text-white/60">
              {c.stack.intro}
            </p>
            <div className="mt-9 flex flex-wrap gap-2.5">
              {c.stack.chips.map((chip) => (
                <span
                  key={chip}
                  className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-[13px] font-medium text-white/75"
                >
                  {chip}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA — navy promo ── */}
        <section className="bg-navy-soft py-16 md:py-24">
          <div className="mx-auto max-w-[1400px] px-5 md:px-10">
            <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
              <div className="max-w-[620px]">
                <p className="flex items-center gap-2.5 text-[11px] font-medium uppercase tracking-[0.22em] text-white/55">
                  <span className="bg-orange-brand h-px w-4 shrink-0" aria-hidden="true" />
                  Next
                </p>
                <h2 className="font-heading mt-4 text-2xl font-semibold leading-tight text-white md:text-3xl">
                  The same team can build yours.
                </h2>
                <p className="mt-3 leading-relaxed text-white/65">
                  Platform, product or marketplace — the discipline that carried{" "}
                  {c.name} from sketch to production is the one we bring to every
                  engagement.
                </p>
              </div>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="bg-orange-brand inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-[14px] font-semibold text-navy-deep transition-transform hover:scale-[1.02]"
                >
                  Start a conversation
                  <TrailArrow className="h-4 w-4" />
                </Link>
                <Link
                  href="/case-studies"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-3.5 text-[14px] font-semibold text-white/85 transition-colors hover:border-white/45"
                >
                  All case studies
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
