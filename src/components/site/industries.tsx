"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { TrailArrow } from "./icons";
import { IndustryEmblem } from "./industries/emblems";
import { INDUSTRIES, type Industry } from "./industries/data";

/**
 * "Personalized for every industry." — the SHELF grid, now carrying the
 * IN-HOUSE EMBLEM SYSTEM (client-approved redesign series, 2026-12:
 * prompts 1–3, docs/design/sections/industries-emblem-spec.md), refined
 * by the client's 2026-12-18 instruction (screenshot pass):
 *   • EMBLEM CELLS — the raster artwork layer is REPLACED by one scaled
 *     house emblem per industry (128-grid, three stroke tiers, exactly
 *     one orange pixel — emblems.tsx). The cell is a SIZE CONTAINER and
 *     the emblem is sized FROM the cell (clamp of cq units), so it can
 *     never crop and never depends on the cell's aspect ratio — the
 *     ≥1200px one-page shelf can turn cells landscape without cutting
 *     anything (F1 closed). No <img>, no veil, no zoom/brightness.
 *   • BOLD PASS (2026-12-18) — the emblem's three tiers widened and
 *     their opacities raised (globals.css emblem contract: .p 3.25 @
 *     100% · .s 2.5 @75% · .t 1.75 @55%) so the glyphs read bolder at
 *     every size; the one-orange-pixel contract is unchanged.
 *   • LEFT COLUMN ALIGNMENT (2026-12-18, client sketch) — the emblem
 *     sits in the SAME left column as the name and the explore link
 *     (same padding, flex-start), stacked icon → name → CTA; it no
 *     longer floats centred in the cell.
 *   • RETIRED BY THE SAME INSTRUCTION — the drafting ordinals
 *     ("01"…, decision D8) and the "+" shelf-lattice marks (frozen
 *     directive F-2): the client asked for the counts and the + marks
 *     to be removed, so both layers are gone (the cells stay
 *     backgroundless — F-1, F-4…F-11 all still true; the ordinal CSS
 *     and the ind-plus lattice wiring left globals.css with them).
 *   • NAMES (decision D5) — container-fitted clamp(19px … 30px), ladder
 *     step 600; long names wrap inside the copy zone, never into the
 *     emblem (flex zones, asserted in the verification probes).
 *   • CTA (decision D4) — TrailArrow ALWAYS visible; the "Explore more"
 *     label reveals on hover/focus on pointer devices and renders
 *     always under (hover: none). Space is reserved (opacity reveal),
 *     so the hover never shifts layout and the accessible name stays
 *     "EdTech Explore more" (Series §Prompt 3.4).
 *   • CANVAS (decision D7) — the section sits on var(--navy-deep)
 *     (#070f20) via bg-navy-deep; the hard-coded artwork navy #070b1a
 *     is retired everywhere (incl. the header mega-veil token swap).
 *   • KEPT DIRECTIVES — backgroundless cells (F-1: no box, radius,
 *     border, background), 2 columns on every phone / 4 from 1200px
 *     (F-4), one solid orange accent (F-5), no shadows (F-6), butter-
 *     curve transform/opacity motion with full reduced-motion snapping
 *     (F-8), quiet emblems — the section's signature is now the emblem
 *     column itself (F-11, marks layer retired).
 *   • ONE-PAGE SHELF + FLOOR (F-3 + decision D3): at ≥1200px width AND
 *     ≥700px viewport height the shell pins to 100svh (capped 1200px)
 *     and the grid absorbs the leftover height as fr rows; on shorter
 *     laptop viewports the section flows naturally instead of squeezing
 *     the cells (globals.css owns the media condition).
 *   • entrance: fade + 16px rise per cell, 70ms stagger, once on
 *     scroll into view — fully disabled under prefers-reduced-motion.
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

/**
 * Reveal-line controller (the work-log-81 pattern, applied to this
 * section): whileInView rides IntersectionObserver, and the site's
 * Lenis wheel glide can hop a small element from "fully below" to
 * "fully above" the viewport in ONE frame — nothing is ever observed,
 * the element sticks at opacity 0 forever (the client-reported Case
 * Studies bug, 2026-12-12; reproduced here on the section heading at
 * 390px during the Prompt 3 probes). ONE passive rAF-throttled
 * listener measures every registered element per frame: the moment an
 * element's top crosses its reveal line (viewport bottom − margin) it
 * flips to shown, and anything a fast glide JUMPED PAST (top already
 * above the line, incl. restored deep scroll positions) is backfilled
 * shown the very next frame — nothing can stick hidden. Same variants,
 * same stagger — the approved entrance look is unchanged.
 */
