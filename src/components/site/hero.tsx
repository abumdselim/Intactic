"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, IconRatingBadge, IconStarPremium, TrailArrow } from "./icons";
import { cn } from "@/lib/utils";

/**
 * Hero background — Musemind-style flowing light ribbon.
 * Layered S-curve strokes (deep blue glow → bright white core + fine
 * fiber strands) cresting on the right, with a soft reflection below.
 * Pure SVG + blur, animated with transform-only drift (60fps-safe).
 */
function LightRibbon() {
  const mainPath =
    "M -140 545 C 240 600, 520 665, 830 605 C 1070 558, 1190 415, 1560 395";

  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* deep blue undertone */}
      <div
        className="aurora-1 aurora-blob"
        style={{
          width: "60vw",
          height: "36vw",
          left: "-10%",
          bottom: "-14%",
          background:
            "radial-gradient(closest-side, rgba(27,58,128,0.55), rgba(12,22,44,0))",
        }}
      />

      {/* flowing light ribbon */}
      <motion.div
        className="absolute inset-0"
        animate={{ y: [0, -12, 0], x: [0, 9, 0] }}
        transition={{ repeat: Infinity, duration: 17, ease: "easeInOut" }}
        style={{ willChange: "transform" }}
      >
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          <defs>
            <filter id="ribbon-blur-wide" x="-40%" y="-80%" width="180%" height="260%">
              <feGaussianBlur stdDeviation="70" />
            </filter>
            <filter id="ribbon-blur-mid" x="-40%" y="-80%" width="180%" height="260%">
              <feGaussianBlur stdDeviation="24" />
            </filter>
            <filter id="ribbon-blur-core" x="-40%" y="-80%" width="180%" height="260%">
              <feGaussianBlur stdDeviation="5" />
            </filter>
            <filter id="ribbon-blur-hair" x="-40%" y="-80%" width="180%" height="260%">
              <feGaussianBlur stdDeviation="0.7" />
            </filter>
            <radialGradient id="crest-bloom" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.85" />
              <stop offset="28%" stopColor="#9cc3ff" stopOpacity="0.5" />
              <stop offset="62%" stopColor="#2b5fc4" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#2b5fc4" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* reflection — faint mirrored wave below */}
          <g transform="translate(0,760) scale(1,-0.55)" opacity="0.12">
            <path
              d={mainPath}
              fill="none"
              stroke="#6ea3ff"
              strokeWidth="70"
              filter="url(#ribbon-blur-mid)"
            />
          </g>

          {/* wide deep-blue glow */}
          <path
            d={mainPath}
            fill="none"
            stroke="#2050b0"
            strokeWidth="110"
            opacity="0.42"
            filter="url(#ribbon-blur-wide)"
          />
          {/* mid electric-blue glow */}
          <path
            d={mainPath}
            fill="none"
            stroke="#4d8bff"
            strokeWidth="34"
            opacity="0.55"
            filter="url(#ribbon-blur-mid)"
          />
          {/* bright core */}
          <path
            d={mainPath}
            fill="none"
            stroke="#dcebff"
            strokeWidth="7"
            opacity="0.9"
            filter="url(#ribbon-blur-core)"
          />
          {/* hot white filament */}
          <path
            d={mainPath}
            fill="none"
            stroke="#ffffff"
            strokeWidth="2.4"
            opacity="0.95"
            filter="url(#ribbon-blur-hair)"
          />
          {/* fine parallel fiber strands */}
          <path
            d="M -140 565 C 240 618, 520 683, 830 624 C 1070 578, 1190 438, 1560 418"
            fill="none"
            stroke="#a9c9ff"
            strokeWidth="1.3"
            opacity="0.4"
            filter="url(#ribbon-blur-hair)"
          />
          <path
            d="M -140 522 C 240 578, 520 644, 830 585 C 1070 538, 1190 396, 1560 375"
            fill="none"
            stroke="#cfe2ff"
            strokeWidth="1.1"
            opacity="0.34"
            filter="url(#ribbon-blur-hair)"
          />
          <path
            d="M -140 585 C 240 640, 520 706, 830 648 C 1070 602, 1190 465, 1560 445"
            fill="none"
            stroke="#8ab2ff"
            strokeWidth="1"
            opacity="0.26"
            filter="url(#ribbon-blur-hair)"
          />

          {/* bright bloom where the ribbon crests, right side */}
          <ellipse cx="1215" cy="398" rx="330" ry="180" fill="url(#crest-bloom)" />
          <ellipse cx="830" cy="608" rx="220" ry="110" fill="url(#crest-bloom)" opacity="0.35" />
        </svg>
      </motion.div>

      <div className="noise-overlay" />
      {/* vignette to keep text readable */}
      <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_0%,rgba(7,15,32,0.15)_0%,rgba(7,15,32,0.5)_78%,rgba(7,15,32,0.82)_100%)]" />
    </div>
  );
}

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.15 + i * 0.12, duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

