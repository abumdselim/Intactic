"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { TrailArrow } from "./icons";

/**
 * "Explore Our Flagship Products" (client request, 2026-12-08: "How we
 * work together সেকশনের আগে একটা নতুন সেকশন… প্রথম প্রজেক্ট হবে
 * Ainangon, domain ainangon.com …"; same-day follow-up: "এরপরে যে
 * প্রজেক্ট টা দেখাবে সেটা হচ্ছে Shamlai | সামলাই, Domain: Shamlai.app …
 * পুরো প্রজেক্ট টা গভীরভাবে এনালাইসিস করে … ডিজাইন করতে পারো এবং লিখতে
 * পারো" — with the note that Shamlai already has a dedicated page).
 *
 *   • DARK STAGE — the flagship showcase earns the premium navy surface:
 *     bg-navy-deep, data-header-theme="dark" (industries-hero language:
 *     orange-dash eyebrow, orange-accent heading, chips, solid-orange
 *     pill). Sits between OurProcess (light) and WorkTogether (white),
 *     so the home rhythm stays light → dark → white.
 *   • THE CARD SYSTEM is a series, not a one-off: FLAGSHIP_PRODUCTS is
 *     data-driven and numbered (01 = Ainangon, 02 = Shamlai; the next
 *     flagship slots in as 03 without touching the layout).
 *   • COPY — polished from the client's brief ("সাজিয়ে লিখবে, আমার লেখায়
 *     অনেক ভুল থাকতে পারে") and grounded in the product repos: Ainangon +
 *     Ukil (1,687 laws · 7,016 Supreme Court judgments · 48,514 sections)
 *     and Shamlai (offline-first Bangla POS — 20-action RBAC matrix, 100%
 *     JSON export policy, zero external DB / paid SaaS, local-engine POS
 *     parsing, outbox+idempotent offline sync with monthly recovery
 *     drills). Every number and module line comes from each product's own
 *     documentation — §2.1.3 honest data only, nothing invented. The
 *     "Bangladesh's first" positioning is the client's directed claim.
 *   • LINKS — Ainangon has no dedicated page here, so its pill goes to
 *     the domain; Shamlai's primary pill routes to its dedicated
 *     /products/shamlai page with a ghost shamlai.app ↗ beside it.
 *   • LOGO — the client-provided wordmarks, white-on-transparent:
 *     ainangon-logo.png (PIL luminance-alpha) and shamlai-wordmark.png
 *     (already transparent, trimmed+resized; the products page's old
 *     square shamlai-logo.png is untouched). Bengali glyph shapes are the
 *     products' real brand assets — NOT site text, so FONT_SYSTEM's
 *     one-family rule is unaffected.
 *   • MOTION — the WorkTogether reveal system verbatim: fade + rise,
 *     staggered, once in view, disabled under prefers-reduced-motion;
 *     transform/opacity only (§2.1.4).
 */

/** Reveal ease — the site-wide butter curve (§2.1.4). */
const EASE = [0.22, 1, 0.36, 1] as const;

const blockReveal = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.65, ease: EASE },
  }),
};

type Flagship = {
  /** Series number rendered as the ghost figure ("01", "02", …). */
  n: string;
  name: string;
  /** The product's real logo — white-on-transparent PNG. */
  logo: string;
  logoW: number;
  logoH: number;
  logoAlt: string;
  /** One-line positioning the client directed for this product. */
  positioning: string;
  /** Editorial body in the house voice. */
  body: string;
  /** 2×2 capability rows — title + one muted sentence each. */
  features: { title: string; body: string }[];
  /** Corpus/evidence strip under the hairline. */
  stats: { value: string; label: string }[];
  evidence: string;
  /** CTAs in order — the first renders as the solid-orange pill, any
      later one as the industries ghost button; internal links use <Link>. */
  links: { label: string; href: string; external: boolean }[];
  liveLabel: string;
  /** Structured data for the product (Person/Org-safe subset). */
  jsonLd: object;
};

