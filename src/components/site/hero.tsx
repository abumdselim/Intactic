"use client";

import { Fragment, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDownBold } from "./icons";
import {
  HERO_SECTION_DATA,
  type HeroSectionData,
} from "./home/hero-data";

/**
 * Hero background — brand-style flowing light ribbon.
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

function RotatingHeadline({ phrases }: { phrases: string[] }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(
      () => setIndex((i) => (i + 1) % phrases.length),
      PHRASE_HOLD_MS
    );
    return () => clearInterval(id);
  }, []);

  const phrase = phrases[index] ?? "";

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
 *  curve (the footer "Start a conversation" pattern). Shadow-free,
 *  as everywhere on the site.
 *
 *  2026-12-12 (client request, marked screenshot): the TrailArrow that
 *  rode INSIDE the pill is retired — hero CTAs are text-only now; the
 *  quiet 3px hover lift stays. (The arrow elsewhere on the site —
 *  footer, header, cards — is untouched; this is hero-only.)
 *
 *  `compact` — the MOBILE fold-row size (client request, 2026-12-08:
 *  the pair sits side by side just above the chevron). 2026-12-12
 *  (client report: the pills read too small on phones): the compact
 *  pills GROW responsively in three steps while still sharing one row
 *  without wrapping — 12px/px-2.5/py-2.5 at 320 (the exact footprint
 *  the 350px row was tuned to), then px-3.5/py-3/13px from 360 and
 *  px-4/13.5px from 420 — the row re-scales with the viewport instead
 *  of one fixed size. The PC cluster never passes it — full size there. */
