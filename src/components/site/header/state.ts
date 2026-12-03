"use client";

import { useSyncExternalStore } from "react";

/**
 * Shared header scroll state — ONE window scroll listener for both device
 * trees (§2.3: no duplicated scroll listeners in the hidden tree).
 *
 *  hidden   — user is scrolling DOWN → headers float away (buttery
 *             spring); the lightest up-flick brings them home. Very
 *             sensitive on purpose (client request, 2026-12): a 2px/frame
 *             drift is already an intent.
 *  scrolled — past 12px → the mobile pill materializes (dies again only
 *             at/below 6px — hysteresis, see onScroll). The first screen
 *             (fresh visit) shows NO shell at all.
 *  atTop    — first screen (scrollY <= 40) → mobile logo/cluster enlarged.
 *  gliding  — a programmatic anchor jump (Scroll down click) is in
 *             flight: the header RIDES the whole glide — visible from
 *             click to landing, its mood crossfading moment-by-moment —
 *             instead of flickering away and back (client request,
 *             2026-12: "ফ্লো আরো স্মুথ হতে হবে"). Real wheel/touch input
 *             ends the ride instantly and hands control back to `hidden`.
 */

let stateHidden = false;
let stateScrolled = false;
let stateAtTop = true;
let stateGliding = false;
let lastY = 0;
let listening = false;
const listeners = new Set<() => void>();

function onScroll() {
  const y = window.scrollY;
  const dy = y - lastY;
  lastY = y;

  // Hysteresis (client request, 2026-12-03: "no flash at all"): the pill is
  // BORN past 12px but only DIES at/below 6px. A single 12px threshold can
  // flap true/false around the boundary (iOS momentum settle, sub-pixel
  // jitters) and each flap replays the shell's birth/death — the visible
  // flicker at the moment the pill merges back into the hero. The 6px gap
  // is imperceptible (both are "first screen") and makes the death
  // decision one-way.
  const nextScrolled = stateScrolled ? y > 6 : y > 12;
  const nextAtTop = y <= 40;
  let nextHidden = stateHidden;
  if (stateGliding) {
    // anchor glide in flight — the header rides it (visible throughout,
    // mood crossfade per scroll position); real input ends the ride
    nextHidden = false;
  } else if (y <= 96) {
    // never hide while the pill is still being born / near the fold
    nextHidden = false;
  } else if (dy > 2) {
    nextHidden = true;
  } else if (dy < -2) {
    nextHidden = false;
  }

  if (
    nextHidden !== stateHidden ||
    nextScrolled !== stateScrolled ||
    nextAtTop !== stateAtTop
  ) {
    stateHidden = nextHidden;
    stateScrolled = nextScrolled;
    stateAtTop = nextAtTop;
    listeners.forEach((l) => l());
  }
}

function subscribe(listener: () => void) {
  if (!listening) {
    listening = true;
    lastY = window.scrollY;
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useHeaderState() {
  const hidden = useSyncExternalStore(
    subscribe,
    () => stateHidden,
    () => false
  );
  const scrolled = useSyncExternalStore(
    subscribe,
    () => stateScrolled,
    () => false
  );
  const atTop = useSyncExternalStore(
    subscribe,
    () => stateAtTop,
    () => true
  );
  return { hidden, scrolled, atTop };
}

/**
 * Anchor-glide ride control (client request, 2026-12): while a
 * programmatic jump flies, the header stays visible for the WHOLE ride —
 * it materializes into the pill and crossfades its mood as the page
 * travels, instead of flickering away and back. The ride ends when the
 * glide completes, on a hard cap, or the instant real wheel/touch input
 * arrives (endAnchorGlide) — from that moment the header's own
 * up = show / down = hide rhythm takes over. Arrival is always
 * header-showing: the section lands flush with the page top and the
 * header floats in the section's own top padding (client-marked space).
 */
export function beginAnchorGlide() {
  stateGliding = true;
  lastY = window.scrollY;
  if (stateHidden) {
    stateHidden = false;
    listeners.forEach((l) => l());
  }
}

export function endAnchorGlide() {
  const wasGliding = stateGliding;
  stateGliding = false;
  lastY = window.scrollY;
  if (stateHidden || wasGliding) {
    stateHidden = false; // arrival — header home at the section top
    listeners.forEach((l) => l());
  }
}