const FLAGSHIP_PRODUCTS: Flagship[] = [
  {
    n: "01",
    name: "Ainangon",
    logo: "/products/ainangon/ainangon-logo.png",
    logoW: 1400,
    logoH: 284,
    logoAlt: "Ainangon — the product wordmark in Bengali beside a scales-of-justice icon.",
    positioning:
      "Bangladesh's first AI-driven chamber management system and Legal AI — built for the country's courts, covering the full breadth of Bangladeshi law.",
    body: "Built for Supreme Court advocates and district chambers, Ainangon replaces scattered physical diaries, loose PDFs and manual court-fee arithmetic with one digital command centre — from the day's cause list to a judgment's binding legal principle, in seconds.",
    features: [
      {
        title: "Chamber management, AI-driven",
        body: "Live cause lists, serial progression and hearing countdowns across the Appellate Division, the High Court and the district benches.",
      },
      {
        title: "AI judgment synthesizer",
        body: "Feed it a judgment PDF and it returns the ratio decidendi, obiter dicta, material facts, statutory provisions and the precedents relied on.",
      },
      {
        title: "Statute-true calculators",
        body: "Court Fees Act 1870 ad-valorem slabs, Limitation Act 1908 limitation periods and the Penal Code 1860 bail schedule — computed from the Acts themselves.",
      },
      {
        title: "The complete law library",
        body: "The Constitution, every Act in force, court rules, gazettes and SROs — searchable in Bangla and English, one question away.",
      },
    ],
    stats: [
      { value: "1,687", label: "Laws collected" },
      { value: "7,016", label: "Supreme Court judgments" },
      { value: "48,514", label: "Sections indexed" },
    ],
    evidence:
      "Every AI answer carries its citation — the exact law it relied on.",
    links: [
      {
        label: "Visit ainangon.com",
        href: "https://ainangon.com",
        external: true,
      },
    ],
    liveLabel: "Live in production",
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: "Ainangon",
      url: "https://ainangon.com",
      applicationCategory: "BusinessApplication",
      applicationSubCategory: "Legal practice management",
      operatingSystem: "Web, Android, iOS (PWA)",
      description:
        "Bangladesh's first AI-driven chamber management system and Legal AI covering the full breadth of Bangladeshi law.",
      author: { "@id": "https://intactic.tech/#organization" },
    },
  },
  {
    n: "02",
    name: "Shamlai",
    logo: "/products/shamlai/shamlai-wordmark.png",
    logoW: 1400,
    logoH: 444,
    logoAlt: "Shamlai — the product wordmark in Bengali over an underline bar.",
    positioning:
      "The offline-first Bangla POS and credit ledger for Bangladesh's shops — AI that writes sales without internet, and a ledger that never gets lost.",
    body: "Shamlai runs the whole shop — point-of-sale, the credit ledger (baki-r khata), inventory and P&L — entirely in Bangla, in taka and poisha, on the Dhaka clock. When the internet drops it keeps selling; when the network returns, the ledger heals itself.",
    features: [
      {
        title: "POS that speaks Bangla",
        body: "Ring up a sale by typing a Bangla sentence — parsed by a local AI engine that runs offline with zero cost and zero hallucination — or take the classic POS path.",
      },
      {
        title: "The baki ledger, digitised",
        body: "Per-customer credit and collection history with partial payments and SMS receipts — every due tracked to the last paisa.",
      },
      {
        title: "Offline-first by design",
        body: "Sales queue in an outbox and replay idempotently when the network returns — double-entry safe, proven by monthly recovery drills.",
      },
      {
        title: "Inventory, expenses and P&L",
        body: "Stock movements, restocks and low-stock alerts; profit-and-loss built from per-item cost snapshots, with revenue and profit trends.",
      },
    ],
    stats: [
      { value: "20", label: "Server-enforced RBAC actions" },
      { value: "100%", label: "JSON data export, any plan" },
      { value: "0", label: "External database or paid SaaS" },
    ],
    evidence:
      "AI writes the sale — but the money math stays deterministic, checked in one atomic transaction.",
    links: [
      { label: "Explore Shamlai", href: "/products/shamlai", external: false },
      { label: "shamlai.app ↗", href: "https://shamlai.app", external: true },
    ],
    liveLabel: "Live in production",
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: "Shamlai",
      url: "https://shamlai.app",
      applicationCategory: "BusinessApplication",
      applicationSubCategory: "Point of sale and shop management",
      operatingSystem: "Web (offline-capable)",
      description:
        "The offline-first Bangla POS and credit ledger for Bangladesh's small and medium shops.",
      author: { "@id": "https://intactic.tech/#organization" },
    },
  },
];

