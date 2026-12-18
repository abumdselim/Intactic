import Link from "next/link";
import type { ComponentType } from "react";
import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";
import { TrailArrow } from "@/components/site/icons";
import {
  IconAi,
  IconAiIntegration,
  IconAiProduct,
  IconAiStrategy,
  IconAiWorkflow,
  IconBrand,
  IconEcommerce,
  IconEnterpriseAi,
  IconFlutter,
  IconGraphics,
  IconIosDev,
  IconMobileDev,
  IconMobileUi,
  IconProduct,
  IconRedesign,
  IconSaas,
  IconShopify,
  IconSoftware,
  IconUiUx,
  IconWeb,
  IconWebDev,
  IconWebflow,
} from "@/components/site/services-icons";
import { CASE_STUDIES_PAGE, type CaseStudyCard } from "../case-studies/data";
import { ALL_SERVICE_DETAILS, type ServiceDetail } from "./detail-data";

/**
 * Service detail page template (work log 95, client request 2026-12-13):
 * ONE shared template for every /services/[slug] route — the industries
 * detail-page family's language (dark navy hero with live pill, light
 * #d9eaf3 / dark navy-deep alternating bands, orange accent, house
 * icons, shadow-free surfaces), carrying musemind.com's page spine
 * (hero → problems → scope → process → proof → FAQ → CTA) with 100%
 * Intactic copy. Server-rendered; interactivity is CSS-only so the
 * pages stay lean and force-dynamic-safe.
 *
 * Section rhythm (data-header-theme drives the header pill inversion):
 *   Hero (dark) → Problems (light) → Scope (dark) → Process (light) →
 *   Proof (dark) → FAQ (light) → CTA + related (dark).
 *
 * HONESTY (§2.1.3): the hero panel's stat strip carries only the site's
 * standing facts (4 live products · 98% client return · 100% in-house);
 * proof cards cite only our own three published case studies.
 */

/* ── Hero glyph per service — the section's own house icon ─── */

const SERVICE_GLYPHS: Record<string, ComponentType<{ className?: string }>> = {
  /* Design (log 95) */
  "ui-ux-design": IconUiUx,
  "brand-design": IconBrand,
  "digital-product-design": IconProduct,
  "website-design": IconWeb,
  "mobile-app-ui-ux-design": IconMobileUi,
  "saas-ui-ux-design": IconSaas,
  "creative-graphics-design": IconGraphics,
  "website-redesign": IconRedesign,
  /* Development (log 96) */
  "mobile-app-development": IconMobileDev,
  "web-development": IconWebDev,
  "ios-app-development": IconIosDev,
  "flutter-app-development": IconFlutter,
  "software-development": IconSoftware,
  "webflow-development": IconWebflow,
  "shopify-development": IconShopify,
  "ecommerce-development": IconEcommerce,
  /* Artificial Intelligence (log 97) */
  "artificial-intelligence": IconAi,
  "ai-product-development": IconAiProduct,
  "ai-strategy-consulting": IconAiStrategy,
  "ai-workflow-automation": IconAiWorkflow,
  "ai-integration": IconAiIntegration,
  "enterprise-ai": IconEnterpriseAi,
};

/** Related-chips label per category. */
const CATEGORY_LABEL: Record<string, string> = {
  design: "Explore other design services",
  development: "Explore other development services",
  ai: "Explore other AI services",
};

/**
 * The page's section counter — problems/scope/process/proof/faq render
 * as 01–05 (the modern-editorial signature this template adds over
 * the reference spine; hero and CTA stay unnumbered).
 */
const SECTION_NUMBERS: Record<string, string> = {
  problems: "01",
  scope: "02",
  process: "03",
  proof: "04",
  faq: "05",
};

/**
 * SectionHeading signature (work log 98): the counter sits before the
 * eyebrow dash — "01 · The problem space" — giving the long page a
 * numbered editorial spine without changing any layout metrics.
 */
