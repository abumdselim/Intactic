import Link from "next/link";
import type { ReactNode } from "react";
import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";
import { PRODUCT_ICONS } from "./icons";
import { PRODUCTS_PAGE, type ProductsPageData } from "./data";
import {
  IconDesign,
  IconLiveProduct,
  IconMail,
  IconRetention,
  IconTeam,
  PixelGrid,
  TrailArrow,
} from "../icons";

/**
 * Products page (roadmap item 2, client brief 2026-12-03: "প্রোডাক্ট পেইজ
 * টাকে প্রফেশনালি ডীজাইন করবো") — one shared template for /products,
 * built in the proven industry-detail-page design language:
 *
 *   • HERO — DARK navy like home/industry heroes, so the header pill
 *     behaves exactly like home (free cluster at first paint → pill on
 *     scroll → hide/show rhythm): the page renders <Header live />.
 *     The hero panel is the ONE signature element: a CSS "portfolio
 *     board" (window chrome + the four product rows with live pills +
 *     the company-true stat strip) — the capabilities mockup language,
 *     carried to a full page hero.
 *   • PORTFOLIO — light #d9eaf3 canvas: the four product slots as white
 *     cards (house pictogram medallion, ghost index numeral, live pill).
 *     Copy honesty: names are explicit placeholders awaiting client data
 *     (see ./data.ts); no invented metrics anywhere.
 *   • RUN — dark band: four numbered steps down a hairline spine (the
 *     industry approach-section language).
 *   • PROOF — light canvas: four "what the portfolio proves" cards with
 *     the site's own icon family, mapping each claim to a company-true
 *     fact.
 *   • CTA — navy promo card (the FAQ/industry promo language) + related
 *     chips cross-linking the site.
 *
 * Fully responsive single template (no device split needed — one design
 * scales, same as the industry pages): single column under md, grids
 * from md/lg up, hero panel stacked under the copy on phones.
 */

/* ── Hero ─────────────────────────────────────────────────── */

