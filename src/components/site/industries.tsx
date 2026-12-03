"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { motion, useSpring } from "framer-motion";
import { TrailArrow } from "./icons";
import { INDUSTRIES } from "./industries/data";
import { INDUSTRY_ICONS } from "./industries/icons";

/**
 * "Personalized for every industry" — musemind-inspired carousel (client
 * request, 2026-12-03: "musemind.com থেকে অনুপ্রেরণা নিয়ে... এর চেয়েও
 * প্রফেশনাল ও সেরা"). The musemind pattern, upgraded:
 *   • two-line display heading left, editorial description right, paired
 *     circular controls under it (musemind's signature split)
 *   • full-bleed photo cards that bleed off the right edge into a soft
 *     brand fade — the overflow reads as a deliberate continuation, not
 *     an accidental clip; native touch swipe (overflow scroll +
 *     scroll-snap — no JS carousel machinery to break), the buttons drive
 *     the same native scroller
 *   • frosted-glass lower panel per card (real backdrop blur + brand
 *     navy vignette, masked with a soft top edge) — the vignette holds
 *     AA contrast on even the brightest photography
 *   • a scroll progress hairline under the track (brand gradient, spring
 *     smoothed) gives positional feedback at a glance
 *   • staggered whileInView reveals, snap stop points per card
 *   • each card carries the industry's house-style pictogram (client
 *     request, 2026-12-03: "high quality icons" on every industry
 *     surface) and deep-links to its /industries/<slug> detail page —
 *     the copy lives in industries/data.ts (single source of truth).
 * Fully responsive: 74vw cards on the smallest phones, 46vw at sm,
 * fixed comfortable measure from md up — one rhythm at every width.
 * Snap alignment (client report, 2026-12-03: cards "glued to the very
 * left edge" on mobile): the track carries scroll-px matching its px
 * padding, so every snap stop lands the card flush with the section's
 * content grid, exactly like the headings above it.
 */

