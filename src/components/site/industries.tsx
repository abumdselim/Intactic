"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { TrailArrow } from "./icons";
import { INDUSTRIES, type Industry } from "./industries/data";

/**
 * "Personalized for every industry" — the LINE-SEPARATED grid (client
 * redesign, 2026-12-08: "বক্স ডীজাইন বাদ দিয়ে আমার দেয়া ছবির মত করে
 * লাইন টেনে এমন ডীজাইনে সেপারেট করে করে দেখানো হোক। লাইন গুলো হবে
 * অবশ্যই উজ্জ্বল সাদা"):
 *   • ONE responsive grid — 2 columns on EVERY phone (client request,
 *     2026-12-08), 4 columns from 1200px — the 8 shipped industries read
 *     as exactly 2×4 on PC. NO boxes anymore: cells sit edge-to-edge
 *     (zero gap, zero radius, zero cell border) and are separated ONLY
 *     by thin internal hairlines in bright solid white — the client's
 *     "丰" sketch, one vertical line crossed by the horizontal ones.
 *     The lines live in globals.css (.industries-grid / .industry-cell):
 *     right+bottom borders per cell, nth-child trims the outer edges per
 *     breakpoint, so the section stays frameless on every device.
 *   • hover discipline: the approved image zoom stays, but the old 5px
 *     lift is retired — a lifted cell would drag its hairlines off the
 *     line grid and tear the pattern; keyboard focus = an orange ring
 *     INSIDE the cell (never crossing the white lines)
 *   • artwork discipline: every illustration carries its subject in the
 *     top ~60% with a navy fade reserved below — object-cover with
 *     object-position top center, never cropped; lazy WebP with
 *     intrinsic size + the aspect-ratio box = zero layout shift
 *   • 2026-12-08 refinement (client: "শুধু ইন্ডাস্ট্রি গুলোর নাম
 *     দেখাবে আরো বড় করে"): the industry name alone carries the cell,
 *     set a step larger (17→26px across the ramp); the Explore
 *     affordance is a BARE orange text+arrow (no box, no wipe — the
 *     brand's one solid accent --orange-brand, client request 2026-12-08:
 *     the amber/yellow family is retired), with the 4px arrow slide on
 *     cell hover
 *   • entrance: fade + 16px rise per cell, 70ms stagger, once on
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

const cellReveal = {
  hidden: { opacity: 0, y: 16 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.07, duration: 0.6, ease: EASE },
  }),
};

/** Honest alt text for the shipped illustration set, by slug (read off
 * the artwork itself). Admin industries without shipped artwork fall
 * back to the previous photo set with alt="" — the cell text already
 * names the industry. */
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

function IndustryCell({ ind, index }: { ind: Industry; index: number }) {
  const reduce = useReducedMotion();
  const artwork = CARD_ALTS[ind.slug];

  return (
    <motion.div
      variants={cellReveal}
      initial={reduce ? "show" : "hidden"}
      whileInView="show"
      viewport={{ once: true, margin: "-40px" }}
      custom={index}
      className="w-full"
    >
      {/* the cell itself — NO box, NO radius: the bright-white hairlines
          that separate cells come from the grid rules in globals.css
          (.industries-grid / .industry-cell) */}
      <Link
        href={`/industries/${ind.slug}`}
        className="industry-cell group relative block aspect-[4/5] overflow-hidden"
      >
        {/* artwork — absolute, fills the cell, anchored top center so the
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

        {/* legibility veil — deliberately light on PC (the illustrations
            already fade to the cell navy in their lower zone); on phones
            the compact 2-up copy block rides ~15% higher up the cell, so
            the veil deepens (62% vs 44%) and carries mid/top opacity
            stops — without them a to-transparent linear gradient fades
            to nothing exactly where the title lands (VLM-flagged glow
            bleed behind the copy, 2026-12-08) */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[62%] bg-gradient-to-t from-[#050A18]/95 via-[#050A18]/55 to-[#050A18]/20 md:h-[44%] md:from-[#050A18]/80 md:via-transparent md:to-transparent"
        />

        {/* copy — pinned to the cell's navy fade zone; NAME ONLY
            (client request, 2026-12-08: the blurb is gone, the title is a
            step larger) over the bare orange Explore link */}
        <div className="absolute inset-x-0 bottom-0 z-10 p-3.5 md:p-5 xl:p-6">
          <h3 className="font-heading text-[17px] font-semibold leading-tight tracking-tight text-white md:text-[21px] xl:text-[26px]">
            {ind.name}
          </h3>
          <span className="explore-pill mt-3 inline-flex w-fit items-center gap-2 text-[11px] font-semibold tracking-wide text-orange-brand md:mt-4 md:text-[13px]">
            Explore more
            <TrailArrow className="h-2 w-3 md:h-2.5 md:w-[18px]" />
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
            className="max-w-[46ch] font-light leading-relaxed text-white"
          >
            Different industries bring different users, workflows,
            regulations and business models. Our approach adapts to your
            business and your customers — not the other way around.
          </motion.p>
        </div>

        {/* the line-separated family — one responsive grid, cells
            edge-to-edge: 2 columns on every device (phones included), 4
            columns from 1200px; the bright-white separators live in
            globals.css (.industries-grid / .industry-cell) — 56–72px of
            breathing room between header and grid */}
        <div className="industries-grid mt-[56px] grid grid-cols-2 md:mt-[72px]">
          {items.map((ind, i) => (
            <IndustryCell key={ind.slug} ind={ind} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