/**
 * Rotating hero headline (client request): the same heading slot cycles
 * through short, same-size phrases — character-controlled, one phrase at a
 * time, at a fixed interval. The heading block's height is RESERVED
 * (`min-h` = 3 lines below sm, 2 lines from sm up — a real-render probe
 * verified every phrase wraps to exactly 3 lines <640px and exactly 2 lines
 * ≥640px across 320–1920, so the reserve never leaves a dead hole) and each
 * phrase is stacked absolutely, so nothing around it ever shifts by a hair;
 * phrases crossfade IN SYNC (outgoing drifts up while the incoming rises) —
 * no dead frame, buttery on PC and mobile alike. Client directive (2026-12):
 * the rotation is the hero's ONE living element and must run on EVERY device
 * — it no longer freezes under `prefers-reduced-motion` (that OS-level
 * setting was silently freezing the headline on the client's PC while mobile
 * kept rotating). Every other reduced-motion behavior on the site is
 * untouched.
 *
 * Plus Jakarta Sans metrics note (FONT_SYSTEM.md): the PJS 600 ramp is tuned
 * so the wrap zones stay EXACTLY on the breakpoints — sm:text-[10.3vw] and
 * md:text-[9.6vw] keep the 2-line structure with ~6–8% safety margin, and
 * xl:text-[7rem] restores the approved large-screen size (it fits the 13ch
 * measure from 1280 up). If the phrases or the font ever change, re-run the
 * line-count probe at 320/640/768/1024/1280 before shipping.
 *
 * 2026-12-03 (log 42): a FIFTH phrase joined — "Partners, trusted from
 * day one." — replica-probed at 10 widths (320–1920): exactly 3 lines
 * <640 and exactly 2 lines ≥640, same as the original four; 31ch matches
 * the longest approved phrase, so the reserved footprint is identical.
 */
const PHRASES = [
  "Software, crafted end to end.",
  "Design, led from first sketch.",
  "Code, engineered to scale.",
  "Products, shipped with care.",
  "Partners, trusted from day one.",
] as const;
const PHRASE_HOLD_MS = 4000;

