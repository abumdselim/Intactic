"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import {
  ArrowLeftRight,
  BookOpen,
  Calculator,
  Gavel,
  HandCoins,
  Layers,
  Lock,
  PackageSearch,
  Pill,
  Scale,
  ScanBarcode,
  ScanText,
  ShieldCheck,
  Smartphone,
  WifiOff,
  type LucideIcon,
} from "lucide-react";
import { TrailArrow } from "./icons";

/**
 * "Explore Our Flagship Products" (client request, 2026-12-08: "How we
 * work together সেকশনের আগে একটা নতুন সেকশন… প্রথম প্রজেক্ট হবে
 * Ainangon, domain ainangon.com …"; follow-up: "এরপরে যে প্রজেক্ট টা
 * দেখাবে সেটা হচ্ছে Shamlai | সামলাই, Domain: Shamlai.app …"; restyle
 * same day: "সব প্রোডাক্টেই — শিরোনাম (১লাইনের বেশি না), উপশিরোনাম
 * (১ লাইনের বেশি না), অল্প বর্ণনা ২ বা ৩ লাইন, আর পয়েন্ট করে মেইন
 * ফিচার গুলোর উল্লেখ এক লাইনে (প্রফেশনালি, রিলেভেন্ট এবং প্রিমিয়াম
 * কর্পোরেট গ্রেড আইকন সহ) তারপরেই CTA। বেশি ওভার ডীটেলস যেনো
 * হোমপেজে না দেখায়। ছবি সবসময় ব্যাকগ্রাউন্ডলেস পিএঞ্জিতেই বসবে,
 * কোনো বর্ডার এড করবে না। Live in production নামে বাটন টা থাকবে না";
 * round 3: "বর্ণা মূলক লেখা থাকবে এদের ভেতরের পেজে। আরো কমাতে হবে…
 * এবং আইকন গুলো আরো বোল্ড হতে হবে, আইকন গুলা হবে সাদা। কোনো বক্সের
 * ভেতরে নয় বরং স্বাধীনভাবে থাকবে। খুবই রিলীভেন্ট আর প্রফেশনালি
 * কর্পোরেট মানের আইকন ইমপোর্ট করতে হবে").
 *
 *   • CARD RECIPE (per product, exactly the client's structure):
 *     ghost series number → TITLE = the product name (one line) →
 *     SUBTITLE = the one-line claim → DESCRIPTION = one short line →
 *     FEATURE POINTS = one line each with a premium corporate-grade
 *     icon → CTA. Everything else is retired as homepage over-detail:
 *     the "Live in production" chip, the corpus stats strip and the
 *     evidence line are GONE (they live on the product pages instead).
 *     The long-form product stories live on the INNER pages
 *     (/products/shamlai; ainangon.com), not on the homepage.
 *   • LOGO — backgroundless white-on-transparent PNG, rendered BARE:
 *     no stage tile, no frame, no border of any kind (client rule).
 *     ainangon-logo.png (PIL luminance-alpha) and shamlai-wordmark.png
 *     (trimmed+resized). Bengali glyph shapes are the products' real
 *     brand assets — NOT site text, so FONT_SYSTEM is unaffected.
 *   • ICONS — lucide-react, the most relevant corporate-grade pick per
 *     point (Gavel / Scale / Calculator / BookOpen for Ainangon;
 *     ScanBarcode / HandCoins / WifiOff / PackageSearch for Shamlai),
 *     rendered STANDALONE — no box, no frame: WHITE glyphs, larger
 *     (h-6 w-6) with a bolder stroke (2.25), per the round-3
 *     directive.
 *   • COPY — polished from the client's brief ("সাজিয়ে লিখবে") and
 *     grounded in the product repos (Ainangon+Ukil, Shamlai); the deep
 *     detail stays off the homepage, the numbers live on the dedicated
 *     pages. "Bangladesh's first" positioning is the client's directed
 *     claim (§2.1.3).
 *   • LINKS — the first link renders the solid-orange pill (internal
 *     via next/link), later ones the industries ghost button. Ainangon
 *     → ainangon.com; Shamlai → its dedicated /products/shamlai page +
 *     ghost shamlai.app ↗; Pdfing Pro → its dedicated /products/pdfingpro
 *     page + ghost pdfingpro.intactic.net ↗.
 *   • 03 Pdfing Pro (client request, 2026-12-08: "We need to add another
 *     Product on Product section. This time this is privacy focused saas
 *     tool. Pdfing Pro … it will be pdfingpro.intactic.net") — copy
 *     grounded in the Pdfing Pro repo and its own published landing
 *     claims (109 tool routes, browser-local processing, 10,000+ trust
 *     strip); see ./pdfingpro-data.ts for the honesty rule.
 *   • 04 Pharmasys (client request, 2026-12-08: "as well we need to add
 *     this one too. Pharmasys (AI Driven pharmacy management systems,
 *     offline first infrastructure with 20K+ Bangladeshi medicine
 *     database). Domain - Pharmasys.app") — copy grounded in the
 *     Pharmasys repo and its own published numbers (25,929-medicine
 *     catalog, DGDA DAR/License stats, 100% offline capable markers);
 *     see ./pharmasys-data.ts for the honesty rule.
 *   • STAGE — dark navy (bg-navy-deep, data-header-theme="dark") with
 *     the industries-hero header language; the cards keep their
 *     navy-soft surface and hairline (the client's no-border rule is
 *     about the LOGO, not the card). MOTION — the WorkTogether reveal
 *     system verbatim, disabled under prefers-reduced-motion (§2.1.4).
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
  /** TITLE — the product name, one line. */
  name: string;
  /** SUBTITLE — the one-line claim. */
  subtitle: string;
  /** DESCRIPTION — one short line; the long-form story lives on the
      product's inner page. */
  description: string;
  /** The product's real logo — backgroundless white-on-transparent PNG. */
  logo: string;
  logoW: number;
  logoH: number;
  logoAlt: string;
  /** FEATURE POINTS — one line each, corporate-grade lucide icon. */
  points: { icon: LucideIcon; text: string }[];
  /** CTAs in order — the first renders as the solid-orange pill, any
      later one as the industries ghost button; internal links use <Link>. */
  links: { label: string; href: string; external: boolean }[];
  /** Structured data for the product (Person/Org-safe subset). */
  jsonLd: object;
};