function TalkToUs({
  compact = false,
  label,
  href,
}: {
  compact?: boolean;
  label: string;
  href: string;
}) {
  return (
    <a
      href={href}
      className={
        compact
          ? "group inline-flex items-center gap-1.5 rounded-full border border-transparent bg-white px-2.5 py-2.5 text-[12px] font-semibold text-ink transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-[3px] focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-deep active:translate-y-0 min-[360px]:px-3.5 min-[360px]:py-3 min-[360px]:text-[13px] min-[420px]:px-4 min-[420px]:text-[13.5px]"
          : "group inline-flex items-center gap-3 rounded-full border border-transparent bg-white px-6 py-3 text-sm font-semibold text-ink transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-[3px] focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-deep active:translate-y-0 sm:px-8 sm:py-4 sm:text-[15px]"
      }
    >
      {label}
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
 *  left-to-right on hover while the text flips to the brand's
 *  dark navy, the exact interaction system of the industry
 *  Explore-more pill (.hero-ghost-pill in globals.css owns ALL its
 *  transitions — no Tailwind transition utilities on this element).
 *
 *  2026-12-12 (client request, marked screenshot — the arrow overlapped
 *  the label on phones): the in-pill TrailArrow is retired here too,
 *  matching Talk to us. Text-only pill, both compact and PC sizes. */
function ExploreProducts({
  compact = false,
  label,
  href,
}: {
  compact?: boolean;
  label: string;
  href: string;
}) {
  return (
    <a
      href={href}
      className={
        compact
          ? "hero-ghost-pill group inline-flex items-center gap-1.5 rounded-full border border-white/40 bg-white/[0.04] px-2.5 py-2.5 text-[12px] font-semibold text-white focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-deep min-[360px]:px-3.5 min-[360px]:py-3 min-[360px]:text-[13px] min-[420px]:px-4 min-[420px]:text-[13.5px]"
          : "hero-ghost-pill group inline-flex items-center gap-3 rounded-full border border-white/40 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-white focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-deep sm:px-8 sm:py-4 sm:text-[15px]"
      }
    >
      {label}
    </a>
  );
}

/** RETIRED (client-marked screenshot, 2026-12-08): the trust
 *  marquee — the auto-scrolling ticker strip that rode the hero fold —
 *  is removed from the hero. The CTAs stand alone under the headline;
 *  below them the fold bar (chevron cue) owns the bottom. */

export function Hero({
  data = HERO_SECTION_DATA,
}: {
  data?: HeroSectionData;
} = {}) {
  return (
    <section
      id="top"
      data-header-theme="dark"
      className="hero-vh relative flex flex-col overflow-hidden bg-navy-deep text-white"
    >
      <LightRibbon />

      <div className="relative mx-auto flex w-full max-w-[1400px] min-h-0 flex-1 flex-col px-5 pb-4 pt-[88px] sm:pb-6 md:px-10 md:pb-8 md:pt-[9.5rem] xl:pt-[11rem]">
        {/* content group — vertically centered between header and bottom
            bottom fold bar. Client request (2026-12-03): on MOBILE the
            group sits a touch higher (a light -24px lift, + the taller
            CTA stack already re-centers it upward); PC geometry is
            untouched. 2026-12-08 (client-marked screenshot): the trust
            marquee that lived at the fold is RETIRED — the CTAs stand
            alone under the headline and the fold bar owns the bottom. */}
        <div className="my-auto flex -translate-y-6 flex-col md:translate-y-0">
          <RotatingHeadline phrases={data.phrases} />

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
            <TalkToUs label={data.ctaPrimary.label} href={data.ctaPrimary.href} />
            <ExploreProducts
              label={data.ctaSecondary.label}
              href={data.ctaSecondary.href}
            />
          </motion.div>

          {/* CTA stack — RETIRED on phones (client-marked screenshot,
              2026-12-08): "মোবাইল ভিউতে হিরো এর দুই বাটন... নিচে সেখানে
              ... পাশাপাশি" — the pair MOVED to the fold bar, side by
              side just above the chevron (see the mobile row there).
              2026-12-03 history: the stack sat under the headline. */}
        </div>

        {/* bottom fold bar — the scroll cue: a BOLD chevron only.
            Client request (2026-12-08, PC): "পিসি ভিউতে হিরো
            সেকসনের ড্রপডাউনটা একদ্ম ডান পাশে অবস্থান করবে, এবং আরো বড়
            এবং বোল্ড হয়ে, কালার থাকবে সাদা" — on PC the cue sits FLUSH
            RIGHT (sm:items-end, the container's own content edge), a
            step BIGGER (32→36px vs 22→24px) and drawn BOLDER (3.4
            stroke via the .hero-fold-cue rule in globals.css), colored
            WHITE. Same day, MOBILE joined: "মোবাইল ভিউতে, হিরো এর যে
            ড্রপডাঊন বাটন সেটাকে আরোও বোল্ড এবং কালার সাদা করতে হবে" —
            so the anchor is text-white at EVERY width and the 3.4
            stroke is unconditional (the brand-orange phone tint
            retires). The click still rides the butter anchor-glide to
            #capabilities.
            2026-12-12 (client report: the mobile CTA row rides the very
            bottom edge): the bar gains pb-7 (+8px) and gap-7 (+12px) so
            the CTA pair sits 20px HIGHER on phones — the chevron lifts
            only 8px with it; the sm:pb-5 guard keeps the PC fold bar at
            its approved pb-5 (device-isolation golden rule). */}
        <div className="flex flex-col items-center gap-7 pb-7 pt-6 sm:items-end sm:pb-5 md:pt-10">
          {/* MOBILE fold row (client-marked screenshot, 2026-12-08):
              the CTA pair — moved from under the headline — sits HERE,
              side by side just above the chevron. 2026-12-12 (client
              report: "দুইটা আরো বেশি বড় একটা আরেকটার কাছাকাছি
              থাকতে হবে"): justify-between spread the pills to opposite
              edges — the row now centers the pair with a tight 8px gap
              (closest side by side), and the pills themselves grow with
              the TalkToUs/ExploreProducts compact steps above. */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={1}
            className="flex w-full flex-wrap items-center justify-center gap-x-2 gap-y-3 sm:hidden"
          >
            <TalkToUs compact label={data.ctaPrimary.label} href={data.ctaPrimary.href} />
            <ExploreProducts
              compact
              label={data.ctaSecondary.label}
              href={data.ctaSecondary.href}
            />
          </motion.div>
          <a
            href="#capabilities"
            aria-label="Scroll to capabilities"
            className="group flex items-center justify-center text-white transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5"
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
