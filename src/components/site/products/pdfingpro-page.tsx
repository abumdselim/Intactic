import Link from "next/link";
import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";
import { PDFINGPRO_PRODUCT, type PdfingProProductData } from "./pdfingpro-data";
import { TrailArrow } from "../icons";

/**
 * Pdfing Pro flagship product detail page — slot 03 (client request,
 * 2026-12-08: "We need to add another Product on Product section. This
 * time this is privacy focused saas tool. Pdfing Pro … it will be
 * pdfingpro.intactic.net").
 *
 * Same section language as the Shamlai flagship page (§2.1 pattern):
 *   • HERO (dark) — wordmark, one headline, one line, two CTAs. Nothing else.
 *   • STATS (dark) — the product's own published trust numbers.
 *   • TOUR (light) — 3 feature blocks, alternating, each with a real
 *     capture of the running system (window chrome) + "what it means" bullets.
 *   • PRIVACY (dark) — the honest three-tier processing model (Local /
 *     Server / Limited) from the product's own privacy policy.
 *   • PLATFORM (light) — PWA / offline / desktop / on-device data bullets.
 *   • STACK (paper) — quiet chip strip for the honest stack.
 *   • CTA (dark promo) — live-product CTA + related chips.
 *
 * Single responsive template: single column under md, grids from md up.
 * All tour imagery lazy-loaded; captures are 1280x800.
 */

type PdfingProData = PdfingProProductData;

const SHOT_DIMS: Record<string, [number, number]> = {
  "home.png": [1280, 800],
  "merge.png": [1280, 800],
  "ocr.png": [1280, 800],
};

/* ── Browser-chrome frame (window mockup around a real screenshot) ── */

function WindowShot({
  src,
  alt,
  caption,
  dark = false,
  eager = false,
}: {
  src: string;
  alt: string;
  caption: string;
  dark?: boolean;
  eager?: boolean;
}) {
  return (
    <figure className="min-w-0">
      <div
        className={`overflow-hidden rounded-2xl border shadow-[0_30px_80px_-40px_rgba(2,8,20,0.45)] ${
          dark ? "border-white/10 bg-navy-soft" : "border-navy/10 bg-white"
        }`}
      >
        <div
          className={`flex items-center gap-2 border-b px-4 py-2.5 ${
            dark ? "border-white/10" : "border-navy/10"
          }`}
        >
          <span className={`h-2 w-2 rounded-full ${dark ? "bg-white/25" : "bg-navy/15"}`} />
          <span className={`h-2 w-2 rounded-full ${dark ? "bg-white/25" : "bg-navy/15"}`} />
          <span className={`h-2 w-2 rounded-full ${dark ? "bg-white/25" : "bg-navy/15"}`} />
          <span
            className={`ml-3 truncate rounded-full px-3 py-0.5 text-[10px] ${
              dark ? "bg-white/8 text-white/45" : "bg-[#d9eaf3] text-navy/60"
            }`}
          >
            pdfingpro.intactic.net
          </span>
        </div>
        <img
          src={src}
          alt={alt}
          width={SHOT_DIMS[src.split("/").pop() ?? ""]?.[0] ?? 1280}
          height={SHOT_DIMS[src.split("/").pop() ?? ""]?.[1] ?? 800}
          loading={eager ? undefined : "lazy"}
          className="block h-auto w-full"
        />
      </div>
      <figcaption
        className={`mt-3 text-[12.5px] leading-relaxed ${
          dark ? "text-white/55" : "text-ink/60"
        }`}
      >
        {caption}
      </figcaption>
    </figure>
  );
}

/* ── Section heading — the shared industries/shamlai language ── */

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

/* ── HERO — minimal by design (the home flagship recipe) ── */