const FLAGSHIP_PRODUCTS: Flagship[] = [
  {
    n: "01",
    name: "Ainangon",
    subtitle:
      "Bangladesh's first AI-driven chamber management system and Legal AI.",
    description:
      "One digital command centre for Bangladesh's chambers and courts.",
    logo: "/products/ainangon/ainangon-logo.png",
    logoW: 1400,
    logoH: 284,
    logoAlt: "Ainangon — the product wordmark in Bengali beside a scales-of-justice icon.",
    points: [
      {
        icon: Gavel,
        text: "Chamber management with live cause lists and hearing countdowns",
      },
      {
        icon: Scale,
        text: "AI judgment synthesizer — ratio decidendi from any judgment PDF",
      },
      {
        icon: Calculator,
        text: "Statute-true calculators — Court Fees, Limitation, Penal Code",
      },
      {
        icon: BookOpen,
        text: "The complete law library of Bangladesh, in Bangla and English",
      },
    ],
    links: [
      {
        label: "Explore Ainangon",
        href: "/products/ainangon",
        external: false,
      },
      {
        label: "ainangon.com ↗",
        href: "https://ainangon.com",
        external: true,
      },
    ],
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
      author: { "@id": "https://intactic.net/#organization" },
    },
  },
  {
    n: "02",
    name: "Shamlai",
    subtitle:
      "The offline-first Bangla POS and credit ledger for Bangladesh's shops.",
    description:
      "The whole shop in Bangla — and it keeps selling when the internet drops.",
    logo: "/products/shamlai/shamlai-wordmark.png",
    logoW: 1400,
    logoH: 444,
    logoAlt: "Shamlai — the product wordmark in Bengali over an underline bar.",
    points: [
      {
        icon: ScanBarcode,
        text: "Bangla-sentence POS that writes sales offline — zero hallucination",
      },
      {
        icon: HandCoins,
        text: "Baki-r khata digitised — dues, collections and SMS receipts",
      },
      {
        icon: WifiOff,
        text: "Offline-first sync — the ledger heals itself on reconnect",
      },
      {
        icon: PackageSearch,
        text: "Inventory and P&L — low-stock alerts and profit trends",
      },
    ],
    links: [
      { label: "Explore Shamlai", href: "/products/shamlai", external: false },
      { label: "shamlai.app ↗", href: "https://shamlai.app", external: true },
    ],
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
      author: { "@id": "https://intactic.net/#organization" },
    },
  },
  {
    n: "03",
    name: "Pdfing Pro",
    subtitle:
      "The privacy-focused PDF suite — 109 free tools that run in your browser.",
    description:
      "Every PDF task from merge to OCR, done locally — your files never leave your device.",
    logo: "/products/pdfingpro/pdfingpro-logo.png",
    logoW: 1400,
    logoH: 297,
    logoAlt: "Pdfing Pro — the product wordmark in white.",
    points: [
      {
        icon: Lock,
        text: "Local-first processing — your files never leave your device",
      },
      {
        icon: Layers,
        text: "109 free tools — merge, split, convert, compress, sign, redact",
      },
      {
        icon: ScanText,
        text: "In-browser OCR, QR tools and batch workflows for whole folders",
      },
      {
        icon: Smartphone,
        text: "Installable PWA and desktop app — works offline, no account needed",
      },
    ],
    links: [
      {
        label: "Explore Pdfing Pro",
        href: "/products/pdfingpro",
        external: false,
      },
      {
        label: "pdfingpro.intactic.net ↗",
        href: "https://pdfingpro.intactic.net",
        external: true,
      },
    ],
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: "Pdfing Pro",
      url: "https://pdfingpro.intactic.net",
      applicationCategory: "UtilitiesApplication",
      applicationSubCategory: "PDF tools",
      operatingSystem: "Web (offline-capable), Windows, macOS, Linux (Electron)",
      description:
        "The privacy-focused PDF suite — 109 free tools that process documents locally in the browser so files never leave the device.",
      author: { "@id": "https://intactic.net/#organization" },
    },
  },
  {
    n: "04",
    name: "Pharmasys",
    subtitle:
      "The AI-driven pharmacy ERP — offline-first, with a 25,929-medicine DGDA-verified database.",
    description:
      "From the counter POS to the DGDA regulatory shield — built for how Bangladeshi pharmacies actually sell.",
    logo: "/products/pharmasys/pharmasys-logo.png",
    logoW: 1400,
    logoH: 230,
    logoAlt: "Pharmasys — the product wordmark in white with a pulse-heart icon.",
    points: [
      {
        icon: Pill,
        text: "25,929-medicine Bangladeshi database with DGDA DAR verification",
      },
      {
        icon: ShieldCheck,
        text: "Prescription sentinel — instant antibiotic & narcotics alerts",
      },
      {
        icon: ArrowLeftRight,
        text: "1-click generic alternatives and price-saver finder",
      },
      {
        icon: WifiOff,
        text: "Offline-first — the counter never waits for the internet",
      },
    ],
    links: [
      {
        label: "Explore Pharmasys",
        href: "/products/pharmasys",
        external: false,
      },
      {
        label: "pharmasys.app ↗",
        href: "https://pharmasys.app",
        external: true,
      },
    ],
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: "Pharmasys",
      url: "https://pharmasys.app",
      applicationCategory: "BusinessApplication",
      applicationSubCategory: "Pharmacy management and ERP",
      operatingSystem: "Web (offline-capable), Windows, macOS, Linux",
      description:
        "The AI-driven, offline-first pharmacy management system with a 25,929-medicine Bangladeshi database and DGDA regulatory shield.",
      author: { "@id": "https://intactic.net/#organization" },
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

        {/* the flagship cards — one per product, numbered as a series,
            each card exactly: title → subtitle → description → icon
            points → CTA */}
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

              <div className="grid gap-10 md:grid-cols-[1.05fr_0.95fr] md:gap-14">
                {/* left rail — ghost series number, the bare backgroundless
                    wordmark, then title / subtitle / description */}
                <div className="flex flex-col items-start">
                  <span
                    aria-hidden="true"
                    className="font-heading text-[2.5rem] font-semibold leading-none text-white/15 transition-colors duration-300 group-hover:text-orange-brand md:text-[3.5rem]"
                  >
                    {p.n}
                  </span>

                  {/* the wordmark — bare PNG on the card, NO tile, NO
                      border (client rule) */}
                  <img
                    src={p.logo}
                    alt={p.logoAlt}
                    width={p.logoW}
                    height={p.logoH}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    className="mt-7 w-full max-w-[300px] select-none"
                  />

                  {/* TITLE — the product name, one line */}
                  <h3 className="font-heading mt-7 text-3xl font-semibold leading-tight tracking-tight text-white md:text-4xl">
                    {p.name}
                  </h3>
                  {/* SUBTITLE — the one-line claim */}
                  <p className="mt-2.5 text-[15.5px] font-medium leading-snug text-white/75 md:text-base">
                    {p.subtitle}
                  </p>
                  {/* DESCRIPTION — one short line (the long-form story
                      lives on the inner page) */}
                  <p className="mt-3 max-w-[52ch] text-[14.5px] leading-relaxed text-white/60 md:text-[15px]">
                    {p.description}
                  </p>
                </div>

                {/* right rail — the feature points, one line each with a
                    corporate-grade icon, THEN the CTA (the client's
                    order) */}
                <div className="flex flex-col md:border-l md:border-white/10 md:pl-14">
                  <ul className="flex flex-col gap-3.5">
                    {p.points.map((pt) => (
                      <li key={pt.text} className="flex items-center gap-4">
                        {/* the icon STANDALONE — no box, no frame:
                            white, larger, bolder stroke (client rule) */}
                        <pt.icon
                          aria-hidden="true"
                          className="h-6 w-6 shrink-0 text-white"
                          strokeWidth={2.25}
                        />
                        <span className="text-[14.5px] leading-relaxed text-white/80 md:text-[15px]">
                          {pt.text}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA — after the points; first link is the solid-orange
                      pill (external anchors open safely; internal ones
                      route in-app), any later link is the ghost button */}
                  <div className="mt-9 flex flex-wrap items-center gap-3">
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
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
