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
 *  scrolled — past 12px → the mobile pill materializes. The first screen
 *             (fresh visit) shows NO shell at all.
 *  atTop    — first screen (scrollY <= 40) → mobile logo/cluster enlarged.
 */

let stateHidden = false;
let stateScrolled = false;
let stateAtTop = true;
let lastY = 0;
let listening = false;
const listeners = new Set<() => void>();

function onScroll() {
  const y = window.scrollY;
  const dy = y - lastY;
  lastY = y;

  const nextScrolled = y > 12;
  const nextAtTop = y <= 40;
  let nextHidden = stateHidden;
  if (y <= 96) {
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
 * Bring the header home after a programmatic anchor jump (client request,
 * 2026-12): clicking the hero's "Scroll down" (or any in-page link) lands
 * the next section flush with the top of the page and the header must be
 * SHOWING in the header space there. Afterwards the normal up = show /
 * down = hide rhythm resumes untouched — arriving by real scrolling keeps
 * the header's own logic, this only covers the click-jump arrival.
 */
export function revealHeader() {
  lastY = window.scrollY;
  if (!stateHidden) return;
  stateHidden = false;
  listeners.forEach((l) => l());
}
