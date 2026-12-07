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
 *  scrolled — past 88px → the mobile pill materializes (dies again only
 *             at/below 64px — hysteresis, see onScroll). Client request
 *             (2026-12-03): the pill may NOT live inside the hero's free
 *             zone — while the header sits in its free (unboxed, enlarged)
 *             form over the hero there must be ZERO pill design left; the
 *             death threshold now coincides with the free-form threshold
 *             (64px), so the pill fully dissolves BEFORE the free state
 *             settles and can never linger as a ghost over the hero.
 *  atTop    — free form (scrollY <= 64 — SAME line the pill dies on, so
 *             enlarged-logo state and pill state are mutually exclusive:
 *             never both, never neither) → mobile logo/cluster enlarged.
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
  // BORN past 88px but only DIES at/below 64px. The 24px gap keeps the
  // decision one-way around the boundary (iOS momentum settle, sub-pixel
  // jitters). The 64px death line IS the free-form line (atTop): the pill
  // is guaranteed fully dissolved while the header is still gliding into
  // its enlarged free state — never a ghost pill over the hero.
  const nextScrolled = stateScrolled ? y > 64 : y > 88;
  const nextAtTop = y <= 64;
  let nextHidden = stateHidden;
  if (stateGliding) {
    // anchor glide in flight — the header rides it (visible throughout,
    // mood crossfade per scroll position); real input ends the ride
    nextHidden = false;
  } else if (y <= 104) {
    // never hide while the pill is still being born / near the fold
    nextHidden = false;
  } else if (dy > 1) {
    // Smoothness audit (client request, 2026-12-08: "এতো বেশি সেন্সিটিভ
    // হবে এটা যেনো আলতো স্ক্রল আপ ডাউনেই... ট্রাঞ্জেকশন খুব স্মুথলি
    // চেইঞ্জ করে নেয়"): the intent threshold drops 2px → 1px per event.
    // Scroll events are frame-coalesced by the browser (and Lenis fires
    // exactly one per frame), so `dy` IS the per-frame travel — the
    // lightest real flick (≈1.5px/frame) now registers as intent, while
    // sub-pixel jitter (dy < 1) still can't fire a false hide/show.
    // The handler stays SYNCHRONOUS on purpose: scroll events are
    // dispatched after rAF callbacks in the frame lifecycle, so a rAF
    // deferral would push every decision a full frame late (and rAF can
    // be suspended during iOS momentum scroll — the hide/show would
    // freeze until the coast ends).
    nextHidden = true;
  } else if (dy < -1) {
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