const reveal = {
  hidden: { opacity: 0, y: 28 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.08,
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};

export function Industries() {
  const track = useRef<HTMLDivElement>(null);
  // scroll progress — 0 (rest) … 1 (end), spring-smoothed into the hairline
  const progress = useSpring(0, { stiffness: 140, damping: 26, mass: 0.6 });
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const sync = () => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    progress.set(max > 0 ? el.scrollLeft / max : 0);
    setAtStart(el.scrollLeft <= 4);
    setAtEnd(el.scrollLeft >= max - 4);
  };

  const nudge = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-card]");
    const step = card ? card.offsetWidth + 24 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <section
      id="industries"
      data-header-theme="dark"
      className="relative overflow-hidden bg-navy-deep text-white"
    >
      <div className="relative mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
        {/* header block — display heading left, editorial copy + controls right
            (the musemind split, tightened to the site's own ramp) */}
        <div className="grid items-end gap-8 md:grid-cols-[1.35fr_1fr] md:gap-12 lg:gap-16">
          <motion.h2
            variants={reveal}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            custom={0}
            className="font-heading text-4xl font-semibold leading-[1.08] tracking-tight text-white md:text-6xl"
          >
            Personalized for{" "}
            <span className="text-white/50">every industry.</span>
          </motion.h2>

          <div>
            <motion.p
              variants={reveal}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              custom={1}
              className="max-w-[46ch] leading-relaxed text-white/65"
            >
              Different industries bring different users, workflows,
              regulations and business models. Our approach adapts to your
              business and your customers — not the other way around.
            </motion.p>

            {/* carousel controls — musemind's paired circles, unified as
                equal solid-white buttons (one affordance language); the
                edge buttons dim when the track rests on that end */}
            <motion.div
              variants={reveal}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              custom={2}
              className="mt-6 flex items-center gap-3"
            >
              <button
                onClick={() => nudge(-1)}
                aria-label="Previous industries"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-navy-deep transition-all duration-200 hover:brightness-110 active:scale-95 aria-disabled:opacity-25"
                aria-disabled={atStart}
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
                  <path d="M15 5 L8 12 L15 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <button
                onClick={() => nudge(1)}
                aria-label="Next industries"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-navy-deep transition-all duration-200 hover:brightness-110 active:scale-95 aria-disabled:opacity-25"
                aria-disabled={atEnd}
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
                  <path d="M9 5 L16 12 L9 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </motion.div>
          </div>
        </div>

        {/* card track — native horizontal scroll (touch swipe on phones),
            snap points per card. scroll-px matches the px padding exactly,
            so every snap position lands the card flush with the section's
            content grid (client report, 2026-12-03: without it, mandatory
            snap parks cards at the raw container edge — x=0, glued to the
            screen's left side on phones). The right edge fades into the
            section background so the bleed reads as continuation. */}
        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          custom={2}
          className="relative mt-12 md:mt-16"
        >
          <div
            ref={track}
            onScroll={sync}
            className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto overscroll-x-contain px-5 pb-2 scroll-px-5 md:-mx-10 md:gap-6 md:px-10 md:scroll-px-10"
          >
            {INDUSTRIES.map((ind) => {
              const Icon = INDUSTRY_ICONS[ind.icon] ?? INDUSTRY_ICONS.PixelGrid;
              return (
                <Link
                  key={ind.slug}
                  href={`/industries/${ind.slug}`}
                  data-card
                  className="group relative aspect-[4/5] w-[74vw] max-w-[340px] shrink-0 snap-start overflow-hidden rounded-2xl sm:w-[46vw] md:w-[300px] lg:w-[316px]"
                >
                  {/* photograph — fills the card; gentle zoom on hover */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`/industries/${ind.slug}.jpg`}
                    alt={ind.name}
                    loading="lazy"
                    draggable={false}
                    className="absolute inset-0 h-full w-full select-none object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                  />

                  {/* frosted lower panel — real backdrop blur under a deep
                    brand-navy vignette, the top edge dissolved by a mask
                    (the musemind frost; the vignette holds AA contrast on
                    even the brightest photography) */}
                  <div
                    aria-hidden="true"
                    className="frost-panel absolute inset-x-0 bottom-0 h-[68%]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[68%] bg-gradient-to-t from-[#060d1c]/95 via-[#0a1428]/78 to-[#0a1428]/10"
                  />

                  {/* industry pictogram — top-right medallion, the house
                      icon style (client request: high-quality icons) */}
                  <span className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white backdrop-blur-md transition-colors duration-300 group-hover:bg-white group-hover:text-navy-deep">
                    <Icon className="h-5 w-5" />
                  </span>

                  {/* card copy — industry name + one-liner + explore link */}
                  <div className="absolute inset-x-0 bottom-0 z-10 flex min-h-[58%] flex-col justify-end p-5 md:p-6">
                    <h3 className="font-heading text-[1.45rem] font-medium leading-tight text-white md:text-[1.55rem]">
                      {ind.name}
                    </h3>
                    <p className="mt-2 max-w-[30ch] text-[13px] leading-snug text-white/80">
                      {ind.cardBlurb}
                    </p>
                    <span className="mt-4 inline-flex w-fit items-center gap-2 rounded-full border border-white/55 px-4 py-1.5 text-xs font-semibold tracking-wide text-white transition-all duration-200 group-hover:border-white group-hover:bg-white group-hover:text-navy-deep">
                      Explore more
                      <TrailArrow className="h-2.5 w-[18px]" />
                    </span>
                  </div>
                </Link>
              );
            })}

            {/* trailing spacer so the last card snaps clear of the edge */}
            <div aria-hidden="true" className="w-1 shrink-0 md:w-2" />
          </div>

          {/* right-edge brand fade — the bleed dissolves into the section
              background: an intentional continuation, never a hard clip */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 hidden w-24 bg-gradient-to-l from-navy-deep via-navy-deep/60 to-transparent md:block"
          />

          {/* scroll progress hairline — brand gradient, spring smoothed;
              positional feedback at a glance */}
          <div className="mt-2 h-[2px] w-full overflow-hidden rounded-full bg-white/[0.14]">
            <motion.div
              style={{ scaleX: progress }}
              className="bg-gradient-brand h-full w-full origin-left rounded-full"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