const charVariants = {
  hidden: { opacity: 0, y: "0.55em" },
  show: (i: number) => ({
    opacity: 1,
    y: "0em",
    transition: {
      delay: 0.05 + i * 0.02,
      duration: 0.68,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
  out: (i: number) => ({
    opacity: 0,
    y: "-0.55em",
    transition: {
      delay: i * 0.006,
      duration: 0.42,
      ease: [0.32, 0.72, 0, 1] as const,
    },
  }),
};

function RotatingHeadline() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(
      () => setIndex((i) => (i + 1) % PHRASES.length),
      PHRASE_HOLD_MS
    );
    return () => clearInterval(id);
  }, []);

  const phrase = PHRASES[index];

  return (
    <h1
      aria-label={phrase}
      className="font-heading relative min-h-[3.12em] max-w-[13ch] text-[13.5vw] font-semibold leading-[1.04] tracking-[-0.02em] text-white sm:min-h-[2.08em] sm:text-[10.3vw] md:text-[9.6vw] lg:text-[6.3rem] xl:text-[7rem]"
    >
      {/* SYNC crossfade (client request: "very smooth on PC too"): the
          outgoing and incoming phrases are stacked absolutely, so the old
          line drifts up-and-out WHILE the new one rises in — no dead frame
          between phrases, and the reserved min-h keeps every element
          around the heading perfectly still. */}
      <AnimatePresence initial>
        <motion.span
          key={phrase}
          className="absolute inset-0 block"
          aria-hidden="true"
        >
          {phrase.split(" ").map((word, wi, words) => (
            <span key={wi} className="inline-block whitespace-nowrap">
              {[...word].map((ch, ci) => {
                // running char index across the whole phrase → the stagger
                // flows across word boundaries like one continuous line
                const before = words
                  .slice(0, wi)
                  .reduce((n, w) => n + w.length + 1, 0);
                const i = before + ci;
                return (
                  <motion.span
                    key={ci}
                    className="inline-block"
                    style={{ willChange: "transform, opacity" }}
                    variants={charVariants}
                    initial="hidden"
                    animate="show"
                    exit="out"
                    custom={i}
                  >
                    {ch}
                  </motion.span>
                );
              })}
              {wi < words.length - 1 && (
                <motion.span
                  className="inline-block"
                  style={{ willChange: "transform, opacity" }}
                  variants={charVariants}
                  initial="hidden"
                  animate="show"
                  exit="out"
                  custom={
                    words.slice(0, wi + 1).reduce((n, w) => n + w.length + 1, 0) - 1
                  }
                >
                  &nbsp;
                </motion.span>
              )}
            </span>
          ))}
        </motion.span>
      </AnimatePresence>
    </h1>
  );
}

/** "Talk to us" CTA — one definition, used by BOTH device views (mobile
 *  CTA row under the headline, PC cluster under the headline) so they stay
 *  identical.
 *  Corporate polish pass (client request, 2026-12-08): same approved
 *  pill geometry, but the hover swaps the generic scale-up for the
 *  house's refined motion language — a quiet 3px lift on the butter
 *  curve + the TrailArrow nudge (the footer "Start a conversation"
 *  pattern). Shadow-free, as everywhere on the site. */
function TalkToUs() {
  return (
    <a
      href="/contact"
      className="group inline-flex items-center gap-3 rounded-full border border-transparent bg-white px-6 py-3 text-sm font-semibold text-ink transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-[3px] focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-deep active:translate-y-0 sm:px-8 sm:py-4 sm:text-[15px]"
    >
      <TrailArrow className="text-ink transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1" />
      Talk to us
    </a>
  );
}

/** "Explore our products" — the secondary hero CTA. Links to the
 *  /products page (log 46 — the portfolio is a real route, not a home
 *  anchor); sized EXACTLY like Talk to us so the two pills sit as
 *  equal-height siblings — BESIDE it on PC, directly UNDER it on
 *  mobile.
 *  Corporate polish pass (client request, 2026-12-08): the gradient
 *  fill is retired in favor of the classic corporate primary/secondary
 *  pairing — a hairline WHITE/35 ghost that wipes SOLID WHITE
 *  left-to-right on hover while text + TrailArrow flip to the brand's
 *  dark navy, the exact interaction system of the industry
 *  Explore-more pill (.hero-ghost-pill in globals.css owns ALL its
 *  transitions — no Tailwind transition utilities on this element). */
function ExploreProducts() {
  return (
    <a
      href="/products"
      className="hero-ghost-pill group inline-flex items-center gap-3 rounded-full border border-white/40 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-white focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-deep sm:px-8 sm:py-4 sm:text-[15px]"
    >
      <TrailArrow />
      Explore our products
    </a>
  );
}

/** 4.9 client-rating block — inline next to the CTA on sm+, pinned above
 *  the meta bar on phones (client request), and the PC cluster directly
 *  under the headline at md+ (client-marked arrangement, 2026-12).
 *  2026-12-03 restyle (client request): professional medallion icon +
 *  premium star glyphs in the client's neon #fffc00; the caption sits in
 *  the regular body font. */
