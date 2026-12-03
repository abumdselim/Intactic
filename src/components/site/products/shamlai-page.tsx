import Link from "next/link";
import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";
import { SHAMLAI_PRODUCT } from "./shamlai-data";
import { PRODUCT_ICONS } from "./icons";
import { TrailArrow, PixelGrid } from "../icons";

/**
 * Shamlai flagship product detail page (roadmap item 2 continuation —
 * client brief 2026-12-03: flagship products are written onto the products
 * page one by one, with real visuals). Built in the proven industry-detail
 * design language:
 *
 *   • HERO — DARK navy, <Header live /> behaves exactly like home (free
 *     cluster at paint → pill on scroll → hide/show). The hero panel is the
 *     ONE signature element: a browser-chrome board carrying the real
 *     product screenshot + floating medallion + company-true stat strip.
 *   • WHAT (light) — the daily-work feature grid + a 3-screenshot gallery
 *     in window-chrome cards (real product, real pixels).
 *   • AI (dark) — four numbered steps down a hairline spine (the industry
 *     approach language) + the live AI-chat screenshot.
 *   • REALITIES (light) — four white cards mapping features to Bangladesh's
 *     ground realities (offline, baki culture, Bengali, honest engineering).
 *   • STACK (dark, quiet) — a chip strip, no heroics.
 *   • CTA — navy promo card + related chips (cross-links to the portfolio).
 *
 * Fully responsive single template (no device split — same as the industry
 * pages): single column under md, grids from sm/md/lg up.
 */

/* ── Browser-chrome frame (window mockup around a real screenshot) ── */

function WindowShot({
  src,
  alt,
  caption,
  className = "",
}: {
  src: string;
  alt: string;
  caption: string;
  className?: string;
}) {
  return (
    <figure className={className}>
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-navy-soft shadow-[0_40px_110px_-45px_rgba(2,8,20,0.85)]">
        <div className="flex items-center gap-2 border-b border-white/10 px-4 py-2.5">
          <span className="h-2 w-2 rounded-full bg-white/25" />
          <span className="h-2 w-2 rounded-full bg-white/25" />
          <span className="h-2 w-2 rounded-full bg-white/25" />
          <span className="ml-3 truncate rounded-full bg-white/8 px-3 py-0.5 text-[10px] text-white/45">
            shamlai.app
          </span>
        </div>
        {/* width/height reserve the intrinsic 1280x800 box before load —
            lazy images can no longer shift layout as they pop in
            (audit 2026-12-03: every asset in this page is 1280x800) */}
        <img
          src={src}
          alt={alt}
          width={1280}
          height={800}
          loading="lazy"
          className="block h-auto w-full"
        />
      </div>
      <figcaption className="mt-3 text-[12.5px] leading-relaxed text-white/55">
        {caption}
      </figcaption>
    </figure>
  );
}

/* ── Hero ─────────────────────────────────────────────────── */

