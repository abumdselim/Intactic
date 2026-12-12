"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";
import {
  AnimatedLogoMark,
  INTRO_BEAT,
} from "./logo-mark-animated";

/**
 * PageTransitionLoader — the same brand mark as the entry intro, scaled
 * for a moment between pages (client request, 2026-12-12: "এক পেইজ
 * থেকে আরেক পেইজে যাওয়ার মুহুর্তে যখন হালকা লোডীং হবে সেখানেও
 * আমাদের এই এনিমেটেড লোগোমার্ক টাঈ দেখাবে").
 *
 * Contract:
 *   • A Next client-side navigation begins (pathname starts changing)
 *     → the veil drops in (120ms) with a compact mark drawing at a
 *     1.5× faster beat (the full 2.2s intro would feel slow mid-journey).
 *   • The moment the new page's React tree COMMITS (pathname settles +
 *     one rAF paint) → the veil melts away (250ms). A hard 700ms cap
 *     guarantees the brand never becomes a wall on fast navigations.
 *   • Admin routes are exempt, and the very first paint after the
 *     session intro is never double-veiled (the intro already covered it).
 *
 * The observer pitfall (handoff #1) does not apply: the mark is mounted
 * viewport-centered and animates on play — no IntersectionObserver.
 */

/** 120ms drop-in, 250ms melt-away. */
const VEIL_IN = 0.12;
const VEIL_OUT = 0.25;
/** Hard cap: the loader can never outstay 700ms. */
const MAX_SHOW_MS = 700;
/** Faster beat for the moment — the handoff recipe at 1.5× speed. */
const LOADER_BEAT = {
  pathLength: { duration: 0.9, delay: 0, ease: "easeInOut" },
  fillOpacity: { duration: 0.6, delay: 0.7, ease: "easeOut" },
  strokeOpacity: { duration: 0.5, delay: 0.8, ease: "easeOut" },
} as const;
/** A beat faster than MAX_SHOW_MS has no visible finish — clamp it. */
const LOADER_PLAY_S = Math.min(
  Math.max(LOADER_BEAT.pathLength.duration, 0.6),
  MAX_SHOW_MS / 1000 - 0.2
);

export function PageTransitionLoader() {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin") ?? false;

  // First paint after the session intro — never double-veil it.
  const afterIntro = React.useRef(false);
  React.useEffect(() => {
    const t = window.setTimeout(() => {
      afterIntro.current = true;
    }, 2000);
    return () => window.clearTimeout(t);
  }, []);

  // Route we last finished painting; a change means a new journey.
  const settledPath = React.useRef<string | null>(null);
  const [veil, setVeil] = React.useState(false);

  React.useEffect(() => {
    if (isAdmin) return;

    if (settledPath.current === null) {
      // first mount of this provider — nothing to veil
      settledPath.current = pathname;
      return;
    }
    if (pathname === settledPath.current) return;
    if (!afterIntro.current) {
      settledPath.current = pathname;
      return;
    }

    // A navigation is underway — drop the veil.
    setVeil(true);
    let raf2 = 0;
    const raf1 = window.requestAnimationFrame(() => {
      // the new tree has painted — melt the veil
      raf2 = window.requestAnimationFrame(() => {
        setVeil(false);
        settledPath.current = pathname;
      });
    });
    const cap = window.setTimeout(() => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
      setVeil(false);
      settledPath.current = pathname;
    }, MAX_SHOW_MS);
    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
      window.clearTimeout(cap);
    };
  }, [pathname, isAdmin]);

  return (
    <AnimatePresence>
      {veil && !isAdmin && (
        <motion.div
          key="page-loader"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-navy-deep/95"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: veil ? VEIL_IN : VEIL_OUT, ease: "easeOut" }}
          aria-hidden="true"
        >
          <span className="noise-overlay" aria-hidden="true" />
          <AnimatedLogoMark
            color="#FFFFFF"
            className="w-[clamp(96px,16vw,160px)]"
            beat={LOADER_BEAT}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
