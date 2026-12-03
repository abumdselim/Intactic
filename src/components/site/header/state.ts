"use client";

import { useSyncExternalStore } from "react";

/**
 * Shared header scroll state — ONE window scroll listener for both device
 * trees (§2.3: no duplicated scroll listeners in the hidden tree).
 *
 *  hidden   — user is scrolling DOWN past the fold → headers float away
 *             (buttery spring); scrolling back up (or reaching the top)
 *             brings them home.
 *  scrolled — past 24px → pill goes full glass.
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

  const nextScrolled = y > 24;
  const nextAtTop = y <= 40;
  let nextHidden = stateHidden;
  if (dy > 3) nextHidden = y > 160;
  else if (dy < -3) nextHidden = false;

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