function useRevealLine(count: number, margins: number[]) {
  const refs = useRef<Array<HTMLElement | null>>(Array(count).fill(null));
  const [shown, setShown] = useState<Set<number>>(() => new Set());

  useEffect(() => {
    let raf = 0;
    const check = () => {
      raf = 0;
      setShown((prev) => {
        let next: Set<number> | null = null;
        refs.current.forEach((el, i) => {
          if (!el || prev.has(i)) return;
          const r = el.getBoundingClientRect();
          if (r.top <= innerHeight - margins[i]) {
            (next ??= new Set(prev)).add(i);
          }
        });
        return next ?? prev;
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(check);
    };
    check();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [count]);

  const setRef = (i: number) => (el: HTMLElement | null) => {
    refs.current[i] = el;
  };
  const isShown = (i: number) => shown.has(i);
  return { setRef, isShown };
}

function IndustryCell({
  ind,
  index,
  shown,
  setRef,
}: {
  ind: Industry;
  index: number;
  shown: boolean;
  setRef: (el: HTMLElement | null) => void;
}) {
  const reduce = useReducedMotion();
  const state = reduce || shown ? "show" : "hidden";

  return (
    <motion.div
      ref={setRef}
      variants={cellReveal}
      initial={state}
      animate={state}
      custom={index}
      className="industry-slot relative w-full"
    >
      {/* the cell — a size container: NO box, NO radius, NO background,
          NO border (F-1); emblem / copy live in flex zones so nothing
          can ever overlap (asserted in the verification probes) */}
      <Link
        href={`/industries/${ind.slug}`}
        className="industry-cell group relative flex aspect-[4/5] flex-col overflow-hidden"
      >
        {/* the emblem — sized from the cell (container-query clamp),
            LEFT-ALIGNED into the copy column (client sketch, 2026-12-18:
            the same padding as the name/CTA below, icon → name → arrow
            stacked); decorative by contract */}
        <span
          aria-hidden="true"
          className="industry-emblem px-3.5 pt-3.5 md:px-5 md:pt-5 xl:px-6 xl:pt-6"
        >
          <IndustryEmblem iconKey={ind.icon} />
        </span>

        {/* copy zone — pinned to the cell's foot; the name wraps within
            its own block and the emblem zone flexes, so long names and
            short cells can never collide */}
        <div className="industry-copy px-3.5 pb-3.5 md:px-5 md:pb-5 xl:px-6 xl:pb-6">
          <h3 className="industry-name font-heading font-semibold tracking-tight text-white">
            {ind.name}
          </h3>
          <span className="explore-pill mt-2 inline-flex w-fit items-center gap-2 text-[11px] font-semibold tracking-wide text-orange-brand md:mt-3 md:text-[13px]">
            <TrailArrow className="h-2 w-3 md:h-2.5 md:w-[18px]" />
            <span className="explore-label">Explore more</span>
          </span>
        </div>
      </Link>
    </motion.div>
  );
}

// SiteControl (2026-12-03): the home route passes DB-driven industry
// data; the code data stays the default so the component is safe alone.
// Admin-created industries without a known icon key render the GENERIC
// drafting emblem — never a broken raster (F9).
export function Industries({ items = INDUSTRIES }: { items?: Industry[] }) {
  const reduce = useReducedMotion();
  /* one reveal-line controller for the whole section (heading ×2 + cells;
     log-81 backfill semantics — see the hook's doc above) */
  const { setRef, isShown } = useRevealLine(items.length + 2, [
    80,
    80,
    ...items.map(() => 40),
  ]);
  const hState = reduce || isShown(0) ? "show" : "hidden";
  const pState = reduce || isShown(1) ? "show" : "hidden";

  return (
    <section
      id="industries"
      data-header-theme="dark"
      className="relative overflow-hidden bg-navy-deep text-white"
    >
      <div className="industries-shell relative mx-auto flex max-w-[1400px] flex-col px-5 py-24 md:px-10 md:py-32">
        {/* header block — display heading left, editorial copy right
            (copy unchanged; the intro weight fixed to the FONT_SYSTEM
            ladder — 400, no font-light) */}
        <div className="grid items-end gap-8 md:grid-cols-[1.35fr_1fr] md:gap-12 lg:gap-16">
          <motion.h2
            ref={setRef(0)}
            variants={headerReveal}
            initial={hState}
            animate={hState}
            custom={0}
            className="font-heading text-4xl font-semibold leading-[1.08] tracking-tight text-white md:text-6xl"
          >
            Personalized for{" "}
            <span className="text-white/50">every industry.</span>
          </motion.h2>

          <motion.p
            ref={setRef(1)}
            variants={headerReveal}
            initial={pState}
            animate={pState}
            custom={1}
            className="max-w-[46ch] font-normal leading-relaxed text-white"
          >
            Different industries bring different users, workflows,
            regulations and business models. Our approach adapts to your
            business and your customers — not the other way around.
          </motion.p>
        </div>

        {/* the shelf grid — backgroundless emblem cells edge-to-edge:
            2 columns on every device, 4 from 1200px (the retired "+"
            lattice's mark wiring left globals.css with the marks);
            56–72px of breathing room between header and grid */}
        <div className="industries-grid mt-[56px] grid grid-cols-2 md:mt-[72px]">
          {items.map((ind, i) => (
            <IndustryCell
              key={ind.slug}
              ind={ind}
              index={i}
              shown={isShown(i + 2)}
              setRef={setRef(i + 2)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
