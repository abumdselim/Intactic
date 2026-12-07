"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDownBold, TrailArrow } from "./icons";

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

/** Trust marquee (client request, 2026-12-08: "হিরোতে যেখানে 4.9 দিয়ে
 *  রিভিউ দেখানো হচ্ছে সেটা এভাবে না করে সেখানে একটা অটো স্লাইড
 *  টাইপ স্ক্রলার থাকবে"): the 4.9 rating block is retired — a
 *  continuously auto-scrolling ticker strip of the client's six trust
 *  points takes its seat at the fold (the slot the phone rating was
 *  pinned to, now on EVERY device). Spelling per client copy, corrected:
 *  "SATUSFSCTION GURRENTY" → "Satisfaction Guarantee".
 *  Mechanics: two identical sets ride one flex track animated by a pure
 *  CSS transform (compositor-only — zero main-thread work, butter on
 *  every refresh rate); each item carries its own right margin, so the
 *  -50% loop lands EXACTLY one set wide — a seamless right-to-left
 *  drift with even spacing, never a jump. The amber pixel diamond
 *  between items echoes the brand mark. Like the rotating headline
 *  (client directive, 2026-12), the marquee is a LIVING element of the
 *  hero and runs on every device — it does not freeze under
 *  prefers-reduced-motion (the client's own PC runs with that setting
 *  on). Screen readers get the six claims as a quiet list instead of
 *  the moving track.
 */
const MARQUEE_ITEMS = [
  "100% Satisfaction Guarantee",
  "AI-Driven Faster Development",
  "Top 1% Talent in the Team",
  "4 Live Products in Production",
  "8 Industries Focus",
  "Covering Almost Every Stack",
] as const;

function HeroMarquee() {
  return (
    <div className="hero-marquee" aria-label="Why teams choose Intactic">
      <ul className="sr-only">
        {MARQUEE_ITEMS.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <div className="hero-marquee-track" aria-hidden="true">
        {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
          <span key={i} className="hero-marquee-item">
            <span className="hero-marquee-dot" />
            {item}
          </span>
        ))}
      </div>
    </div>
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
            re-centers it upward); PC geometry is untouched. 2026-12-08: the
            4.9 rating left both clusters — the CTAs stand alone under the
            headline and the trust marquee owns the fold below. */}
        <div className="my-auto flex -translate-y-6 flex-col md:translate-y-0">
          <RotatingHeadline />

          {/* PC cluster (client-marked, 2026-12): the CTA pair sits directly
              under the headline, left-aligned in the same column. PC-only
              (`md:flex`). 2026-12-03: "Explore our products" joins BESIDE
              "Talk to us" (client request) as the gradient sibling. */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={2}
            className="hidden items-center gap-x-8 md:mt-10 md:flex"
          >
            <TalkToUs />
            <ExploreProducts />
          </motion.div>

          {/* CTA stack — phones & tablets only (md:hidden): Talk to us
              under the headline, "Explore our products" directly UNDER it
              (client request, 2026-12-03). */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={1}
            className="mt-8 flex flex-col items-start gap-5 sm:mt-10 md:hidden"
          >
            <TalkToUs />
            <ExploreProducts />
          </motion.div>
        </div>

        {/* trust marquee — pinned just above the fold bar (the old
            phone-rating slot, now on EVERY device); the 4.9 review block
            it replaces lived in the PC CTA cluster / above this bar on
            phones (client request, 2026-12-08) */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={2}
          className="pb-1"
        >
          <HeroMarquee />
        </motion.div>

        {/* bottom fold bar — the scroll cue: a BOLD chevron only, dead
            center on every device (client request, 2026-12-08: the
            "Scroll down" text is retired); the tablet-band locations line
            sits centered UNDER it. The click still rides the butter
            anchor-glide to #capabilities. */}
        <div className="flex flex-col items-center gap-4 pb-5 pt-6 md:pt-10">
          <a
            href="#capabilities"
            aria-label="Scroll to capabilities"
            className="group flex items-center justify-center text-[#fffc00] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5"
          >
            {/* gentle up-down bounce on the bold glyph */}
            <motion.span
              aria-hidden="true"
              animate={{ y: [0, 5, 0] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            >
              <ChevronDownBold className="h-[22px] w-[22px] md:h-6 md:w-6" />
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
