"use client";

import { Fragment, useEffect, useState } from "react";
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
 * through short, same-size phrases — one phrase at a time, at a fixed
 * interval. The heading block's height is RESERVED (`min-h` = 3 lines
 * below sm, 2 lines from sm up — a real-render probe verified every
 * phrase wraps to exactly 3 lines <640px and exactly 2 lines ≥640px
 * across 320–1920, so the reserve never leaves a dead hole) and each
 * phrase is stacked absolutely, so nothing around it ever shifts by a
 * hair.
 *
 * 2026-12-08 (log 62 — client: "ট্রাঞ্জেকশনটাকে আরো বেশি বেশি স্মুথ এবং
 * আরো বেশি প্রফেশনাল"): the per-CHARACTER cascade is retired — letter-
 * by-letter assembly read busy and fragmented at display sizes. Each
 * phrase is now ONE motion unit that performs a true cinematic
 * crossfade: the outgoing phrase drifts up and dissolves (opacity + a
 * soft blur) WHILE the incoming rises into focus from below on the
 * house butter curve — the two phrases share the whole transition
 * window, so there is no dead frame, no pop, no staggered chatter; a
 * single continuous, professional morph. A light blur on both phases
 * is what makes the swap read as a focus pull rather than a cut. DOM
 * per phrase dropped from ~150 nodes (per-char spans) to ~6 (word
 * spans), which also makes the animation cheaper on phones.
 *
 * Client directive (2026-12): the rotation is the hero's ONE living
 * element and must run on EVERY device — it no longer freezes under
 * `prefers-reduced-motion` (that OS-level setting was silently freezing
 * the headline on the client's PC while mobile kept rotating). Every
 * other reduced-motion behavior on the site is untouched.
 *
 * Plus Jakarta Sans metrics note (FONT_SYSTEM.md): the PJS 600 ramp is
 * tuned so the wrap zones stay EXACTLY on the breakpoints — sm:text-
 * [10.3vw] and md:text-[9.6vw] keep the 2-line structure with ~6–8%
 * safety margin, and xl:text-[7rem] restores the approved large-screen
 * size (it fits the 13ch measure from 1280 up). Words render as
 * inline-block spans joined by real spaces — the wrap opportunities are
 * identical to plain text, so the line-count probe holds. If the
 * phrases or the font ever change, re-run the line-count probe at
 * 320/640/768/1024/1280 before shipping.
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

/** Whole-phrase morph — the smooth professional swap (log 62). The
 *  incoming phrase starts slightly low and blurred, then rises into
 *  crisp focus on the butter curve (0.9s); the outgoing leaves upward
 *  into a softer blur a touch faster (0.55s). Both run simultaneously
 *  (AnimatePresence keeps the old phrase mounted while it exits — the
 *  stacked absolute spans make it a true overlapping crossfade), so the
 *  eye reads ONE continuous motion, never a cut. Blur values are kept
 *  modest so the filter stays cheap on phones. */
const phraseVariants = {
  hidden: {
    opacity: 0,
    y: "0.45em",
    filter: "blur(10px)",
  },
  show: {
    opacity: 1,
    y: "0em",
    filter: "blur(0px)",
    transition: {
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
  out: {
    opacity: 0,
    y: "-0.3em",
    filter: "blur(8px)",
    transition: {
      duration: 0.55,
      ease: [0.4, 0, 0.2, 1] as const,
    },
  },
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
      {/* SYNC whole-phrase crossfade (client request, log 62: "খুবই খুবই
          স্মুথ"): the outgoing and incoming phrases are stacked absolutely
          and morph TOGETHER — the old line rises-and-dissolves while the
          new one focuses in, and the reserved min-h keeps every element
          around the heading perfectly still. Words are inline-block spans
          with real spaces between them, so wrapping is identical to plain
          text and the line-count reserve stays exact. */}
      <AnimatePresence initial>
        <motion.span
          key={phrase}
          className="absolute inset-0 block"
          aria-hidden="true"
          variants={phraseVariants}
          initial="hidden"
          animate="show"
          exit="out"
          style={{ willChange: "transform, opacity, filter" }}
        >
          {phrase.split(" ").map((word, wi) => (
            <Fragment key={wi}>
              {wi > 0 && " "}
              <span className="inline-block whitespace-nowrap">{word}</span>
            </Fragment>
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
 *  drift with even spacing, never a jump.
 *  2026-12-08 refinement (log 62): the amber pixel diamond is retired
 *  for the brand's own mark (intactic-mark.webp, white on transparency,
 *  15px), inter-item spacing tightened (56→30px) and the labels stepped
 *  up to 13px (client: স্পেস কমাতে + নিজস্ব আইকন + লেখা বড় করতে).
 *  Like the rotating headline (client directive, 2026-12), the marquee
 *  is a LIVING element of the hero and runs on every device — it does
 *  not freeze under prefers-reduced-motion (the client's own PC runs
 *  with that setting on). Screen readers get the six claims as a quiet
 *  list instead of the moving track.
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
            {/* the brand's own small mark replaces the yellow diamond
                (client request, 2026-12-08) */}
            <img
              src="/images/intactic-mark.webp"
              alt=""
              width={15}
              height={17}
              loading="eager"
              decoding="async"
              draggable={false}
              className="hero-marquee-icon"
            />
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
              — the device split is 640px (`sm`), client request
              2026-12-08: "মোবাইলের চেয়ে বড় স্ক্রিনে পিসি ভিউ".
              2026-12-03: "Explore our products" joins BESIDE "Talk to us"
              (client request) as the sibling pill. */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={2}
            className="mt-10 hidden items-center gap-x-8 sm:flex"
          >
            <TalkToUs />
            <ExploreProducts />
          </motion.div>

          {/* CTA stack — phones only (sm:hidden): Talk to us under the
              headline, "Explore our products" directly UNDER it (client
              request, 2026-12-03). */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={1}
            className="mt-8 flex flex-col items-start gap-5 sm:hidden"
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

        {/* bottom fold bar — the scroll cue: a BOLD chevron only.
            Client request (2026-12-08, this turn): "পিসি ভিউতে হিরো
            সেকসনের ড্রপডাউনটা একদ্ম ডান পাশে অবস্থান করবে, এবং আরো বড়
            এবং বোল্ড হয়ে, কালার থাকবে সাদা" — on PC the cue sits FLUSH
            RIGHT (sm:items-end, the container's own content edge), a
            step BIGGER (32→36px vs 22→24px) and drawn BOLDER (3.4
            stroke via the .hero-fold-cue rule in globals.css), colored
            WHITE (the old brand-orange retires here). Phones keep the
            original centered orange cue — the request is PC-scoped.
            The click still rides the butter anchor-glide to
            #capabilities. */}
        <div className="flex flex-col items-center gap-4 pb-5 pt-6 sm:items-end md:pt-10">
          <a
            href="#capabilities"
            aria-label="Scroll to capabilities"
            className="group flex items-center justify-center text-orange-brand transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 sm:text-white"
          >
            {/* gentle up-down bounce on the bold glyph */}
            <motion.span
              aria-hidden="true"
              animate={{ y: [0, 5, 0] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            >
              <ChevronDownBold className="hero-fold-cue h-[22px] w-[22px] sm:h-8 sm:w-8 md:h-9 md:w-9" />
            </motion.span>
          </a>
        </div>
      </div>
    </section>
  );
}
