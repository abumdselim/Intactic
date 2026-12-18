import Link from "next/link";
import type { ReactNode } from "react";
import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";
import { INDUSTRY_ICONS } from "./icons";
import { INDUSTRY_VISUALS } from "./visuals";
import { INDUSTRIES, type Industry } from "./data";
import { TrailArrow } from "../icons";

/**
 * Industry detail page (client request, 2026-12-03): brand-inspired
 * structure, Intactic's own corporate voice, one shared template for all
 * eight /industries/[slug] routes.
 *
 * Design system notes:
 *   • HERO — a DARK navy hero like the home page's, so the header pill
 *     behaves exactly like home (free cluster at first paint → pill on
 *     scroll → hide/show rhythm; client directive: "হেডার ফিল
 *     ফাংশনালিটি মূল হোমপেজের মতই"). Because the pill logic in
 *     header/index.tsx pins every route except "/", these pages render
 *     the <Header> directly and the pill is LIVE here (see the pinned
 *     carve-out in header/index.tsx).
 *   • CHALLENGES — light #d9eaf3 canvas (the capabilities surface): each
 *     pressure in a white card with a house-style icon.
 *   • APPROACH — dark navy band: numbered steps down a hairline spine.
 *   • DELIVERABLES — light canvas: a 2×3 grid of compact cards.
 *   • CTA — navy promo card (the FAQ promo language).
 *   • RELATED — the other industries as quiet chips, so every page
 *     cross-links (SEO + discovery).
 * Fully responsive: single column under md, grids from md/lg up; every
 * block re-verified at 320/360/390/768/1024/1280/1440.
 */

/* ── Hero ─────────────────────────────────────────────────── */

/** Hero art + honest alt text for the approved isometric illustration
 *  set (art pack v2, 2026-12-03: one glass pedestal, one hero object,
 *  navy + brand orange only — 1600×1000, 16:10). Slugs without shipped
 *  artwork render no hero <img> at all (retirement pass 2026-12-18:
 *  the /industries/<slug>-hero.jpg fallback set is deleted and never
 *  existed for admin-created slugs); admin-created industries have
 *  neither art, same as before. */
const HERO_ART: Record<string, string> = {
  edtech: "Isometric illustration of a graduation cap on a stack of books atop a glass pedestal",
  ecommerce: "Isometric illustration of a parcel with an amber tape band beside a payment card on a glass pedestal",
  legaltech: "Isometric illustration of a courthouse with columns and a glowing doorway on a glass pedestal",
  pharma: "Isometric illustration of three glass vials with amber liquid beside a floating molecule on a glass pedestal",
  telecom: "Isometric illustration of a lattice tower with expanding signal rings on a glass pedestal",
  retail: "Isometric illustration of a storefront with an amber-striped awning on a glass pedestal",
  "software-ites": "Isometric illustration of stacked glass layers with a glowing code glyph on a glass pedestal",
  startups: "Isometric illustration of a rocket launching from its pad on a glass pedestal",
};

