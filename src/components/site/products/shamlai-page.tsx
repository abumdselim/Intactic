import Link from "next/link";
import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";
import { SHAMLAI_PRODUCT, type TourFeature } from "./shamlai-data";
import { TrailArrow } from "../icons";

/**
 * Shamlai flagship product detail page — v2 (client brief, 2026-12-03:
 * everything in English, a SHORT hero carrying the real Shamlai logo,
 * then a feature-by-feature tour of every substantive capability — each
 * with its own real desktop AND mobile screenshots and a detailed
 * explanation, because the mobile-first truth of the product is part of
 * the story).
 *
 *   • HERO (dark) — logo tile, one headline, one line, two CTAs. Nothing else.
 *   • TOUR (light) — 11 feature blocks, alternating; every block pairs the
 *     desktop capture (window chrome) with the mobile capture (phone chrome)
 *     where both exist, plus "why this is expert work" bullets.
 *   • AI (dark) — the 4-step spine beside the real assistant captures.
 *   • MOBILE-FIRST (light) — six phone-framed captures + the phone-first case.
 *   • TOOLKIT (paper) — quiet 4-shot strip for the supporting features.
 *   • REALITIES (light) — Bangladesh ground-realities cards + stack strip.
 *   • CTA (dark promo) — live-product CTA + related chips.
 *
 * Single responsive template (no device split): single column under md,
 * grids from sm/md/lg up. All tour imagery lazy-loaded.
 */

type ShamlaiProductData = typeof SHAMLAI_PRODUCT;

/* Intrinsic capture dims — reserve the exact box before lazy images load
   so nothing shifts when they pop in (audit FIX E pattern). Desktop
   captures are 1280x800 except the four 1280x750 first-tour shots;
   phone captures are 480x1039; the hero logo is 640x640. */