function RatingBlock({ className }: { className?: string }) {
  return (
    <a
      href="#work"
      className={cn("group items-center gap-3", className)}
    >
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 transition-colors group-hover:border-[#fffc00]/60">
        <IconRatingBadge className="h-5 w-5 text-[#fffc00]" />
      </span>
      <span className="text-left leading-tight">
        <span className="flex items-center gap-1.5 font-heading text-lg font-semibold">
          4.9
          <span className="flex gap-0.5 text-[#fffc00]" aria-label="4.9 out of 5 stars">
            {Array.from({ length: 5 }).map((_, i) => (
              <IconStarPremium key={i} className="h-3.5 w-3.5" />
            ))}
          </span>
        </span>
        <span className="text-xs text-white/75">
          Average client rating, 2024–2026
        </span>
      </span>
    </a>
  );
}

export function Hero() {
  return (
    <section
      id="top"
      data-header-theme="dark"
      className="hero-vh relative flex flex-col overflow-hidden bg-navy-deep text-white"
    >
      <LightRibbon />

      <div className="relative mx-auto flex w-full max-w-[1400px] min-h-0 flex-1 flex-col px-5 pb-4 pt-[88px] sm:pb-6 md:px-10 md:pb-8 md:pt-[9.5rem] xl:pt-[11rem]">
        {/* content group — vertically centered between header and bottom
            stack. Client request (2026-12-03): on MOBILE the group sits a
            touch higher (a light -24px lift, + the taller CTA stack already
            re-centers it upward); PC geometry is untouched. */}
        <div className="my-auto flex -translate-y-6 flex-col md:translate-y-0">
          <RotatingHeadline />

          {/* PC cluster (client-marked, 2026-12): rating + CTA sit directly
              under the headline, left-aligned in the same column. PC-only
              (`md:flex`) — the mobile rhythm below is untouched by this
              move. 2026-12-03: "Explore our products" joins BESIDE
              "Talk to us" (client request) as the gradient sibling. */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={2}
            className="hidden items-center gap-x-8 md:mt-10 md:flex"
          >
            <RatingBlock className="flex" />
            <TalkToUs />
            <ExploreProducts />
          </motion.div>

          {/* CTA row — phones & tablets only (md:hidden): Talk to us under
              the headline (rating beside it from sm up), and "Explore our
              products" directly UNDER Talk to us (client request,
              2026-12-03). */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={1}
            className="mt-8 flex flex-col items-start gap-5 sm:mt-10 md:hidden"
          >
            <div className="flex flex-wrap items-center gap-x-6 gap-y-5 sm:gap-y-4">
              <TalkToUs />
              <RatingBlock className="hidden sm:flex" />
            </div>
            <ExploreProducts />
          </motion.div>
        </div>

        {/* rating pinned just above the meta bar on phones (client request) */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={2}
          className="flex justify-center pb-1 sm:hidden"
        >
          <RatingBlock className="flex" />
        </motion.div>

        {/* bottom meta bar — pinned to the fold; centered on mobile, spread
            on larger screens. PC (client-marked, 2026-12): Scroll down lives
            on the RIGHT. 2026-12-03 (client request): the "Globally based"
            line is REMOVED on PC (md+) — it now lives only in the
            tablet band (sm–md); phones never showed it. */}
        <div className="flex items-center justify-center gap-2.5 pb-5 pt-6 sm:justify-between md:flex-row-reverse md:pt-10">
          <a
            href="#capabilities"
            className="group flex items-center gap-2.5 font-heading text-sm text-white transition-colors hover:text-[#fffc00] md:text-[15px]"
          >
            Scroll down
            {/* gentle up-down bounce on the dropdown glyph */}
            <motion.span
              aria-hidden="true"
              animate={{ y: [0, 5, 0] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
              className="text-[#fffc00]"
            >
              <ChevronDown className="h-4 w-4 md:h-[18px] md:w-[18px]" />
            </motion.span>
          </a>
          <span className="hidden text-[11px] font-medium uppercase tracking-[0.18em] text-white/90 sm:inline md:hidden">
            Globally based — Dhaka · Singapore
          </span>
        </div>
      </div>
    </section>
  );
}