function HeroSection({ page }: { page: ProductsPageData }) {
  return (
    <section
      id="top"
      data-header-theme="dark"
      className="relative overflow-hidden bg-navy-deep text-white"
    >
      {/* brand blooms — the hero's quiet warmth, mirrored from home/industry */}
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
          {/* breadcrumb — quiet, above the eyebrow */}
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

          <h1 className="font-heading mt-4 max-w-[20ch] text-[2.7rem] font-bold leading-[1.05] tracking-tight text-white sm:text-6xl md:text-[4.2rem]">
            {page.hero.headline}{" "}
            <span className="text-orange-brand">{page.hero.accent}</span>
          </h1>

          <p className="mt-6 max-w-[58ch] leading-relaxed text-white/70 md:text-lg">
            {page.hero.intro}
          </p>

          {/* focus chips */}
          <ul className="mt-8 flex flex-wrap gap-2.5">
            {page.hero.chips.map((chip) => (
              <li
                key={chip}
                className="rounded-full border border-white/15 bg-white/[0.04] px-4 py-1.5 text-xs font-medium tracking-wide text-white/80"
              >
                {chip}
              </li>
            ))}
          </ul>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href="/contact"
              className="bg-orange-brand inline-flex w-fit items-center justify-center gap-3 rounded-full px-8 py-4 text-[17px] font-bold text-black transition-transform duration-200 hover:scale-[1.03]"
            >
              <TrailArrow className="h-3 w-[24px]" />
              Talk to us
            </Link>
            <Link
              href="#portfolio"
              className="inline-flex w-fit items-center justify-center gap-2.5 rounded-full border border-white/20 px-7 py-3.5 text-[15px] font-semibold text-white transition-colors duration-200 hover:border-white/50 hover:bg-white/[0.04]"
            >
              Meet the portfolio
            </Link>
          </div>
        </div>

        {/* hero panel — the CSS portfolio board (capabilities mockup
            language, carried to a full page hero). One signature element:
            window chrome, the four live rows, the honest stat strip. */}
        <div className="relative mx-auto w-full max-w-[520px] md:mx-0 md:justify-self-end">
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-navy-soft shadow-[0_50px_120px_-40px_rgba(2,8,20,0.8)]">
            {/* window chrome */}
            <div className="flex items-center gap-2 border-b border-white/10 px-5 py-3.5">
              <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
              <span className="ml-4 rounded-full bg-white/8 px-4 py-1 text-[11px] text-white/45">
                intactic — Portfolio
              </span>
            </div>

            {/* product rows */}
            <ul className="flex flex-col gap-2 p-4 md:p-5">
              {page.products.map((p) => {
                const Icon = PRODUCT_ICONS[p.icon] ?? PixelGrid;
                const row = (
                  <>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/8 text-white/85">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="font-heading block truncate text-[15px] font-medium text-white">
                        {p.name}
                      </span>
                      <span className="truncate text-[11px] text-white/45">
                        {p.line ?? `Slot ${p.index} — details coming soon`}
                      </span>
                    </span>
                    <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-2.5 py-1 text-[10px] font-medium tracking-wide text-white/80">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-orange-brand"
                      />
                      Live
                    </span>
                  </>
                );
                return (
                  <li key={p.index}>
                    {p.href ? (
                      <Link
                        href={p.href}
                        className="group flex items-center gap-3.5 rounded-xl border border-white/12 bg-white/[0.05] px-3.5 py-3 transition-colors duration-200 hover:border-white/25 hover:bg-white/[0.08] md:px-4"
                      >
                        {row}
                      </Link>
                    ) : (
                      <div className="flex items-center gap-3.5 rounded-xl border border-white/8 bg-white/[0.04] px-3.5 py-3 md:px-4">
                        {row}
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>

            {/* stat strip — company-true numbers only (§2.1.3) */}
            <div className="grid grid-cols-3 divide-x divide-white/10 border-t border-white/10">
              {page.stats.map((s) => (
                <div key={s.label} className="px-2.5 py-3.5 text-center md:px-5">
                  <p className="font-heading text-lg font-bold text-white tabular-nums md:text-2xl">
                    {s.value}
                  </p>
                  <p className="mt-0.5 text-[10px] leading-tight text-white/60 md:text-[11px]">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* floating icon medallion — mirrors the industry heroes */}
          <div className="absolute -top-5 -left-3 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/12 bg-white text-navy shadow-[0_20px_50px_-15px_rgba(2,8,20,0.7)] md:-left-6 md:h-16 md:w-16">
            <IconLiveProduct className="h-7 w-7 md:h-8 md:w-8" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Section header (shared) ──────────────────────────────── */

function SectionHeading({
  eyebrow,
  title,
  accent,
  intro,
  dark = false,
}: {
  eyebrow: string;
  title: string;
  accent: string;
  intro: string;
  dark?: boolean;
}) {
  return (
    <div className="max-w-[720px]">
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
        {title}{" "}
        <span className={dark ? "text-white/45" : "text-ink/45"}>{accent}</span>
      </h2>
      <p
        className={`mt-5 leading-relaxed ${
          dark ? "text-white/65" : "text-ink/65"
        }`}
      >
        {intro}
      </p>
    </div>
  );
}

/* ── Portfolio (light) ────────────────────────────────────── */

function PortfolioSection({ page }: { page: ProductsPageData }) {
  return (
    <section
      id="portfolio"
      data-header-theme="light"
      className="relative overflow-hidden bg-[#d9eaf3] text-ink"
    >
      <div className="noise-overlay" />
      <div className="relative mx-auto max-w-[1400px] px-5 py-20 md:px-10 md:py-28">
        <SectionHeading
          eyebrow="The portfolio"
          title={page.portfolioTitle}
          accent={page.portfolioAccent}
          intro={page.portfolioIntro}
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 md:mt-16 lg:gap-6">
          {page.products.map((p) => {
            const Icon = PRODUCT_ICONS[p.icon] ?? PixelGrid;
            const hasStory = Boolean(p.href);
            const card = (
              <>
                {/* ghost index numeral — the card's quiet signature */}
                <span
                  aria-hidden="true"
                  className="font-heading pointer-events-none absolute -right-2 -top-4 select-none text-[5.5rem] font-bold leading-none tracking-tight text-navy/[0.07] transition-colors duration-300 group-hover:text-navy/[0.11]"
                >
                  {p.index}
                </span>

                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-white">
                  <Icon className="h-6 w-6" />
                </span>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <h3 className="font-heading text-[1.3rem] font-medium leading-snug text-ink">
                    {p.name}
                  </h3>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-navy/15 bg-[#d9eaf3] px-2.5 py-1 text-[10px] font-medium tracking-wide text-navy">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-orange-brand"
                    />
                    {p.status}
                  </span>
                </div>

                <p className="mt-3 max-w-[52ch] text-[13.5px] leading-relaxed text-ink/65">
                  {p.blurb}
                </p>

                <div className="mt-auto pt-6">
                  <div className="flex items-center justify-between border-t border-navy/10 pt-4">
                    <span className="text-xs font-medium text-ink/55">
                      Own product — 100% in-house
                    </span>
                    {hasStory ? (
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy transition-colors duration-200 group-hover:text-orange-brand">
                        Explore the story
                        <TrailArrow className="h-2.5 w-[14px]" />
                      </span>
                    ) : (
                      <span className="text-xs text-ink/45">
                        Case story coming soon
                      </span>
                    )}
                  </div>
                </div>
              </>
            );
            return hasStory ? (
              <Link
                key={p.index}
                href={p.href!}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-navy/10 bg-white/80 p-6 shadow-[0_18px_50px_-30px_rgba(12,22,44,0.18)] transition-transform duration-300 hover:-translate-y-1 lg:p-7"
              >
                {card}
              </Link>
            ) : (
              <article
                key={p.index}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-navy/10 bg-white/80 p-6 shadow-[0_18px_50px_-30px_rgba(12,22,44,0.18)] transition-transform duration-300 hover:-translate-y-1 lg:p-7"
              >
                {card}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ── Run (dark) ───────────────────────────────────────────── */

function RunSection({ page }: { page: ProductsPageData }) {
  return (
    <section
      data-header-theme="dark"
      className="relative overflow-hidden bg-navy-deep text-white"
    >
      <div className="relative mx-auto max-w-[1400px] px-5 py-20 md:px-10 md:py-28">
        <SectionHeading
          eyebrow="The discipline"
          title={page.runTitle}
          accent={page.runAccent}
          intro={page.runIntro}
          dark
        />

        <div className="relative mt-12 max-w-[860px] md:mt-16 lg:ml-[calc((100%-860px)/2)]">
          {/* hairline spine on the left of the steps */}
          <span
            aria-hidden="true"
            className="absolute bottom-4 left-[19px] top-4 w-px bg-gradient-to-b from-white/25 via-white/12 to-transparent md:left-[23px]"
          />
          <ol className="flex flex-col gap-10 md:gap-12">
          {page.run.map((step, i) => (
            <li key={step.title} className="relative flex gap-5 md:gap-7">
              <span
                aria-hidden="true"
                className="font-heading z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-navy-soft text-sm font-semibold text-orange-brand md:h-12 md:w-12 md:text-base"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="pt-1">
                <h3 className="font-heading text-xl font-semibold leading-snug text-white md:text-[1.45rem]">
                  {step.title}
                </h3>
                <p className="mt-2.5 max-w-[62ch] leading-relaxed text-white/65">
                  {step.body}
                </p>
              </div>
            </li>
          ))}
        </ol>
        </div>
      </div>
    </section>
  );
}

/* ── Proof (light) ────────────────────────────────────────── */

const PROOF_ICONS: Record<string, (props: { className?: string }) => React.ReactElement> = {
  design: IconDesign,
  team: IconTeam,
  live: IconLiveProduct,
  retention: IconRetention,
};

function ProofSection({ page }: { page: ProductsPageData }) {
  return (
    <section
      data-header-theme="light"
      className="relative overflow-hidden bg-[#d9eaf3] text-ink"
    >
      <div className="noise-overlay" />
      <div className="relative mx-auto max-w-[1400px] px-5 py-20 md:px-10 md:py-28">
        <SectionHeading
          eyebrow="The evidence"
          title={page.proofTitle}
          accent={page.proofAccent}
          intro={page.proofIntro}
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 md:mt-16 lg:grid-cols-4 lg:gap-6">
          {page.proofs.map((c) => {
            const Icon = PROOF_ICONS[c.icon] ?? PixelGrid;
            return (
              <article
                key={c.title}
                className="flex flex-col rounded-2xl border border-navy/10 bg-white/80 p-6 shadow-[0_18px_50px_-30px_rgba(12,22,44,0.18)] transition-transform duration-300 hover:-translate-y-1 lg:p-7"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-white">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="font-heading mt-5 text-[1.15rem] font-semibold leading-snug text-ink">
                  {c.title}
                </h3>
                <p className="mt-3 text-[13.5px] leading-relaxed text-ink/65">
                  {c.body}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ── CTA + related (dark promo) ───────────────────────────── */

const RELATED = [
  { label: "Capabilities", href: "/#capabilities" },
  { label: "Industries", href: "/#industries" },
  { label: "About us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

function CtaSection({ page }: { page: ProductsPageData }) {
  return (
    <section
      data-header-theme="dark"
      className="relative overflow-hidden bg-navy-deep text-white"
    >
      <div className="relative mx-auto max-w-[1400px] px-5 py-20 md:px-10 md:py-28">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-navy-soft p-8 shadow-[0_40px_120px_-50px_rgba(2,8,20,0.9)] md:p-14">
          {/* brand glow */}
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
                {page.ctaTitle}
              </h2>
              <p className="mt-4 max-w-[52ch] leading-relaxed text-white/65">
                {page.ctaBody}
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
                className="inline-flex items-center gap-2 text-sm text-white/55 transition-colors hover:text-white"
              >
                <IconMail className="h-4 w-4" />
                hello@intactic.net
              </a>
            </div>
          </div>
        </div>

        {/* related pages — quiet cross-links */}
        <div className="mt-14 md:mt-16">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-white/45">
            Explore more
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            {RELATED.map((r) => (
              <Link
                key={r.label}
                href={r.href}
                className="group inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-5 py-2.5 transition-all duration-200 hover:border-white/30 hover:bg-white/[0.07]"
              >
                <span className="text-sm font-medium text-white/80 transition-colors duration-200 group-hover:text-white">
                  {r.label}
                </span>
                <TrailArrow className="h-2.5 w-[16px] text-white/50 transition-colors duration-200 group-hover:text-white" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Page shell ───────────────────────────────────────────── */

// SiteControl (2026-12-03): the route may pass DB-driven page data —
// the main component threads `page` down to each section; the code data
// stays the default so the page is safe without props.
export function ProductsPage({ data }: { data?: ProductsPageData }) {
  const page = data ?? PRODUCTS_PAGE;
  return (
    <div className="flex min-h-screen flex-col bg-navy-deep">
      <Header live />
      <main className="flex-1">
        <HeroSection page={page} />
        <PortfolioSection page={page} />
        <RunSection page={page} />
        <ProofSection page={page} />
        <CtaSection page={page} />
      </main>
      <Footer />
    </div>
  );
}
