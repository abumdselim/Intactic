"use client";

import * as React from "react";
import { motion, type Transition } from "framer-motion";
import { cn } from "@/lib/utils";
import { markIntroDone, readIntroGate } from "@/lib/intro-gate";

/* ==================================================================
   INTACTIC ICON — "BLUEPRINT DRAW-IN" ANIMATION (site integration)

   Source: the client's handoff package (AnimatedLogoforweb.zip,
   2026-12-12) — IntacticLogo.tsx + intactic-logo-animation.html +
   handoff md. The path data, viewBox, stroke width and the 3-beat
   timing are copied EXACTLY as delivered (handoff HARD REQUIREMENT
   #1: the mark is official brand geometry — never redraw or
   "optimize").

   The 3 beats (~2.2s):
     1. DRAW-IN (0 → 1.5s)  — the outline sketches itself like a
        technical draft (pathLength 0 → 1 via pathLength="1").
     2. FILL-IN (1.15 → 2.05s) — the official solid shape fades in.
     3. MELT-AWAY (1.35 → 2.05s) — the draft stroke melts out,
        leaving the clean solid mark.

   COLOR: single-color mark — `color` prop (default currentColor).
   Dark surface → white icon; light surface → brand navy/ink icon.
   (handoff rule: never the same tone as the background.)

   FORCED MOTION (handoff requirement #4): deliberately NOT gated on
   prefers-reduced-motion — the brand draw-in plays on every device.

   TRIGGER NOTE (handoff pitfall #1): never attach whileInView / an
   observer to the <path> or <svg> — desktop Chromium never reports
   SVG targets as intersecting. This integration only ever mounts
   the mark in a viewport-centered overlay, so it animates directly
   on mount via `play` — no observer anywhere.
   ================================================================== */

/** Official Intactic icon path (single connected outline, y: 0–1000, x: 0–910.21) */
const INTACTIC_ICON_PATH =
  "M0 89.49H218.86V259.44A33.38 33.38 0 0 0 252.24 292.82H537.36A33.38 33.38 0 0 0 570.74 259.44V0H883.41V309.04H621.59A33.38 33.38 0 0 0 588.2 342.43V627.33A33.38 33.38 0 0 0 621.59 660.71H910.21V1000H570.74V708.03A33.38 33.38 0 0 0 537.36 674.65H252.24A33.38 33.38 0 0 0 218.86 708.03V818.35H60.41V660.71H170.81A33.38 33.38 0 0 0 204.2 627.33V342.43A33.38 33.38 0 0 0 170.81 309.04H0Z";

/** Geometry bounds plus 24 units of breathing room for the draft stroke */
const INTACTIC_ICON_VIEWBOX = "-24 -24 958.21 1048";

/* ── Timing constants (seconds) — one shared source of truth ──── */

/** One beat of the 3-voice choreography (draw / fill / melt). */
export type MarkBeat = {
  pathLength: Transition;
  fillOpacity: Transition;
  strokeOpacity: Transition;
};

/** The handoff recipe verbatim (used by the intro overlay). */
export const INTRO_BEAT: MarkBeat = {
  pathLength: { duration: 1.5, delay: 0, ease: "easeInOut" },
  fillOpacity: { duration: 0.9, delay: 1.15, ease: "easeOut" },
  strokeOpacity: { duration: 0.7, delay: 1.35, ease: "easeOut" },
} as const;

/** Total length of the intro: melt/fill both settle at 2.05s. */
export const INTRO_DRAW_MS = 2050;

/**
 * The animated brand mark. `play` starts the draw-in (framer re-runs
 * the beat every time play flips to true — the page-transition loader
 * relies on that). `color` picks the single ink color.
 */
