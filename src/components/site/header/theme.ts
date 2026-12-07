"use client";

import { useSyncExternalStore } from "react";

/**
 * Section-aware header theming, SHARED by both device trees (client
 * request): the pill inverts against whatever floats beneath it —
 * over a DARK surface the pill turns white with navy contents,
 * over a LIGHT surface it turns ink with white contents.
 *
 * Sections opt in via `data-header-theme="dark|light"` (hero dark,
 * capabilities light, footer dark). ONE shared scroll listener resolves
 * whether the pill's viewport band (roughly y 8..80 — covers the mobile
 * pt-2.5+h-16 band and the desktop pt-3/3.5+h-16 band) is
 * majority-covered by a light section. The store reports a binary
 * value; each component smooths it into the color crossfade with a
 * spring (frame-rate independent — physics-based, safe on any Hz).
 *
 * 2026-12-03 (client report — "Big challenge? Bring it on." card):
 * sections may carry DARK CARDS INSIDE a light section (the FAQ promo
 * aside is navy on a light-blue section). The section-level test alone
 * left the pill ink-colored over that navy card — invisible (client:
 * "সাদা রঙ এ ইন্সট্যান্ট স্মুথলি চেইঞ্জ হয়ে যায় না, বরং ডার্কই থেকে
 * যায়"). Fix: any element marked `data-header-theme="dark"` — section
 * OR nested card — flips the band to dark, so the pill turns white the
 * moment the navy card scrolls under it.
 */

const BAND_TOP = 8;
const BAND_BOTTOM = 80;
const BAND_MID = (BAND_TOP + BAND_BOTTOM) / 2;

let overLight = false;
let listening = false;
const listeners = new Set<() => void>();

/** Does `el` cover the band's midpoint? (majority-overlap test) */
function coversBand(el: HTMLElement): boolean {
  const r = el.getBoundingClientRect();
  const top = Math.max(BAND_TOP, r.top);
  const bottom = Math.min(BAND_BOTTOM, r.bottom);
  return bottom > BAND_MID && top < BAND_MID;
}

function compute() {
  // iOS elastic overscroll: negative scrollY counts as the dark hero
  const clampedY = Math.max(0, window.scrollY);
  if (clampedY < BAND_TOP) {
    if (overLight) {
      overLight = false;
      listeners.forEach((l) => l());
    }
    return;
  }

  // Dark wins: iterate every themed element (sections AND nested dark
  // cards); if ANY dark surface covers the band, the pill goes white.
  let light = false;
  for (const el of document.querySelectorAll<HTMLElement>(
    "[data-header-theme]"
  )) {
    if (!coversBand(el)) continue;
    if (el.dataset.headerTheme === "dark") {
      light = false;
      break;
    }
    light = true; // a light section covers the band — candidate
  }

  if (light !== overLight) {
    overLight = light;
    listeners.forEach((l) => l());
  }
}

function onScroll() {
  // Smoothness audit (2026-12-08): this handler stays SYNCHRONOUS on
  // purpose. Scroll events are frame-coalesced by the browser (and Lenis
  // dispatches exactly one per rAF), so the band test below already runs
  // at most once per frame — a rAF deferral would only push the pill's
  // theme decision a full frame LATE (scroll events fire after rAF
  // callbacks in the frame lifecycle), and rAF can be suspended during
  // iOS momentum scroll, which would freeze the color inversion until
  // the coast ends. The ~15 getBoundingClientRect reads are the honest
  // once-per-frame cost of a correct, always-fresh inversion.
  compute();
}

function subscribe(listener: () => void) {
  if (!listening) {
    listening = true;
    compute();
    window.addEventListener("scroll", onScroll, { passive: true });
    // section heights shift as assets load / orientation changes
    window.addEventListener("resize", onScroll, { passive: true });
  }
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useHeaderTheme() {
  return useSyncExternalStore(
    subscribe,
    () => overLight,
    () => false
  );
}