export function FlagshipProducts() {
  const reduce = useReducedMotion();

  return (
    <section
      id="flagship-products"
      data-header-theme="dark"
      className="relative overflow-hidden bg-navy-deep text-white"
    >
      <div className="relative mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
        {/* section header — the industries-hero language on a quiet scale:
            orange-dash eyebrow, display heading with the orange accent,
            one intro paragraph */}
        <motion.div
          variants={blockReveal}
          initial={reduce ? "show" : "hidden"}
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          custom={0}
        >
          <p className="flex items-center gap-2.5 text-[11px] font-medium uppercase tracking-[0.22em] text-white/60">
            <span className="bg-orange-brand h-px w-4 shrink-0" aria-hidden="true" />
            Built and operated in-house
          </p>
          <h2 className="font-heading mt-4 max-w-[24ch] text-4xl font-semibold leading-[1.08] tracking-tight text-white md:text-6xl">
            Explore Our Flagship{" "}
            <span className="text-orange-brand">Products.</span>
          </h2>
          <p className="mt-6 max-w-[62ch] leading-relaxed text-white/70 md:text-lg">
            Intactic doesn&apos;t stop at client work — we design, engineer
            and operate our own products, and we run them in production like
            we run yours. The flagship line starts here.
          </p>
        </motion.div>

        {/* the flagship cards — navy-soft evidence-card language, one per
            product, numbered as a series */}
        <div className="mt-14 flex flex-col gap-8 md:mt-16 md:gap-10">
          {FLAGSHIP_PRODUCTS.map((p, i) => (
            <motion.article
              key={p.n}
              variants={blockReveal}
              initial={reduce ? "show" : "hidden"}
              whileInView="show"
              viewport={{ once: true, margin: "-60px" }}
              custom={i + 1}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-navy-soft p-6 md:p-12"
            >
              <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(p.jsonLd) }}
              />

              <div className="grid gap-10 md:grid-cols-[0.95fr_1.05fr] md:gap-14">
                {/* left rail — ghost series number, the wordmark on its
                    own stage, positioning, live badge, CTA */}
                <div className="flex flex-col items-start">
                  <div className="flex w-full items-start justify-between gap-6">
                    <span
                      aria-hidden="true"
                      className="font-heading text-[2.5rem] font-semibold leading-none text-white/15 transition-colors duration-300 group-hover:text-orange-brand md:text-[3.5rem]"
                    >
                      {p.n}
                    </span>
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-white/70">
                      <span
                        aria-hidden="true"
                        className="bg-orange-brand h-1.5 w-1.5 animate-pulse rounded-full"
                      />
                      {p.liveLabel}
                    </span>
                  </div>

                  {/* the wordmark stage — the product's own brand asset,
                      framed like the industries CTA band (hairline, deep
                      surface), NOT a browser mock-up */}
                  <div className="mt-8 inline-flex w-full max-w-[420px] items-center justify-center rounded-2xl border border-white/10 bg-navy-deep/70 px-7 py-8">
                    <img
                      src={p.logo}
                      alt={p.logoAlt}
                      width={p.logoW}
                      height={p.logoH}
                      loading="lazy"
                      decoding="async"
                      draggable={false}
                      className="w-full max-w-[340px] select-none"
                    />
                  </div>

                  <h3 className="font-heading mt-8 text-[22px] font-semibold leading-snug tracking-tight text-white md:text-2xl">
                    {p.positioning}
                  </h3>
                  <p className="mt-3 text-[14.5px] leading-relaxed text-white/65 md:text-[15px]">
                    {p.body}
                  </p>

                  {/* CTAs — first link is the solid-orange pill (external
                      anchors open safely; internal ones route in-app),
                      any later link is the industries ghost button */}
                  <div className="mt-8 flex w-full flex-wrap items-center gap-3">
                    {p.links.map((l, li) =>
                      l.external ? (
                        <a
                          key={l.href}
                          href={l.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={
                            li === 0
                              ? "bg-orange-brand inline-flex items-center justify-center gap-3 rounded-full px-8 py-4 text-[16px] font-bold text-black transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98]"
                              : "inline-flex items-center justify-center gap-2.5 rounded-full border border-white/20 px-7 py-3.5 text-[15px] font-semibold text-white transition-colors duration-200 hover:border-white/50 hover:bg-white/[0.04]"
                          }
                        >
                          {li === 0 && <TrailArrow className="h-3 w-[24px]" />}
                          {l.label}
                        </a>
                      ) : (
                        <Link
                          key={l.href}
                          href={l.href}
                          className="bg-orange-brand inline-flex items-center justify-center gap-3 rounded-full px-8 py-4 text-[16px] font-bold text-black transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98]"
                        >
                          {l.label}
                          <TrailArrow className="h-3 w-[24px]" />
                        </Link>
                      ),
                    )}
                  </div>
                </div>

                {/* right rail — the capability rows + the corpus strip,
                    the about-page dash-list scaled onto the dark surface */}
                <div className="flex flex-col justify-between gap-8 md:border-l md:border-white/10 md:pl-14">
                  <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
                    {p.features.map((f) => (
                      <li key={f.title} className="flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className="bg-orange-brand mt-2.5 h-px w-4 shrink-0"
                        />
                        <span>
                          <span className="font-medium text-white">
                            {f.title}
                          </span>
                          <span className="mt-1 block text-[13.5px] leading-relaxed text-white/60">
                            {f.body}
                          </span>
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* corpus strip — the product's own verified numbers;
                      the evidence line is qualitative, never a metric */}
                  <div className="border-t border-white/10 pt-6">
                    <div className="grid grid-cols-3 gap-4">
                      {p.stats.map((s) => (
                        <div key={s.label} className="flex flex-col gap-1.5">
                          <span className="font-heading text-2xl font-bold tracking-tight text-white tabular-nums md:text-3xl">
                            {s.value}
                          </span>
                          <span className="text-xs leading-snug text-white/55 md:text-[13px]">
                            {s.label}
                          </span>
                        </div>
                      ))}
                    </div>
                    <p className="mt-4 text-[13px] leading-relaxed text-white/55">
                      {p.evidence}
                    </p>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
