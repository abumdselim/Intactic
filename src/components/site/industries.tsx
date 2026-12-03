"use client";

import type { CSSProperties } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { PixelGrid, TrailArrow } from "./icons";
import { INDUSTRIES, type Industry } from "./industries/data";
import { INDUSTRY_ICONS } from "./industries/icons";

/**
 * "Personalized for every industry" — the premium enterprise card
 * family (client brief, 2026-12-03: new abstract illustration set +
 * per-card warm/cool accent rhythm; copy, links and the section shell
 * unchanged):
 *   • ONE reusable IndustryCard driven by the items array (DB-first via
 *     the home route, code data as the safety net)
 *   • ONE responsive grid — 1 column on phones (≤420px card, centered),
 *     2 columns md+, 4 columns from 1200px; the mobile swipe slider
 *     and its round buttons are retired (superseded by this layout)
 *   • per-card accent pair --card-accent-from/--card-accent-to (warm
 *     #ff7a18→#ffc857 or cool #22d3ee→#3b82f6) keyed by slug — the
 *     illustration set's own checkerboard rhythm; hover lift, accent
 *     border, soft glow, focus ring and the Explore-more pill's
 *     gradient fill all derive from the card's own accent (that
 *     interaction system lives in globals.css: .industry-card)
 *   • artwork discipline: every illustration carries its subject in the
 *     top ~60% with a navy fade reserved below — object-cover with
 *     object-position top center, never cropped; lazy WebP with
 *     intrinsic size + the aspect-ratio box = zero layout shift
 *   • entrance: fade + 16px rise per card, 70ms stagger, once on
 *     scroll into view — fully disabled under prefers-reduced-motion
 */

/** Reveal ease — the site-wide butter curve (§2.1.4). */
const EASE = [0.22, 1, 0.36, 1] as const;

const headerReveal = {
  hidden: { opacity: 0, y: 28 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.65, ease: EASE },
  }),
};

const cardReveal = {
  hidden: { opacity: 0, y: 16 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.07, duration: 0.6, ease: EASE },
  }),
};

/* Per-card accent pairs — the checkerboard rhythm of the illustration
   set (row 1: warm/cool/warm/cool, row 2: cool/warm/cool/warm); each
   artwork's own dominant gradient matches its card's accent. */
const ACCENT_WARM = { from: "#FF7A18", to: "#FFC857" } as const;
const ACCENT_COOL = { from: "#22D3EE", to: "#3B82F6" } as const;

const CARD_ACCENTS: Record<string, { from: string; to: string }> = {
  edtech: ACCENT_WARM,
  ecommerce: ACCENT_COOL,
  legaltech: ACCENT_WARM,
  pharma: ACCENT_COOL,
  telecom: ACCENT_COOL,
  retail: ACCENT_WARM,
  "software-ites": ACCENT_COOL,
  startups: ACCENT_WARM,
};

/** Honest alt text for the shipped illustration set, by slug (read off
 *  the artwork itself). Admin industries without shipped artwork fall
 *  back to the previous photo set with alt="" — the card text already
 *  names the industry. */
const CARD_ALTS: Record<string, string> = {
  edtech:
    "Abstract illustration of a graduation cap above an open book, representing EdTech software.",
  ecommerce:
    "Abstract illustration of a shopping bag with a rising trend line, representing e-commerce software.",
  legaltech:
    "Abstract illustration of the scales of justice, representing Legal Tech software.",
  pharma:
    "Abstract illustration of a laboratory flask with molecules, representing Pharma software.",
  telecom:
    "Abstract illustration of a signal tower radiating connection rings, representing Telecom software.",
  retail:
    "Abstract illustration of a storefront with a scalloped awning, representing Retail software.",
  "software-ites":
    "Abstract illustration of a code window with connected circuit nodes, representing Software & ITES.",
  startups:
    "Abstract illustration of a rocket launch beside an orbiting planet, representing Startups software.",
};