export function AnimatedLogoMark({
  className,
  color = "currentColor",
  play = true,
  beat = INTRO_BEAT,
}: {
  className?: string;
  /** any CSS color; defaults to inheriting the surrounding text color */
  color?: string;
  /** false renders the undrawn draft state; flipping to true plays the beat */
  play?: boolean;
  /** timing recipe — intro (handoff verbatim) or the loader's faster beat */
  beat?: MarkBeat;
}) {
  return (
    <div className={cn("select-none", className)}>
      <svg
        viewBox={INTACTIC_ICON_VIEWBOX}
        className="h-auto w-full"
        aria-hidden="true"
      >
        <motion.path
          d={INTACTIC_ICON_PATH}
          fill={color}
          stroke={color}
          fillRule="evenodd"
          strokeWidth={14}
          strokeLinejoin="round"
          initial={{
            fillOpacity: 0,
            pathLength: 0,
            strokeOpacity: 0.85,
          }}
          animate={
            play
              ? {
                  fillOpacity: 1,
                  pathLength: 1,
                  strokeOpacity: 0,
                }
              : undefined
          }
          transition={{
            pathLength: beat.pathLength,
            fillOpacity: beat.fillOpacity,
            strokeOpacity: beat.strokeOpacity,
          }}
        />
      </svg>
    </div>
  );
}

/* ── Entry intro overlay ───────────────────────────────────────── */

/** Let the FINISHED mark own the canvas (client request, 2026-12-12:
 *  "এনিমেশনটা যেনো স্বাচ্ছন্দে পুরো প্লে হতে পারে" — the site enters
 *  only after the full choreography has been seen; the complete solid
 *  mark gets a real moment, not the 150ms it had before). */
const INTRO_HOLD_MS = 1100;
/** Cinematic reveal: the veil melts over the live page… */
const INTRO_FADE_MS = 800;
/** …while the mark lingers a beat longer than the canvas behind it —
 *  the page emerges, THEN the mark lifts away. Staggered, not a
 *  cross-fade of everything at once. */
const INTRO_MARK_FADE_DELAY_MS = 250;
const INTRO_MARK_FADE_MS = 550;
/** The scroll lock covers draw + hold; the fade runs over the live page. */
const INTRO_UNLOCK_MS = INTRO_DRAW_MS + INTRO_HOLD_MS;

/**
 * LogoIntroOverlay — the site's front door, PLAYED ONCE PER BROWSER
 * (client request, 2026-12-18: "ক্লায়েন্ট প্রথমবার ঢুকলে একবার দেখবেন").
 * It covers the page with the brand deep-navy canvas (plus the house
 * noise overlay) while the mark draws itself in, then melts away to
 * reveal the page.
 *
 * WHEN it plays — decided BEFORE the first paint by INTRO_GATE_SCRIPT
 * (src/lib/intro-gate.ts, injected as the first inline <script> of
 * <body> by the root layout) and stamped on <html> as data-intro:
 *   • "play" — this browser has never seen the intro and the route is
 *     a public brand surface → the choreography runs below.
 *   • "skip" — seen before (refresh, ANY navigation — the header nav
 *     is real <a> navigation, so every page change is a full load; the
 *     old every-entry contract fired the intro on every click and was
 *     retired as annoying), a return visit, /admin, /privacy, /terms,
 *     /cookies, or storage unavailable → this component unmounts its
 *     SSR'd veil at once; globals.css already kept it display:none
 *     from the very first frame.
 *   • absent — the gate script itself was blocked (hardened browser):
 *     fail-open, no intro ever, page always visible.
 * This effect runs ONCE on mount ([]): client-side navigations never
 * re-run the intro, and after it has played the overlay is gone for
 * the session — no mid-journey veil, ever.
 *
 * THE PRE-PAINT CONTRACT (the "এক ঝলকে পেজ দেখা" flash fix,
 * 2026-12-18): while data-intro is "play", globals.css hides the page
 * content behind the veil from the very first frame
 * (html[data-intro='play'] body { visibility: hidden }) — the streamed
 * page can no longer flash before the veil paints (the veil sits at
 * the END of the streamed body; the 325 KB home page used to paint
 * long before its veil chunk arrived). On lift we flip the attribute
 * to "done" (markIntroDone) so the CSS releases the page and the veil
 * melts over the live page exactly as designed.
 *
 * Fail-safe: if the app never hydrates, the CSS-only 9s failsafe in
 * globals.css reveals the page and fades the veil on its own.
 *
 * Forced motion per the handoff; Escape skips to the reveal.
 */