function HeroSection({ industry }: { industry: Industry }) {
  const Icon = INDUSTRY_ICONS[industry.icon] ?? INDUSTRY_ICONS.PixelGrid;
  const Visual = INDUSTRY_VISUALS[industry.slug];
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
                  href="/#industries"
                  className="transition-colors hover:text-white"
                >
                  Industries
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-white/80">
                {industry.name}
              </li>
            </ol>
          </nav>

          {/* eyebrow — the industry's pictogram sits FREE (no box, no
              border — client: premium icons live inside the pages,
              standing independently) beside the gradient hairline */}
          <p className="flex items-center gap-2.5 text-[11px] font-medium uppercase tracking-[0.22em] text-white/60">
            <span className="bg-orange-brand h-px w-4 shrink-0" aria-hidden="true" />
            <Icon className="h-[18px] w-[18px] shrink-0 text-orange-brand" aria-hidden="true" />
            {industry.hero.eyebrow}
          </p>

          <h1 className="font-heading mt-4 max-w-[20ch] text-[2.7rem] font-bold leading-[1.05] tracking-tight text-white sm:text-6xl md:text-[4.2rem]">
            {industry.hero.headline}{" "}
            <span className="text-orange-brand">{industry.hero.accent}</span>
          </h1>

          <p className="mt-6 max-w-[58ch] leading-relaxed text-white/70 md:text-lg">
            {industry.hero.intro}
          </p>

          {/* focus chips */}
          <ul className="mt-8 flex flex-wrap gap-2.5">
            {industry.hero.chips.map((chip) => (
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
              href="#challenges"
              className="inline-flex w-fit items-center justify-center gap-2.5 rounded-full border border-white/20 px-7 py-3.5 text-[15px] font-semibold text-white transition-colors duration-200 hover:border-white/50 hover:bg-white/[0.04]"
            >
              See how we solve it
            </Link>
          </div>
        </div>

        {/* hero panel — the industry artwork: the approved isometric hero
            illustration up top (art pack v2, 2026-12-03: one glass
            pedestal, one hero object, navy + brand orange — replaces the
            retired photoreal set), the hand-built SVG data scene below it,
            stats woven between the two so the panel reads as one
            instrument, not two stacked images. Shadow-free (client: no
            shadows) — the panel separates from the background by its
            hairline border alone. */}
        <div className="relative mx-auto w-full max-w-[520px] md:mx-0 md:justify-self-end">
          <div className="overflow-hidden rounded-3xl border border-white/10">
            {/* hero illustration — that industry's visual identity.
                Retirement pass (2026-12-18, client OK): sectors WITHOUT
                shipped hero art no longer reference the retired
                /industries/<slug>-hero.jpg fallback (the file set is
                deleted and the old path never existed for admin-created
                slugs — the <img> was a guaranteed broken request); the
                panel simply starts at the SVG scene / stat strip. */}
            {HERO_ART[industry.slug] && (
              <img
                src={`/images/industries/${industry.slug}-hero.webp`}
                alt={HERO_ART[industry.slug]}
                width={1600}
                height={1000}
                draggable={false}
                className="aspect-[16/10] w-full select-none object-cover"
              />
            )}
            {/* SVG scene — that industry's story in miniature, drawn in
                the brand language; sits on its own navy canvas so the
                thumbnail and the scene read as one composed panel.
                Guarded: an unknown slug simply omits the scene. */}
            {Visual && (
              <div className="border-t border-white/10 bg-navy-deep">
                <Visual className="w-full" />
              </div>
            )}
            {/* stat strip — the panel's footer instrument.
                Audit fix (2026-12-03): at md the 20px cells' padding
                (px-5) left 56px for 69px-wide values ("100%", "4.9/5") —
                unbreakable words spilled over the divide into the next
                cell. md now uses px-3 and a one-step-smaller value
                (text-xl), with lg restoring the full text-2xl once the
                panel column is wide again. */}
            <div className="grid grid-cols-3 divide-x divide-white/10 border-t border-white/10 bg-[#060d1c]">
              {industry.stats.map((s) => (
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

/* ── Challenges (light) ───────────────────────────────────── */

function ChallengesSection({ industry }: { industry: Industry }) {
  return (
    <section
      id="challenges"
      data-header-theme="light"
      className="relative overflow-hidden bg-[#d9eaf3] text-ink"
    >
      <div className="noise-overlay" />
      <div className="relative mx-auto max-w-[1400px] px-5 py-20 md:px-10 md:py-28">
        <SectionHeading
          eyebrow="The problem space"
          title={industry.challengesTitle}
          accent=""
          intro={industry.challengesIntro}
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 md:mt-16 lg:grid-cols-4 lg:gap-6">
          {industry.challenges.map((c) => {
            const Icon = INDUSTRY_ICONS[c.icon] ?? INDUSTRY_ICONS.PixelGrid;
            return (
              <article
                key={c.title}
                className="flex flex-col rounded-2xl border border-navy/10 bg-white/80 p-6 transition-transform duration-300 hover:-translate-y-1 lg:p-7"
              >
                {/* pictogram — FREE, no box/border (client: icons stand
                    independently inside the pages) */}
                <span className="text-navy">
                  <Icon className="h-8 w-8" />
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

/* ── Approach (dark) ──────────────────────────────────────── */

function ApproachSection({ industry }: { industry: Industry }) {
  return (
    <section
      data-header-theme="dark"
      className="relative overflow-hidden bg-navy-deep text-white"
    >
      <div className="relative mx-auto max-w-[1400px] px-5 py-20 md:px-10 md:py-28">
        <SectionHeading
          eyebrow="Our approach"
          title={industry.approachTitle}
          accent=""
          intro={industry.approachIntro}
          dark
        />

        <div className="relative mt-12 max-w-[860px] md:mt-16 lg:ml-[calc((100%-860px)/2)]">
          {/* hairline spine on the left of the steps */}
          <span
            aria-hidden="true"
            className="absolute bottom-4 left-[19px] top-4 w-px bg-gradient-to-b from-white/25 via-white/12 to-transparent md:left-[23px]"
          />
          <ol className="flex flex-col gap-10 md:gap-12">
          {industry.approach.map((step, i) => (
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

/* ── Deliverables (light) ─────────────────────────────────── */

function DeliverablesSection({ industry }: { industry: Industry }) {
  return (
    <section
      data-header-theme="light"
      className="relative overflow-hidden bg-[#d9eaf3] text-ink"
    >
      <div className="noise-overlay" />
      <div className="relative mx-auto max-w-[1400px] px-5 py-20 md:px-10 md:py-28">
        <SectionHeading
          eyebrow="Scope of work"
          title={industry.deliverablesTitle}
          accent=""
          intro={industry.deliverablesIntro}
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 md:mt-16 md:grid-cols-3 md:gap-6">
          {industry.deliverables.map((d) => (
            <article
              key={d.title}
              className="group relative overflow-hidden rounded-2xl border border-navy/10 bg-white/80 p-6 transition-transform duration-300 hover:-translate-y-1 lg:p-7"
            >
              <span
                aria-hidden="true"
                className="bg-orange-brand absolute left-0 top-0 h-full w-1 origin-top scale-y-0 transition-transform duration-300 group-hover:scale-y-100"
              />
              <h3 className="font-heading flex items-start gap-3 text-[1.15rem] font-semibold leading-snug text-ink">
                {d.title}
              </h3>
              <p className="mt-3 text-[13.5px] leading-relaxed text-ink/65">
                {d.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── CTA + related (dark promo) ───────────────────────────── */

function CtaSection({ industry }: { industry: Industry }) {
  const others = INDUSTRIES.filter((i) => i.slug !== industry.slug).slice(0, 4);
  return (
    <section
      data-header-theme="dark"
      className="relative overflow-hidden bg-navy-deep text-white"
    >
      <div className="relative mx-auto max-w-[1400px] px-5 py-20 md:px-10 md:py-28">
        {/* shadow-free promo card — border + glow only (client: no
            navy shadows anywhere on the industry surfaces) */}
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-navy-soft p-8 md:p-14">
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
                {industry.ctaTitle}
              </h2>
              <p className="mt-4 max-w-[52ch] leading-relaxed text-white/65">
                {industry.ctaBody}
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

        {/* related industries — quiet cross-links */}
        <div className="mt-14 md:mt-16">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-white/45">
            Explore other industries
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            {others.map((o) => {
              const Icon = INDUSTRY_ICONS[o.icon] ?? INDUSTRY_ICONS.PixelGrid;
              return (
                <Link
                  key={o.slug}
                  href={`/industries/${o.slug}`}
                  className="group inline-flex items-center gap-3 rounded-full border border-white/12 bg-white/[0.03] py-2.5 pl-3.5 pr-5 transition-all duration-200 hover:border-white/30 hover:bg-white/[0.07]"
                >
                  <span className="text-white/70 transition-colors duration-200 group-hover:text-white">
                    <Icon className="h-[18px] w-[18px]" />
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

export function IndustryPage({ industry }: { industry: Industry }) {
  return (
    <div className="flex min-h-screen flex-col bg-navy-deep">
      <Header live />
      <main className="flex-1">
        <HeroSection industry={industry} />
        <ChallengesSection industry={industry} />
        <ApproachSection industry={industry} />
        <DeliverablesSection industry={industry} />
        <CtaSection industry={industry} />
      </main>
      <Footer />
    </div>
  );
}