function IndustryCard({ ind, index }: { ind: Industry; index: number }) {
  const reduce = useReducedMotion();
  // unknown (admin-created) slugs keep the checkerboard rhythm by position
  const accent =
    CARD_ACCENTS[ind.slug] ?? (index % 2 === 0 ? ACCENT_WARM : ACCENT_COOL);
  const artwork = CARD_ALTS[ind.slug];
  const Icon = INDUSTRY_ICONS[ind.icon] ?? PixelGrid;

  return (
    <motion.div
      variants={cardReveal}
      initial={reduce ? "show" : "hidden"}
      whileInView="show"
      viewport={{ once: true, margin: "-40px" }}
      custom={index}
      className="w-full max-w-[420px] md:max-w-none"
    >
      <Link
        href={`/industries/${ind.slug}`}
        style={
          {
            "--card-accent-from": accent.from,
            "--card-accent-to": accent.to,
          } as CSSProperties
        }
        className="industry-card group relative block aspect-[4/5] overflow-hidden rounded-3xl"
      >
        {/* artwork — absolute, fills the card, anchored top center so the
            subject (top ~60%) is never cropped; intrinsic attributes +
            the aspect-ratio box keep CLS at zero */}
        <img
          src={
            artwork
              ? `/images/industries/${ind.slug}.webp`
              : `/industries/${ind.slug}.jpg`
          }
          alt={artwork ?? ""}
          width={1200}
          height={1500}
          loading="lazy"
          decoding="async"
          draggable={false}
          className="absolute inset-0 h-full w-full select-none object-cover object-top"
        />

        {/* legibility veil — deliberately light: the illustrations already
            fade to the card navy in their lower zone */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[44%] bg-gradient-to-t from-[#050A18]/80 to-transparent"
        />

        {/* icon chip — glass square, top-left; the house pictogram's
            stroke carries the card's own accent (§2.1.6: the original
            icon family, never a lucide import) */}
        <span
          aria-hidden="true"
          className="absolute left-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.14] bg-white/[0.08] text-(--card-accent-from) backdrop-blur-md"
        >
          <Icon className="h-6 w-6" />
        </span>

        {/* copy — pinned to the card's navy fade zone */}
        <div className="absolute inset-x-0 bottom-0 z-10 p-5 lg:p-6">
          <h3 className="font-heading text-[21px] font-semibold leading-tight tracking-tight text-white">
            {ind.name}
          </h3>
          <p className="mt-2 line-clamp-2 max-w-[30ch] text-[13px] leading-[1.5] text-white/[0.68]">
            {ind.cardBlurb}
          </p>
          <span className="explore-pill mt-4 inline-flex w-fit items-center gap-2 rounded-full border border-white/35 px-4 py-1.5 text-[13px] font-semibold tracking-wide text-white">
            Explore more
            <TrailArrow className="h-2.5 w-[18px]" />
          </span>
        </div>
      </Link>
    </motion.div>
  );
}

// SiteControl (2026-12-03): the home route passes DB-driven industry
// data; the code data stays the default so the component is safe alone.
export function Industries({ items = INDUSTRIES }: { items?: Industry[] }) {
  const reduce = useReducedMotion();

  return (
    <section
      id="industries"
      data-header-theme="dark"
      className="relative overflow-hidden bg-navy-deep text-white"
    >
      <div className="relative mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
        {/* header block — display heading left, editorial copy right
            (unchanged copy and structure) */}
        <div className="grid items-end gap-8 md:grid-cols-[1.35fr_1fr] md:gap-12 lg:gap-16">
          <motion.h2
            variants={headerReveal}
            initial={reduce ? "show" : "hidden"}
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            custom={0}
            className="font-heading text-4xl font-semibold leading-[1.08] tracking-tight text-white md:text-6xl"
          >
            Personalized for{" "}
            <span className="text-white/50">every industry.</span>
          </motion.h2>

          <motion.p
            variants={headerReveal}
            initial={reduce ? "show" : "hidden"}
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            custom={1}
            className="max-w-[46ch] leading-relaxed text-white/65"
          >
            Different industries bring different users, workflows,
            regulations and business models. Our approach adapts to your
            business and your customers — not the other way around.
          </motion.p>
        </div>

        {/* the card family — one responsive grid: ≤420px cards centered on
            phones, 2 columns md+, 4 columns from 1200px (the ≥1200px
            refinement lives in globals.css: .industries-grid); 56–72px of
            breathing room between header and grid */}
        <div className="industries-grid mt-[56px] grid grid-cols-1 justify-items-center gap-5 md:mt-[72px] md:grid-cols-2 md:justify-items-stretch">
          {items.map((ind, i) => (
            <IndustryCard key={ind.slug} ind={ind} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