export function LogoIntroOverlay() {
  // null = "not yet decided" (first paint — show while deciding),
  // false = intro playing, true = done/skipped → render nothing.
  const [shown, setShown] = React.useState<boolean | null>(null);
  const [lift, setLift] = React.useState(false);

  React.useEffect(() => {
    // ONE mount decision per full page load, read from the same
    // pre-paint gate the CSS used — there is no second decision that
    // could disagree with the first paint.
    if (readIntroGate() !== "play") {
      setShown(true);
      return;
    }

    // Lock scroll WITHOUT layout shift — the house recipe (mobile.tsx):
    // hide overflow and compensate the scrollbar width.
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = "hidden";
    if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`;

    const unlock = () => {
      document.body.style.overflow = "";
      document.body.style.paddingRight = "";
    };
    const releaseGate = () => {
      // data-intro: "play" → "done" — the pre-paint CSS releases the
      // page content and the veil now fades over the LIVE page (the
      // cinematic reveal); the 9s fail-safe rules stand down with it.
      // Idempotent: unmount/HMR cleanup may call it again.
      markIntroDone();
    };
    const hideTimer = window.setTimeout(() => {
      unlock();
      releaseGate();
      setLift(true);
    }, INTRO_UNLOCK_MS);
    const goneTimer = window.setTimeout(() => setShown(true), INTRO_UNLOCK_MS + INTRO_FADE_MS);
    const skip = () => {
      // Escape hatch: click/Escape lifts the veil immediately.
      window.clearTimeout(hideTimer);
      unlock();
      releaseGate();
      setLift(true);
    };
    window.addEventListener("keydown", skip);
    return () => {
      window.clearTimeout(hideTimer);
      window.clearTimeout(goneTimer);
      window.removeEventListener("keydown", skip);
      unlock();
      releaseGate();
    };
    // Mount-only by design ([]): the intro belongs to the first full
    // page load of the session, never to a route change.
  }, []);

  if (shown === true) return null;

  return (
    <motion.div
      // z-[100]: above the header (z-50) and every page surface.
      // NO Tailwind transition-* class here: framer owns this opacity
      // frame-by-frame — a CSS transition on top compounds the easing
      // and produces exactly the "ধুম ধাপ" snap the client reported.
      // data-intro-veil is the CSS hook the intro gate rules in
      // globals.css key on (pre-paint show/hide, fail-safe).
      data-intro-veil=""
      className="fixed inset-0 z-[100] flex items-center justify-center bg-navy-deep"
      initial={{ opacity: 1 }}
      animate={{ opacity: lift ? 0 : 1 }}
      transition={{ duration: INTRO_FADE_MS / 1000, ease: "easeInOut" }}
      onAnimationComplete={() => {
        if (lift) setShown(true);
      }}
      aria-hidden="true"
    >
      {/* the house film-grain — the same .noise-overlay the heroes use */}
      <span className="noise-overlay" aria-hidden="true" />
      <motion.div
        className="w-[clamp(180px,30vw,320px)]"
        initial={{ opacity: 1 }}
        animate={{ opacity: lift ? 0 : 1 }}
        transition={{
          duration: INTRO_MARK_FADE_MS / 1000,
          delay: INTRO_MARK_FADE_DELAY_MS / 1000,
          ease: "easeInOut",
        }}
      >
        <AnimatedLogoMark color="#FFFFFF" className="w-full" />
      </motion.div>
    </motion.div>
  );
}