function HeroSection() {
  const p = SHAMLAI_PRODUCT;
  const Icon = PRODUCT_ICONS[p.icon] ?? PixelGrid;
  return (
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

      <div className="relative mx-auto grid max-w-[1400px] items-center gap-10 px-5 pb-16 pt-28 md:grid-cols-[1.05fr_0.95fr] md:px-10 md:pb-24 md:pt-40 lg:gap-14">
        <div>
          {/* breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-2 text-xs text-white/50">
              <li>
                <Link href="/" className="transition-colors hover:text-white">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link
                  href="/products"
                  className="transition-colors hover:text-white"
                >
                  Products
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-white/80">
                {p.hero.breadcrumb}
              </li>
            </ol>
          </nav>

          <p className="flex items-center gap-2.5 text-[11px] font-medium uppercase tracking-[0.22em] text-white/60">
            <span
              className="bg-gradient-brand h-px w-4 shrink-0"
              aria-hidden="true"
            />
            {p.hero.eyebrow}
          </p>

          <h1 className="font-heading mt-4 max-w-[20ch] text-[2.7rem] font-bold leading-[1.05] tracking-tight text-white sm:text-6xl md:text-[4.2rem]">
            {p.hero.headline}{" "}
            <span className="text-gradient-brand">{p.hero.accent}</span>
          </h1>

          <p className="mt-6 max-w-[58ch] leading-relaxed text-white/70 md:text-lg">
            {p.hero.intro}
          </p>

          <ul className="mt-8 flex flex-wrap gap-2.5">
            {p.hero.chips.map((chip) => (
              <li
                key={chip}
                className="rounded-full border border-white/15 bg-white/[0.04] px-4 py-1.5 text-xs font-medium tracking-wide text-white/80"
              >
                {chip}
              </li>
            ))}
          </ul>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={p.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-brand inline-flex w-fit items-center justify-center gap-3 rounded-full px-7 py-3.5 text-[15px] font-semibold text-white transition-transform duration-200 hover:scale-[1.03]"
            >
              <TrailArrow className="h-3 w-[24px]" />
              {p.ctaLive}
            </a>
            <Link
              href="/contact"
              className="inline-flex w-fit items-center justify-center gap-2.5 rounded-full border border-white/20 px-7 py-3.5 text-[15px] font-semibold text-white transition-colors duration-200 hover:border-white/50 hover:bg-white/[0.04]"
            >
              {p.ctaContact}
            </Link>
          </div>
        </div>

        {/* hero panel — real product screenshot in window chrome + honest stats */}
        <div className="relative mx-auto w-full max-w-[540px] md:mx-0 md:justify-self-end">
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-navy-soft shadow-[0_50px_120px_-40px_rgba(2,8,20,0.8)]">
            <div className="flex items-center gap-2 border-b border-white/10 px-5 py-3.5">
              <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
              <span className="ml-4 truncate rounded-full bg-white/8 px-4 py-1 text-[11px] text-white/45">
                shamlai.app — owner dashboard
              </span>
            </div>
            <img
              src="/products/shamlai/dashboard.jpg"
              alt={p.gallery[0].alt}
              width={1280}
              height={800}
              loading="eager"
              className="block h-auto w-full"
            />
            {/* stat strip — company-true numbers only (§2.1.3) */}
            <div className="grid grid-cols-3 divide-x divide-white/10 border-t border-white/10">
              {p.stats.map((s) => (
                <div key={s.label} className="px-2.5 py-3.5 text-center md:px-4">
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

          {/* floating medallion — mirrors the industry heroes */}
          <div className="absolute -top-5 -left-3 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/12 bg-white text-navy shadow-[0_20px_50px_-15px_rgba(2,8,20,0.7)] md:-left-6 md:h-16 md:w-16">
            <Icon className="h-7 w-7 md:h-8 md:w-8" />
          </div>
          <span className="absolute -bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-navy px-4 py-1.5 text-[11px] font-medium tracking-wide text-white/85 shadow-[0_16px_40px_-18px_rgba(2,8,20,0.9)]">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-amber-brand"
            />
            {p.status}
          </span>
        </div>
      </div>
    </section>
  );
}

/* ── Section heading (shared) ─────────────────────────────── */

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
        <span className="bg-gradient-brand h-px w-4 shrink-0" aria-hidden="true" />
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

/* ── What (light) ─────────────────────────────────────────── */

function WhatSection() {
  const p = SHAMLAI_PRODUCT;
  return (
    <section
      data-header-theme="light"
      className="relative overflow-hidden bg-[#d9eaf3] text-ink"
    >
      <div className="noise-overlay" />
      <div className="relative mx-auto max-w-[1400px] px-5 py-20 md:px-10 md:py-28">
        <SectionHeading
          eyebrow="What it does"
          title={p.whatTitle}
          accent={p.whatAccent}
          intro={p.whatIntro}
        />

        {/* screenshot gallery — the real product, three windows */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 md:mt-16 lg:gap-6">
          {p.gallery.map((shot, i) => (
            <figure
              key={shot.src}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-navy/10 bg-white/80 p-3 shadow-[0_18px_50px_-30px_rgba(12,22,44,0.18)] transition-transform duration-300 hover:-translate-y-1 md:p-3.5"
            >
              <span
                aria-hidden="true"
                className="font-heading pointer-events-none absolute -right-1 -top-3 select-none text-[3.4rem] font-bold leading-none tracking-tight text-navy/[0.06] transition-colors duration-300 group-hover:text-navy/[0.1]"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="overflow-hidden rounded-xl border border-navy/10">
                <img
                  src={shot.src}
                  alt={shot.alt}
                  width={1280}
                  height={800}
                  loading="lazy"
                  className="block h-auto w-full"
                />
              </div>
              <figcaption className="mt-3 px-1 pb-1 text-[12.5px] leading-relaxed text-ink/65">
                {shot.caption}
              </figcaption>
            </figure>
          ))}
        </div>

        {/* feature grid */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 md:mt-16 lg:grid-cols-3 lg:gap-6">
          {p.features.map((f, i) => (
            <article
              key={f.title}
              className="flex flex-col rounded-2xl border border-navy/10 bg-white/80 p-6 shadow-[0_18px_50px_-30px_rgba(12,22,44,0.18)] transition-transform duration-300 hover:-translate-y-1 md:p-7"
            >
              <span
                aria-hidden="true"
                className="font-heading text-[13px] font-semibold tabular-nums text-navy/40"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="font-heading mt-3 text-[1.15rem] font-semibold leading-snug text-ink">
                {f.title}
              </h3>
              <p className="mt-3 text-[13.5px] leading-relaxed text-ink/65">
                {f.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── AI (dark) ────────────────────────────────────────────── */

function AiSection() {
  const p = SHAMLAI_PRODUCT;
  return (
    <section
      data-header-theme="dark"
      className="relative overflow-hidden bg-navy-deep text-white"
    >
      <div className="relative mx-auto max-w-[1400px] px-5 py-20 md:px-10 md:py-28">
        <SectionHeading
          eyebrow="The AI manager"
          title={p.aiTitle}
          accent={p.aiAccent}
          intro={p.aiIntro}
          dark
        />

        <div className="mt-12 grid items-start gap-12 md:mt-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <ol className="relative flex flex-col gap-10 md:gap-12">
            {/* hairline spine on the left of the steps */}
            <span
              aria-hidden="true"
              className="absolute bottom-4 left-[19px] top-4 w-px bg-gradient-to-b from-white/25 via-white/12 to-transparent md:left-[23px]"
            />
            {p.aiSteps.map((step, i) => (
              <li key={step.title} className="relative flex gap-5 md:gap-7">
                <span
                  aria-hidden="true"
                  className="font-heading z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-navy-soft text-sm font-semibold text-amber-brand md:h-12 md:w-12 md:text-base"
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

          {/* the real AI chat, in window chrome */}
          <div className="lg:sticky lg:top-24">
            <WindowShot
              src={p.aiShot.src}
              alt={p.aiShot.alt}
              caption={p.aiShot.caption}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Realities (light) ────────────────────────────────────── */

function RealitiesSection() {
  const p = SHAMLAI_PRODUCT;
  return (
    <section
      data-header-theme="light"
      className="relative overflow-hidden bg-[#d9eaf3] text-ink"
    >
      <div className="noise-overlay" />
      <div className="relative mx-auto max-w-[1400px] px-5 py-20 md:px-10 md:py-28">
        <SectionHeading
          eyebrow="Why it fits"
          title={p.bdTitle}
          accent={p.bdAccent}
          intro={p.bdIntro}
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 md:mt-16 lg:gap-6">
          {p.realities.map((r) => (
            <article
              key={r.title}
              className="flex flex-col rounded-2xl border border-navy/10 bg-white/80 p-6 shadow-[0_18px_50px_-30px_rgba(12,22,44,0.18)] transition-transform duration-300 hover:-translate-y-1 md:p-7"
            >
              <h3 className="font-heading text-[1.15rem] font-semibold leading-snug text-ink">
                {r.title}
              </h3>
              <p className="mt-3 text-[13.5px] leading-relaxed text-ink/65">
                {r.body}
              </p>
            </article>
          ))}
        </div>

        {/* quiet stack strip — chips only, no heroics */}
        <div className="mt-14 rounded-2xl border border-navy/10 bg-white/80 p-6 shadow-[0_18px_50px_-30px_rgba(12,22,44,0.18)] md:p-8">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-navy">
            {p.stackTitle}{" "}
            <span className="text-navy/45">{p.stackAccent}</span>
          </p>
          <p className="mt-3 max-w-[74ch] text-[13.5px] leading-relaxed text-ink/65">
            {p.stackIntro}
          </p>
          <ul className="mt-5 flex flex-wrap gap-2.5">
            {p.stackChips.map((c) => (
              <li
                key={c}
                className="rounded-full border border-navy/15 bg-[#d9eaf3] px-4 py-1.5 text-xs font-medium tracking-wide text-navy"
              >
                {c}
              </li>
            ))}
          </ul>
        </div>

        {/* inventory shot under the stack strip — the operational proof */}
        <figure className="mt-10">
          <div className="mx-auto max-w-[900px] overflow-hidden rounded-2xl border border-navy/10 shadow-[0_24px_70px_-38px_rgba(12,22,44,0.35)]">
            <img
              src={p.inventoryShot.src}
              alt={p.inventoryShot.alt}
              width={1280}
              height={800}
              loading="lazy"
              className="block h-auto w-full"
            />
          </div>
          <figcaption className="mt-3 text-center text-[12.5px] leading-relaxed text-ink/55">
            {p.inventoryShot.caption}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

/* ── CTA (dark promo) ─────────────────────────────────────── */

const RELATED = [
  { label: "All products", href: "/products" },
  { label: "Capabilities", href: "/#capabilities" },
  { label: "Industries", href: "/#industries" },
  { label: "Contact", href: "/contact" },
];

function CtaSection() {
  const p = SHAMLAI_PRODUCT;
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
          <div className="relative grid items-center gap-10 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <h2 className="font-heading text-3xl font-semibold leading-[1.1] tracking-tight text-white md:text-[2.6rem]">
                {p.ctaTitle}
              </h2>
              <p className="mt-4 max-w-[52ch] leading-relaxed text-white/65">
                {p.ctaBody}
              </p>
            </div>
            <div className="flex flex-col items-start gap-4 lg:items-end">
              <a
                href={p.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-brand inline-flex w-full items-center justify-center gap-3 rounded-full px-8 py-4 text-[15px] font-semibold text-white transition-transform duration-200 hover:scale-[1.03] sm:w-fit"
              >
                <TrailArrow className="h-3 w-[24px]" />
                shamlai.app
              </a>
              <Link
                href="/contact"
                className="inline-flex w-full items-center justify-center gap-3 rounded-full bg-white px-8 py-4 text-[15px] font-semibold text-navy transition-transform duration-200 hover:scale-[1.03] sm:w-fit"
              >
                <TrailArrow className="h-3 w-[24px] text-navy" />
                Start the conversation
              </Link>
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

export function ShamlaiProductPage() {
  return (
    <div className="flex min-h-screen flex-col bg-navy-deep">
      <Header live />
      <main className="flex-1">
        <HeroSection />
        <WhatSection />
        <AiSection />
        <RealitiesSection />
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
}
