"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/**
 * Lenis smooth scrolling — the "butter" scroll feel of premium sites.
 * Wraps the native wheel/anchor scroll in an eased, RAF-driven glide
 * (native touch scrolling stays untouched on phones). In-page anchors
 * (#capabilities, #contact…) glide instead of jumping, clearing the
 * floating header. Disabled entirely for prefers-reduced-motion users.
 * Pauses automatically while the mobile menu locks body scroll.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      duration: 1.15,
      // standard exponential-out — no bounce, pure glide
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let raf = 0;
    let locked = false;

    const loop = (time: number) => {
      // the mobile menu locks body scroll — pause Lenis while locked
      const bodyLocked = document.body.style.overflow === "hidden";
      if (bodyLocked !== locked) {
        locked = bodyLocked;
        if (locked) lenis.stop();
        else lenis.start();
      }
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const headerOffset = () =>
      window.matchMedia("(min-width: 768px)").matches ? -96 : -88;

    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest?.('a[href^="#"]');
      if (!(anchor instanceof HTMLAnchorElement)) return;
      const href = anchor.getAttribute("href");
      if (!href || href.length < 2) return;
      const el = document.getElementById(href.slice(1));
      if (!el) return;
      e.preventDefault();
      if (locked) {
        locked = false;
        lenis.start();
      }
      lenis.scrollTo(el, { offset: headerOffset(), duration: 1.4 });
    };
    document.addEventListener("click", onClick);

    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("click", onClick);
      lenis.destroy();
    };
  }, []);

  return null;
}
