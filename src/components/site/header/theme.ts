"use client";

import { useSyncExternalStore } from "react";

/**
 * Section-aware header theming, SHARED by both device trees (client
 * request): the pill inverts against whatever section floats beneath it —
 * over a DARK section the pill turns white with navy contents,
 * over a LIGHT section it turns ink with white contents.
 *
 * Sections opt in via `data-header-theme="dark|light"` (hero dark,
 * capabilities light, footer dark). ONE shared scroll listener resolves
 * whether the pill's viewport band (roughly y 8..80 — covers the mobile
 * pt-2.5+h-16 band and the desktop pt-3/3.5+h-16 band) is
 * majority-covered by a light section. The store reports a binary
 * value; each component smooths it into the color crossfade with a
 * spring (frame-rate independent — physics-based, safe on any Hz).
 */

const BAND_TOP = 8;
const BAND_BOTTOM = 80;
const BAND_MID = (BAND_TOP + BAND_BOTTOM) / 2;

let overLight = false;
let listening = false;
const listeners = new Set<() => void>();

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

  let light = false;
  for (const el of document.querySelectorAll<HTMLElement>(
    "[data-header-theme]"
  )) {
    if (el.dataset.headerTheme !== "light") continue;
    const r = el.getBoundingClientRect();
    // majority overlap of the pill band with the light section
    const top = Math.max(BAND_TOP, r.top);
    const bottom = Math.min(BAND_BOTTOM, r.bottom);
    if (bottom > BAND_MID && top < BAND_MID) {
      light = true;
      break;
    }
  }

  if (light !== overLight) {
    overLight = light;
    listeners.forEach((l) => l());
  }
}

function onScroll() {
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
