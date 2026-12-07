"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { TrailArrow } from "./icons";
import { INDUSTRIES, type Industry } from "./industries/data";

/**
 * "Personalized for every industry" — the "+" SHELF-LATTICE grid (client
 * redesign, 2026-12-08, refinement of the line pass: "বক্স ডীজাইনের বদলে…
 * + চিহ্নের অনুকরণে শেলফ স্ট্র্যাকচার ডীজাইন জাস্ট সিম্পল + এর মত করে এর
 * চার দিকে চার টা এভাবে করে। এবং এই ইন্ড্রাস্ট্রি সেকশনটার ব্যকগ্রাউন্ড একদম
 * প্রতিটা ইন্ড্রাস্ট্রি কার্ড গুলোতে যে ব্যকগ্রাউন্ড আছে সেই ব্যকগ্রাউন্ডেই
 * করবে… আইকন গুলোকে একেবারে শুন্যে ভাসছে অর্থাত একেবারে ব্যাকগ্রাউন্ডলেস
 * মনে হবে যেহেতু উভয় কালার এক"):
 *   • BACKGROUNDLESS — the section canvas IS the artwork's own navy
 *     (#070b1a, sampled off the illustration corners): cells are
 *     transparent, no box/radius/border/gap — every glowing subject
 *     floats in the void, its card invisible because both colors are
 *     one. The legibility veil fades into the SAME #070b1a.
 *   • "+" SHELF MARKS — simple bright-white "+" glyphs at EVERY grid
 *     point (each cell's four corners; shared corners render exactly
 *     once via nth-child rules in globals.css .ind-plus) — the shelf
 *     structure, four marks around every cell.
 *   • ONE responsive grid — 2 columns on EVERY phone, 4 columns from
 *     1200px (the ≥1200px refinement lives in globals.css) — the 8
 *     shipped industries read as exactly 2×4 on PC.
 *   • hover discipline: the approved image zoom stays, no lift; the
 *     keyboard focus ring is an orange ring INSIDE the cell.
 *   • artwork discipline: every illustration carries its subject in the
 *     top ~60% with a navy fade reserved below — object-cover with
 *     object-position top center, never cropped; lazy WebP with
 *     intrinsic size + the aspect-ratio box = zero layout shift.
 *   • 2026-12-08 refinement: names a step BIGGER again (19→32px across
 *     the ramp — client: "প্রতিটা নাম আরো বড় করবে ফন্ট সাইজ"); the
 *     Explore affordance is a BARE orange text+arrow (no box, no wipe).
 *   • LIGHT CORPORATE MOTION (client request, 2026-12-08: "কার্ড গুলো
 *     হালকা কিন্তু কর্পোরেট গ্রেড, একদম মডার্ন এন্ড সিম্পল মোশন —
 *     ইন্টারেক্টিভনেস থাকলে সাইট জীবন্ত লাগে"): four quiet moves on
 *     hover/focus, all on the house butter curve — the artwork zoom
 *     (existing) + a soft brightness breath so the glowing subject
 *     pops, the copy block lifts 4px, the TrailArrow slides, and the
 *     four "+" SHELF MARKS around the pointed cell warm to brand
 *     orange (:has() bridge in globals.css — the shelf itself lights
 *     up around the industry you're reading). No lift on the cell, no
 *     shadows — geometry stays put, only light and 4px of travel.
 *   • entrance: fade + 16px rise per cell, 70ms stagger, once on
 *     scroll into view — fully disabled under prefers-reduced-motion.
 *   • ONE-PAGE SHELF (client request, 2026-12-08: "পিসি ভিউতে এই
 *     সসেকশনটা যেন এক পেজেই দেখা যায়" — in PC view the whole section
 *     must be seen on ONE page): from the 1200px 4-column floor the
 *     shell (.industries-shell) is a 100svh flex column — capped on
 *     very tall monitors, padding-top clearing the floating pill
 *     header — and the grid absorbs the leftover viewport height as
 *     two fr rows while the cells drop their 4/5 aspect for h-full
 *     (globals.css owns every ≥1200 value, unlayered, so the fit is
 *     guaranteed at ANY desktop window height: heading, intro copy and
 *     all 8 industries inside one screen, no intra-section scroll).
 *     Below 1200px nothing changes.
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
      className="industry-slot relative w-full"
    >
      {/* the cell itself — NO box, NO radius, NO background: the artwork
          melts into the section canvas (#070b1a, the illustrations' own
          navy) and the subject floats in the void */}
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

        {/* legibility veil — fades into the SAME #070b1a as the section
            canvas (both colors are one, per the client), so the copy
            always sits on the artwork's own navy fade and the cell edge
            stays invisible; light on PC, deeper on phones where the
            compact copy block rides ~15% higher up the cell (mid/top
            opacity stops stop a to-transparent gradient from fading to
            nothing exactly at the title line — VLM-flagged, 2026-12-08) */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[62%] bg-gradient-to-t from-[#070B1A]/95 via-[#070B1A]/55 to-[#070B1A]/20 md:h-[44%] md:from-[#070B1A]/80 md:via-transparent md:to-transparent"
        />

        {/* copy — pinned to the artwork's navy fade zone; NAME ONLY,
            a step BIGGER (client request, 2026-12-08) over the bare
            orange Explore link. Light corporate motion: the block lifts
            4px on the butter curve while the artwork breathes brighter
            beneath it (globals.css owns the reduced-motion override). */}
        <div className="industry-copy absolute inset-x-0 bottom-0 z-10 p-3.5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1 md:p-5 xl:p-6">
          <h3 className="font-heading text-[19px] font-semibold leading-tight tracking-tight text-white md:text-[25px] xl:text-[32px]">
            {ind.name}
          </h3>
          <span className="explore-pill mt-3 inline-flex w-fit items-center gap-2 text-[11px] font-semibold tracking-wide text-orange-brand md:mt-4 md:text-[13px]">
            Explore more
            <TrailArrow className="h-2 w-3 md:h-2.5 md:w-[18px]" />
          </span>
        </div>
      </Link>

      {/* the "+" shelf marks — four around every cell, one mark per grid
          point (globals.css .ind-plus shows each corner exactly once);
          rendered OUTSIDE the Link so half of an edge mark can ride
          beyond the cell without being clipped by the zoom's
          overflow-hidden; bright solid white, pointer-events none */}
      <span aria-hidden="true" className="ind-plus ind-plus-tl" />
      <span aria-hidden="true" className="ind-plus ind-plus-tr" />
      <span aria-hidden="true" className="ind-plus ind-plus-bl" />
      <span aria-hidden="true" className="ind-plus ind-plus-br" />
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
      className="relative overflow-hidden bg-[#070b1a] text-white"
    >
      <div className="industries-shell relative mx-auto flex max-w-[1400px] flex-col px-5 py-24 md:px-10 md:py-32">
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

        {/* the "+" shelf lattice — backgroundless cells edge-to-edge: 2
            columns on every device, 4 from 1200px; the bright-white "+"
            marks live in globals.css (.industries-grid / .ind-plus) —
            56–72px of breathing room between header and grid */}
        <div className="industries-grid mt-[56px] grid grid-cols-2 md:mt-[72px]">
          {items.map((ind, i) => (
            <IndustryCell key={ind.slug} ind={ind} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