function SectionHeading({
  eyebrow,
  title,
  intro,
  dark = false,
  number,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  dark?: boolean;
  number?: string;
}) {
  return (
    <div className="max-w-[720px]">
      <p
        className={`flex items-center gap-2.5 text-[11px] font-medium uppercase tracking-[0.22em] ${
          dark ? "text-white/55" : "text-navy"
        }`}
      >
        {number && (
          <span
            aria-hidden="true"
            className={`font-heading text-xs font-bold tabular-nums ${
              dark ? "text-white/40" : "text-navy/35"
            }`}
          >
            {number}
          </span>
        )}
        <span className="bg-orange-brand h-px w-4 shrink-0" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2
        className={`font-heading mt-4 text-3xl font-semibold leading-[1.1] tracking-tight sm:text-4xl md:text-5xl ${
          dark ? "text-white" : "text-ink"
        }`}
      >
        {title}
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

/** The hero panel's honest instrument strip — standing company facts. */
const FACT_STRIP = [
  { value: "4", label: "Live products, designed & run in-house" },
  { value: "98%", label: "Client return rate" },
  { value: "100%", label: "In-house team — no outsourcing" },
];

/* ── Hero ─────────────────────────────────────────────────── */

function HeroSection({ service }: { service: ServiceDetail }) {
  const Glyph = SERVICE_GLYPHS[service.slug] ?? IconUiUx;
  return (
    <section
      id="top"
      data-header-theme="dark"
      className="relative overflow-hidden bg-navy-deep text-white"
    >
      {/* amber bloom — the hero's quiet brand warmth, mirrored from home */}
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
              <li>
                <Link
                  href="/#services"
                  className="transition-colors hover:text-white"
                >
                  Services
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-white/80">
                {service.name}
              </li>
            </ol>
          </nav>

          {/* eyebrow — the service's pictogram stands free (no box, no
              border — the premium-icon rule from the industries pages)
              beside the gradient hairline dash */}
          <p className="flex items-center gap-2.5 text-[11px] font-medium uppercase tracking-[0.22em] text-white/60">
            <span className="bg-orange-brand h-px w-4 shrink-0" aria-hidden="true" />
            <Glyph className="h-[18px] w-[18px] shrink-0 text-orange-brand" aria-hidden="true" />
            {service.hero.eyebrow}
          </p>

          <h1 className="font-heading mt-4 max-w-[20ch] text-[2.7rem] font-bold leading-[1.05] tracking-tight text-white sm:text-6xl md:text-[4.2rem]">
            {service.hero.headline}{" "}
            <span className="text-orange-brand">{service.hero.accent}</span>
          </h1>

          <p className="mt-6 max-w-[58ch] leading-relaxed text-white/70 md:text-lg">
            {service.hero.intro}
          </p>

          {/* focus chips */}
          <ul className="mt-8 flex flex-wrap gap-2.5">
            {service.hero.chips.map((chip) => (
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
              href="#scope"
              className="inline-flex w-fit items-center justify-center gap-2.5 rounded-full border border-white/20 px-7 py-3.5 text-[15px] font-semibold text-white transition-colors duration-200 hover:border-white/50 hover:bg-white/[0.04]"
            >
              See what&apos;s included
            </Link>
          </div>
        </div>

        {/* hero panel — no art pack for services, so the panel is the
            instrument itself: the service's glyph on its own navy canvas,
            then the honest fact strip (standing company facts only —
            §2.1.3). Shadow-free; separated by hairline borders alone. */}
        <div className="relative mx-auto w-full max-w-[520px] md:mx-0 md:justify-self-end">
          <div className="overflow-hidden rounded-3xl border border-white/10">
            <div className="relative flex items-center justify-center bg-navy-soft py-14 md:py-20">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full opacity-30 blur-2xl"
                style={{
                  background:
                    "radial-gradient(closest-side, rgba(245,165,36,0.5), rgba(22,35,63,0))",
                }}
              />
              <Glyph
                className="relative h-24 w-24 text-white/90 md:h-32 md:w-32"
                aria-hidden="true"
              />
            </div>
            <div className="grid grid-cols-3 divide-x divide-white/10 border-t border-white/10 bg-[#060d1c]">
              {FACT_STRIP.map((s) => (
                <div key={s.label} className="px-2.5 py-3 text-center md:px-3 md:py-3.5">
                  <p className="font-heading text-base font-bold text-white md:text-xl lg:text-2xl">
                    {s.value}
                  </p>
                  <p className="mt-0.5 text-[10px] leading-tight text-white/60 md:text-[11px]">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Section header (shared) — numbered editorial spine (log 98) ── */

/* ── Problems (light) — the typographic 01–04 cards ──────── */

function ProblemsSection({ service }: { service: ServiceDetail }) {
  return (
    <section
      id="problems"
      data-header-theme="light"
      className="relative overflow-hidden bg-[#d9eaf3] text-ink"
    >
      <div className="noise-overlay" />
      <div className="relative mx-auto max-w-[1400px] px-5 py-20 md:px-10 md:py-28">
        <SectionHeading
          eyebrow={service.problems.eyebrow}
          title={service.problems.title}
          intro={service.problems.intro}
          number={SECTION_NUMBERS.problems}
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 md:mt-16 lg:grid-cols-4 lg:gap-6">
          {service.problems.items.map((p, i) => (
            <article
              key={p.title}
              className="flex flex-col rounded-2xl border border-navy/10 bg-white/80 p-6 transition-transform duration-300 hover:-translate-y-1 lg:p-7"
            >
              {/* the section's signature: the quiet oversized index —
                  geometry instead of decoration */}
              <span
                aria-hidden="true"
                className="font-heading text-sm font-bold text-orange-brand"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="font-heading mt-4 text-[1.15rem] font-semibold leading-snug text-ink">
                {p.title}
              </h3>
              <p className="mt-3 text-[13.5px] leading-relaxed text-ink/65">
                {p.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Scope (dark) — the deliverables family, dark variant ── */

function ScopeSection({ service }: { service: ServiceDetail }) {
  return (
    <section
      id="scope"
      data-header-theme="dark"
      className="relative overflow-hidden bg-navy-deep text-white"
    >
      <div className="relative mx-auto max-w-[1400px] px-5 py-20 md:px-10 md:py-28">
        <SectionHeading
          eyebrow={service.scope.eyebrow}
          title={service.scope.title}
          intro={service.scope.intro}
          dark
          number={SECTION_NUMBERS.scope}
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 md:mt-16 lg:grid-cols-3 lg:gap-6">
          {service.scope.items.map((d) => (
            <article
              key={d.title}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-transform duration-300 hover:-translate-y-1 lg:p-7"
            >
              <span
                aria-hidden="true"
                className="bg-orange-brand absolute left-0 top-0 h-full w-1 origin-top scale-y-0 transition-transform duration-300 group-hover:scale-y-100"
              />
              <h3 className="font-heading text-[1.15rem] font-semibold leading-snug text-white">
                {d.title}
              </h3>
              <p className="mt-3 text-[13.5px] leading-relaxed text-white/65">
                {d.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Process (light) — the numbered spine, light variant ─── */

function ProcessSection({ service }: { service: ServiceDetail }) {
  return (
    <section
      id="process"
      data-header-theme="light"
      className="relative overflow-hidden bg-[#d9eaf3] text-ink"
    >
      <div className="noise-overlay" />
      <div className="relative mx-auto max-w-[1400px] px-5 py-20 md:px-10 md:py-28">
        <SectionHeading
          eyebrow={service.process.eyebrow}
          title={service.process.title}
          intro={service.process.intro}
          number={SECTION_NUMBERS.process}
        />

        <div className="relative mt-12 max-w-[860px] md:mt-16 lg:ml-[calc((100%-860px)/2)]">
          {/* hairline spine on the left of the steps */}
          <span
            aria-hidden="true"
            className="absolute bottom-4 left-[19px] top-4 w-px bg-gradient-to-b from-navy/25 via-navy/12 to-transparent md:left-[23px]"
          />
          <ol className="flex flex-col gap-10 md:gap-12">
          {service.process.steps.map((step, i) => (
            <li key={step.title} className="relative flex gap-5 md:gap-7">
              <span
                aria-hidden="true"
                className="font-heading z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-navy/15 bg-white text-sm font-semibold text-orange-brand md:h-12 md:w-12 md:text-base"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="pt-1">
                <h3 className="font-heading text-xl font-semibold leading-snug text-ink md:text-[1.45rem]">
                  {step.title}
                </h3>
                <p className="mt-2.5 max-w-[62ch] leading-relaxed text-ink/65">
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

/* ── Proof (dark) — only our own published case studies ──── */

/** Logo band canvas per case — the Ainangon wordmark is white, so it
 *  gets the dark canvas it was drawn for; light logos stay on white. */
const PROOF_BAND_BG: Record<string, string> = {
  ainangon: "bg-[#0a1428]",
};

function ProofSection({ service }: { service: ServiceDetail }) {
  const bySlug = new Map<string, CaseStudyCard>(
    CASE_STUDIES_PAGE.cases.map((c) => [c.slug, c])
  );
  const cases = service.proof.caseSlugs
    .map((slug) => bySlug.get(slug))
    .filter((c): c is CaseStudyCard => Boolean(c));
  if (!cases.length) return null;

  return (
    <section
      id="proof"
      data-header-theme="dark"
      className="relative overflow-hidden bg-navy-deep text-white"
    >
      <div className="relative mx-auto max-w-[1400px] px-5 py-20 md:px-10 md:py-28">
        <SectionHeading
          eyebrow={service.proof.eyebrow}
          title={service.proof.title}
          intro={service.proof.intro}
          dark
          number={SECTION_NUMBERS.proof}
        />

        <div className="mt-12 grid gap-5 md:mt-16 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {cases.map((c) => (
            <Link
              key={c.slug}
              href={c.href}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition-transform duration-300 hover:-translate-y-1"
            >
              <div
                className={`flex h-36 items-center justify-center overflow-hidden px-8 ${
                  PROOF_BAND_BG[c.slug] ?? "bg-white/95"
                }`}
              >
                <img
                  src={c.image}
                  alt={c.imageAlt}
                  width={320}
                  height={96}
                  loading="lazy"
                  draggable={false}
                  className="max-h-16 w-auto select-none object-contain"
                />
              </div>
              <div className="flex flex-1 flex-col border-t border-white/10 p-6">
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-orange-brand">
                  {c.industry}
                </p>
                <h3 className="font-heading mt-2.5 text-[1.1rem] font-semibold leading-snug text-white">
                  {c.title}
                </h3>
                <p className="mt-2.5 line-clamp-3 text-[13.5px] leading-relaxed text-white/60">
                  {c.description}
                </p>
                <span className="mt-auto inline-flex items-center gap-2.5 pt-5 text-sm font-semibold text-white/80 transition-colors duration-200 group-hover:text-white">
                  Read the case study
                  <TrailArrow className="h-2.5 w-[18px] transition-transform duration-200 group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── FAQ (light) — CSS-only accordion, no client JS ──────── */

function FaqSection({ service }: { service: ServiceDetail }) {
  return (
    <section
      id="faq"
      data-header-theme="light"
      className="relative overflow-hidden bg-[#d9eaf3] text-ink"
    >
      <div className="noise-overlay" />
      <div className="relative mx-auto max-w-[1400px] px-5 py-20 md:px-10 md:py-28">
        <SectionHeading
          eyebrow={service.faq.eyebrow}
          title={service.faq.title}
          intro={service.faq.intro}
          number={SECTION_NUMBERS.faq}
        />

        <div className="mx-auto mt-12 flex max-w-[860px] flex-col gap-3.5 md:mt-16 lg:ml-[calc((100%-860px)/2)] lg:mr-[calc((100%-860px)/2)]">
          {service.faq.items.map((item) => (
            <details
              key={item.q}
              className="group rounded-2xl border border-navy/10 bg-white/80"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 [&::-webkit-details-marker]:hidden">
                <span className="font-heading text-[1.02rem] font-medium leading-snug text-ink md:text-lg">
                  {item.q}
                </span>
                {/* the section's signature: the quiet plus that opens —
                    rotates to × on open, CSS only */}
                <span
                  aria-hidden="true"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-navy/15 text-lg font-medium leading-none text-orange-brand transition-transform duration-300 group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="px-6 pb-6 text-[14.5px] leading-relaxed text-ink/70">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── CTA + related services (dark promo) ─────────────────── */

function CtaSection({ service }: { service: ServiceDetail }) {
  // related chips stay inside the page's own category shelf
  const others = ALL_SERVICE_DETAILS.filter(
    (s) => s.category === service.category && s.slug !== service.slug
  );
  return (
    <section
      data-header-theme="dark"
      className="relative overflow-hidden bg-navy-deep text-white"
    >
      <div className="relative mx-auto max-w-[1400px] px-5 py-20 md:px-10 md:py-28">
        {/* shadow-free promo card — border + glow only (the house CTA
            language from the industries and FAQ promo cards) */}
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
                {service.cta.title}
              </h2>
              <p className="mt-4 max-w-[52ch] leading-relaxed text-white/65">
                {service.cta.body}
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

        {/* related services — the rest of this category's shelf,
            cross-linked */}
        <div className="mt-14 md:mt-16">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-white/45">
            {CATEGORY_LABEL[service.category] ?? CATEGORY_LABEL.design}
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            {others.map((o) => {
              const Glyph = SERVICE_GLYPHS[o.slug] ?? IconUiUx;
              return (
                <Link
                  key={o.slug}
                  href={`/services/${o.slug}`}
                  className="group inline-flex items-center gap-3 rounded-full border border-white/12 bg-white/[0.03] py-2.5 pl-3.5 pr-5 transition-all duration-200 hover:border-white/30 hover:bg-white/[0.07]"
                >
                  <span className="text-white/70 transition-colors duration-200 group-hover:text-white">
                    <Glyph className="h-[18px] w-[18px]" aria-hidden="true" />
                  </span>
                  <span className="text-sm font-medium text-white/80 transition-colors duration-200 group-hover:text-white">
                    {o.name}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Page shell ───────────────────────────────────────────── */

export function ServicePage({ service }: { service: ServiceDetail }) {
  return (
    <div className="flex min-h-screen flex-col bg-navy-deep">
      <Header live />
      <main className="flex-1">
        <HeroSection service={service} />
        <ProblemsSection service={service} />
        <ScopeSection service={service} />
        <ProcessSection service={service} />
        <ProofSection service={service} />
        <FaqSection service={service} />
        <CtaSection service={service} />
      </main>
      <Footer />
    </div>
  );
}