function HeroSection({ p }: { p: PdfingProData }) {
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

      <div className="relative mx-auto grid max-w-[1400px] items-center gap-10 px-5 pb-16 pt-28 md:grid-cols-[1.15fr_0.85fr] md:px-10 md:pb-20 md:pt-40 lg:gap-16">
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
              className="bg-orange-brand h-px w-4 shrink-0"
              aria-hidden="true"
            />
            {p.hero.eyebrow}
          </p>

          <h1 className="font-heading mt-4 max-w-[16ch] text-[2.7rem] font-bold leading-[1.05] tracking-tight text-white sm:text-6xl md:text-[4.2rem]">
            {p.hero.headline}{" "}
            <span className="text-orange-brand">{p.hero.accent}</span>
          </h1>

          <p className="mt-6 max-w-[52ch] leading-relaxed text-white/70 md:text-lg">
            {p.hero.line}
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={p.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-orange-brand inline-flex w-fit items-center justify-center gap-3 rounded-full px-8 py-4 text-[17px] font-bold text-black transition-transform duration-200 hover:scale-[1.03]"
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

        {/* the real Pdfing Pro wordmark — bare backgroundless PNG, NO tile,
            NO border (client rule: logos always render bare) */}
        <div className="relative mx-auto w-full max-w-[420px] md:mx-0 md:w-full md:max-w-[460px] md:justify-self-end">
          <img
            src={p.hero.logo}
            alt="Pdfing Pro — the product wordmark in white."
            width={1400}
            height={297}
            draggable={false}
            className="w-full select-none"
          />
          {/* the live-domain card under the wordmark — one quiet fact */}
          <div className="mt-6 rounded-2xl border border-white/12 bg-navy-soft p-5">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-white/45">
              Live at
            </p>
            <a
              href={p.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1.5 inline-flex items-center gap-2 text-[15px] font-semibold text-white transition-colors hover:text-orange-brand"
            >
              pdfingpro.intactic.net
              <TrailArrow className="h-2.5 w-[16px] text-white/50" />
            </a>
          </div>
        </div>
      </div>

      {/* stats — the product's own published numbers (see data honesty rule) */}
      <div className="relative mx-auto max-w-[1400px] px-5 pb-16 md:px-10 md:pb-20">
        <dl className="grid gap-6 border-t border-white/10 pt-10 sm:grid-cols-3">
          {p.stats.map((s) => (
            <div key={s.label}>
              <dt className="order-2 mt-1.5 text-[13px] leading-relaxed text-white/55">
                {s.label}
              </dt>
              <dd className="font-heading order-1 text-4xl font-semibold tracking-tight text-white md:text-5xl">
                {s.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* ── TOUR (light) — feature blocks with real captures ── */

function FeatureBlock({
  f,
  flip,
}: {
  f: PdfingProData["featureTour"][number];
  flip: boolean;
}) {
  return (
    <article
      className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-14 ${
        flip ? "lg:[&>*:first-child]:order-2" : ""
      }`}
    >
      <div>
        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-navy/55">
          {f.no}
        </p>
        <h3 className="font-heading mt-3 text-2xl font-semibold leading-snug tracking-tight text-ink md:text-[1.9rem]">
          {f.title}
        </h3>
        <p className="mt-4 max-w-[60ch] leading-relaxed text-ink/70">
          {f.body}
        </p>
        <ul className="mt-6 flex flex-col gap-3">
          {f.bullets.map((b) => (
            <li key={b} className="flex items-start gap-3">
              <span
                aria-hidden="true"
                className="bg-orange-brand mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full"
              />
              <span className="text-[13.5px] font-medium leading-relaxed text-ink/75">
                {b}
              </span>
            </li>
          ))}
        </ul>
      </div>
      <WindowShot src={f.shot.src} alt={f.shot.alt} caption={f.shot.caption} />
    </article>
  );
}

function TourSection({ p }: { p: PdfingProData }) {
  return (
    <section
      data-header-theme="light"
      className="relative overflow-hidden bg-[#d9eaf3] text-ink"
    >
      <div className="noise-overlay" />
      <div className="relative mx-auto max-w-[1400px] px-5 py-20 md:px-10 md:py-28">
        <SectionHeading
          eyebrow="The feature tour"
          title={p.tourTitle}
          accent={p.tourAccent}
          intro={p.tourIntro}
        />
        <div className="mt-16 flex flex-col gap-20 md:mt-20 md:gap-24">
          {p.featureTour.map((f, i) => (
            <FeatureBlock key={f.no} f={f} flip={i % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── PRIVACY (dark) — the honest three-tier model ── */

function PrivacySection({ p }: { p: PdfingProData }) {
  return (
    <section
      data-header-theme="dark"
      className="relative overflow-hidden bg-navy-deep text-white"
    >
      <div className="relative mx-auto max-w-[1400px] px-5 py-20 md:px-10 md:py-28">
        <SectionHeading
          eyebrow="The privacy model"
          title={p.privacyTitle}
          accent={p.privacyAccent}
          intro={p.privacyIntro}
          dark
        />
        <div className="mt-12 grid gap-5 md:mt-16 lg:gap-6 md:grid-cols-3">
          {p.privacyModels.map((m) => (
            <article
              key={m.name}
              className="flex flex-col rounded-2xl border border-white/10 bg-navy-soft p-6 transition-transform duration-300 hover:-translate-y-1 md:p-7"
            >
              <p className="inline-flex w-fit items-center rounded-full border border-white/15 bg-white/[0.04] px-4 py-1.5 text-xs font-semibold tracking-wide text-orange-brand">
                {m.name}
              </p>
              <p className="mt-4 text-[13.5px] leading-relaxed text-white/65">
                {m.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── PLATFORM (light) — installable, offline, on-device ── */

function PlatformSection({ p }: { p: PdfingProData }) {
  return (
    <section
      data-header-theme="light"
      className="relative overflow-hidden bg-white text-ink"
    >
      <div className="noise-overlay" />
      <div className="relative mx-auto max-w-[1400px] px-5 py-20 md:px-10 md:py-28">
        <SectionHeading
          eyebrow="The platform"
          title={p.platformTitle}
          accent={p.platformAccent}
          intro={p.platformIntro}
        />
        <ul className="mt-10 grid gap-x-10 gap-y-4 sm:grid-cols-2">
          {p.platformBullets.map((b) => (
            <li key={b} className="flex items-start gap-3">
              <span
                aria-hidden="true"
                className="bg-orange-brand mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full"
              />
              <span className="text-[13.5px] font-medium leading-relaxed text-ink/75">
                {b}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ── STACK (paper) — quiet chip strip ── */

function StackSection({ p }: { p: PdfingProData }) {
  return (
    <section
      data-header-theme="light"
      className="relative overflow-hidden bg-[#eef4f8] text-ink"
    >
      <div className="noise-overlay" />
      <div className="relative mx-auto max-w-[1400px] px-5 py-16 md:px-10 md:py-20">
        <div className="rounded-2xl border border-navy/10 bg-white/80 p-6 shadow-[0_18px_50px_-30px_rgba(12,22,44,0.18)] md:p-8">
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
      </div>
    </section>
  );
}

/* ── CTA (dark promo) ─────────────────────────────────────── */

const RELATED = [
  { label: "All products", href: "/products" },
  { label: "Ainangon", href: "/products/ainangon" },
  { label: "Shamlai", href: "/products/shamlai" },
  { label: "Pharmasys", href: "/products/pharmasys" },
  { label: "Contact", href: "/contact" },
];

function CtaSection({ p }: { p: PdfingProData }) {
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
                className="bg-orange-brand inline-flex w-full items-center justify-center gap-3 rounded-full px-8 py-4 text-[17px] font-bold text-black transition-transform duration-200 hover:scale-[1.03] sm:w-fit"
              >
                <TrailArrow className="h-3 w-[24px]" />
                {p.ctaLive}
              </a>
              <Link
                href="/contact"
                className="inline-flex w-full items-center justify-center gap-3 rounded-full bg-white px-8 py-4 text-[15px] font-semibold text-navy transition-transform duration-200 hover:scale-[1.03] sm:w-fit"
              >
                <TrailArrow className="h-3 w-[24px] text-navy" />
                {p.ctaContact}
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

// SiteControl: the route may pass DB-driven product data (the code data
// stays the default so the page is safe without props — same contract as
// the Shamlai page).
export function PdfingProProductPage({
  data,
}: {
  data?: PdfingProData;
}) {
  const p = data ?? PDFINGPRO_PRODUCT;
  return (
    <div className="flex min-h-screen flex-col bg-navy-deep">
      <Header live />
      <main className="flex-1">
        <HeroSection p={p} />
        <TourSection p={p} />
        <PrivacySection p={p} />
        <PlatformSection p={p} />
        <StackSection p={p} />
        <CtaSection p={p} />
      </main>
      <Footer />
    </div>
  );
}