const WIDE_DIMS: Record<string, [number, number]> = {
  "products.webp": [1280, 750],
  "categories.webp": [1280, 750],
  "orders.webp": [1280, 750],
  "finance.webp": [1280, 750],
};
const shotDims = (src: string): [number, number] =>
  WIDE_DIMS[src.split("/").pop() ?? ""] ?? [1280, 800];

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
    <figure className="min-w-0 flex-1">
      <div
        className={`overflow-hidden rounded-2xl border shadow-[0_30px_80px_-40px_rgba(2,8,20,0.45)] ${
          dark
            ? "border-white/10 bg-navy-soft"
            : "border-navy/10 bg-white"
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
            shamlai.app
          </span>
        </div>
        <img
          src={src}
          alt={alt}
          width={shotDims(src)[0]}
          height={shotDims(src)[1]}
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

/* ── Phone-chrome frame (mobile screenshot in a handset shell) ── */

function PhoneShot({
  src,
  alt,
  caption,
  dark = false,
  className = "",
  eager = false,
}: {
  src: string;
  alt: string;
  caption: string;
  dark?: boolean;
  className?: string;
  eager?: boolean;
}) {
  return (
    <figure className={`shrink-0 ${className}`}>
      <div
        className={`rounded-[1.9rem] border p-1.5 shadow-[0_24px_60px_-30px_rgba(2,8,20,0.55)] ${
          dark ? "border-white/15 bg-navy-soft" : "border-navy/15 bg-white"
        }`}
      >
        <div className="relative overflow-hidden rounded-[1.55rem]">
          <img
            src={src}
            alt={alt}
            width={480}
            height={1039}
            loading={eager ? undefined : "lazy"}
            className="block h-auto w-full"
          />
          <span
            aria-hidden="true"
            className={`absolute left-1/2 top-1.5 h-1.5 w-14 -translate-x-1/2 rounded-full ${
              dark ? "bg-white/30" : "bg-navy/20"
            }`}
          />
        </div>
      </div>
      <figcaption
        className={`mt-2.5 text-center text-[11.5px] leading-relaxed ${
          dark ? "text-white/55" : "text-ink/60"
        }`}
      >
        {caption}
      </figcaption>
    </figure>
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

/* ── HERO — minimal by design (client brief: "অল্প কথায় মূল কথা") ── */

function HeroSection({ p }: { p: ShamlaiProductData }) {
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

        {/* the real Shamlai logo — the brief: hero carries THIS image, little else */}
        <div className="relative mx-auto w-full max-w-[340px] md:mx-0 md:w-full md:max-w-[420px] md:justify-self-end">
          <div className="relative overflow-hidden rounded-3xl border border-white/12 shadow-[0_50px_120px_-40px_rgba(2,8,20,0.8)]">
            <img
              src={p.hero.logo}
              alt="Shamlai — শামলাই logo"
              width={640}
              height={640}
              loading="eager"
              className="block aspect-square h-auto w-full"
            />
          </div>
          <span className="absolute -bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-navy px-4 py-1.5 text-[11px] font-medium tracking-wide text-white/85 shadow-[0_16px_40px_-18px_rgba(2,8,20,0.9)] md:left-6">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-orange-brand"
            />
            {p.status}
          </span>
        </div>
      </div>
    </section>
  );
}

/* ── TOUR (light) — feature by feature, real captures both devices ── */

function FeaturePoints({ points, dark = false }: { points: readonly string[]; dark?: boolean }) {
  return (
    <ul className="mt-6 space-y-2.5">
      {points.map((pt) => (
        <li key={pt} className="flex items-start gap-3">
          <span
            aria-hidden="true"
            className="bg-orange-brand mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full"
          />
          <span
            className={`text-[13.5px] leading-relaxed ${
              dark ? "text-white/70" : "text-ink/70"
            }`}
          >
            {pt}
          </span>
        </li>
      ))}
    </ul>
  );
}

function FeatureBlock({
  f,
  flip,
}: {
  f: TourFeature;
  flip: boolean;
}) {
  return (
    <article className="grid items-start gap-10 md:grid-cols-[0.82fr_1.18fr] md:gap-10 lg:gap-14">
      {/* text column */}
      <div className={flip ? "lg:order-2" : ""}>
        <div className="flex items-baseline gap-4">
          <span
            aria-hidden="true"
            className="font-heading text-[2.6rem] font-bold leading-none tracking-tight text-navy/15 md:text-[3.2rem]"
          >
            {f.no}
          </span>
          <div>
            <h3 className="font-heading text-[1.5rem] font-semibold leading-tight tracking-tight text-ink md:text-[1.9rem]">
              {f.title}
            </h3>
            <p className="mt-1.5 text-[13.5px] font-medium leading-relaxed text-navy/75">
              {f.sub}
            </p>
          </div>
        </div>

        {f.body.map((para) => (
          <p key={para.slice(0, 24)} className="mt-5 text-[14.5px] leading-relaxed text-ink/70">
            {para}
          </p>
        ))}

        <FeaturePoints points={f.points} />
      </div>

      {/* media column — desktop window + phone, or two windows */}
      <div className={flip ? "lg:order-1" : ""}>
        {f.desktop2 ? (
          <div className="grid gap-6">
            <WindowShot src={f.desktop.src} alt={f.desktop.alt} caption={f.desktop.caption} />
            <WindowShot src={f.desktop2.src} alt={f.desktop2.alt} caption={f.desktop2.caption} />
          </div>
        ) : f.mobile ? (
          <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start">
            <WindowShot src={f.desktop.src} alt={f.desktop.alt} caption={f.desktop.caption} />
            <div className="w-[170px] sm:w-[150px] lg:w-[168px]">
              <PhoneShot src={f.mobile.src} alt={f.mobile.alt} caption={f.mobile.caption} />
            </div>
          </div>
        ) : (
          <WindowShot src={f.desktop.src} alt={f.desktop.alt} caption={f.desktop.caption} />
        )}
      </div>
    </article>
  );
}

function TourSection({ p }: { p: ShamlaiProductData }) {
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

/* ── AI (dark) — the flagship difference ──────────────────── */

function AiSection({ p }: { p: ShamlaiProductData }) {
  return (
    <section
      data-header-theme="dark"
      className="relative overflow-hidden bg-navy-deep text-white"
    >
      <div className="relative mx-auto max-w-[1400px] px-5 py-20 md:px-10 md:py-28">
        <SectionHeading
          eyebrow="Feature 12 — the reason it exists"
          title={p.aiTitle}
          accent={p.aiAccent}
          intro={p.aiIntro}
          dark
        />

        <div className="mt-12 grid items-start gap-12 md:mt-16 md:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <div className="relative">
            {/* hairline spine on the left of the steps */}
            <span
              aria-hidden="true"
              className="absolute bottom-4 left-[19px] top-4 w-px bg-gradient-to-b from-white/25 via-white/12 to-transparent md:left-[23px]"
            />
            <ol className="flex flex-col gap-10 md:gap-12">
            {p.aiSteps.map((step, i) => (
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

          {/* the real assistant — desktop window + phone, sticky beside the steps */}
          <div className="md:sticky md:top-24">
            <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start">
              <WindowShot
                src={p.aiShot.src}
                alt={p.aiShot.alt}
                caption={p.aiShot.caption}
                dark
              />
              <div className="w-[170px] sm:w-[150px] lg:w-[168px]">
                <PhoneShot
                  src={p.aiMobileShot.src}
                  alt={p.aiMobileShot.alt}
                  caption={p.aiMobileShot.caption}
                  dark
                />
              </div>
            </div>
            <p className="mt-8 border-t border-white/10 pt-5 text-[12.5px] tracking-wide text-white/50">
              {p.aiFootnote}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── MOBILE-FIRST (light) — the phone-first proof ─────────── */

function MobileFirstSection({ p }: { p: ShamlaiProductData }) {
  return (
    <section
      data-header-theme="light"
      className="relative overflow-hidden bg-white text-ink"
    >
      <div className="noise-overlay" />
      <div className="relative mx-auto max-w-[1400px] px-5 py-20 md:px-10 md:py-28">
        <SectionHeading
          eyebrow="Mobile-first, by design"
          title={p.mobileTitle}
          accent={p.mobileAccent}
          intro={p.mobileIntro}
        />

        <ul className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-8">
          {p.mobileBullets.map((b) => (
            <li key={b} className="flex items-start gap-3 sm:items-center">
              <span
                aria-hidden="true"
                className="bg-orange-brand mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full sm:mt-0"
              />
              <span className="text-[13.5px] font-medium leading-relaxed text-ink/75">
                {b}
              </span>
            </li>
          ))}
        </ul>

        {/* six real mobile screens in phone chrome */}
        <div className="mt-14 grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3 md:grid-cols-6 md:gap-x-4">
          {p.mobileShots.map((s) => (
            <div key={s.src} className="mx-auto w-full max-w-[210px]">
              <PhoneShot src={s.src} alt={s.alt} caption={s.caption} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── TOOLKIT (paper) — the supporting features, quietly ───── */

function ToolkitSection({ p }: { p: ShamlaiProductData }) {
  return (
    <section
      data-header-theme="light"
      className="relative overflow-hidden bg-[#eef4f8] text-ink"
    >
      <div className="noise-overlay" />
      <div className="relative mx-auto max-w-[1400px] px-5 py-16 md:px-10 md:py-20">
        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-navy">
          {p.kitTitle} <span className="text-navy/45">{p.kitAccent}</span>
        </p>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 md:grid-cols-4">
          {p.kitItems.map((k) => (
            <figure
              key={k.src}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-navy/10 bg-white/85 p-3 shadow-[0_18px_50px_-30px_rgba(12,22,44,0.18)] transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="overflow-hidden rounded-xl border border-navy/10">
                <img
                  src={k.src}
                  alt={k.alt}
                  width={shotDims(k.src)[0]}
                  height={shotDims(k.src)[1]}
                  loading="lazy"
                  className="block h-auto w-full"
                />
              </div>
              <figcaption className="mt-3 px-1 pb-1">
                <p className="text-[14px] font-semibold text-ink">{k.title}</p>
                <p className="mt-1 text-[12.5px] leading-relaxed text-ink/60">
                  {k.caption}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── REALITIES (light) ────────────────────────────────────── */

function RealitiesSection({ p }: { p: ShamlaiProductData }) {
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
      </div>
    </section>
  );
}

/* ── CTA (dark promo) ─────────────────────────────────────── */

const RELATED = [
  { label: "All products", href: "/products" },
  { label: "Capabilities", href: "/#capabilities" },
  { label: "Industries", href: "/industries" },
  { label: "Contact", href: "/contact" },
];

function CtaSection({ p }: { p: ShamlaiProductData }) {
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

// SiteControl (2026-12-03): the route may pass DB-driven product data
// (re-seeded from this module when v2 shipped) — the code data stays the
// default so the page is safe without props. Each section takes `p`.
export function ShamlaiProductPage({ data }: { data?: ShamlaiProductData }) {
  const p = data ?? SHAMLAI_PRODUCT;
  return (
    <div className="flex min-h-screen flex-col bg-navy-deep">
      <Header live />
      <main className="flex-1">
        <HeroSection p={p} />
        <TourSection p={p} />
        <AiSection p={p} />
        <MobileFirstSection p={p} />
        <ToolkitSection p={p} />
        <RealitiesSection p={p} />
        <CtaSection p={p} />
      </main>
      <Footer />
    </div>
  );
}
