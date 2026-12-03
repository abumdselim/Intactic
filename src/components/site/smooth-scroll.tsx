"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { revealHeader } from "./header/state";

/**
 * Lenis smooth scrolling — the "butter" scroll feel of premium sites.
 * Wraps the native wheel/anchor scroll in an eased, RAF-driven glide
 * (native touch scrolling stays untouched on phones). In-page anchors
 * (#capabilities, #contact…) glide instead of jumping and land the section
 * FLUSH with the top of the page; when the glide settles, the floating
 * header comes home (revealHeader) — the client-requested click behavior
 * (2026-12): "Scroll down" = next section starts exactly at the page top
 * WITH the header showing; afterwards the header's own up = show /
 * down = hide rhythm resumes untouched. Arriving by real scrolling keeps
 * the header's own logic. Disabled entirely for prefers-reduced-motion
 * users (native CSS-smooth anchors + the same reveal, so the click
 * behavior holds on every device).
 * Pauses automatically while the mobile menu locks body scroll.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // Reduced motion: Lenis is off and anchors glide via CSS
      // (`html.scroll-smooth`), already landing flush with the top.
      // Bring the header home once the glide settles so the click
      // behavior matches the Lenis path on every device.
      const onClickNative = (e: MouseEvent) => {
        const target = e.target as HTMLElement | null;
        const anchor = target?.closest?.('a[href^="#"]');
        if (!(anchor instanceof HTMLAnchorElement)) return;
        const href = anchor.getAttribute("href");
        if (!href || href.length < 2) return;
        if (!document.getElementById(href.slice(1))) return;
        // poll until scrollY stops moving (or 1.5s cap), then reveal
        let last = -1;
        let idle = 0;
        let waited = 0;
        const tick = () => {
          const y = window.scrollY;
          idle = y === last ? idle + 100 : 0;
          last = y;
          waited += 100;
          if (idle >= 250 || waited >= 1500) {
            revealHeader();
            return;
          }
          window.setTimeout(tick, 100);
        };
        window.setTimeout(tick, 150);
      };
      document.addEventListener("click", onClickNative);
      return () => document.removeEventListener("click", onClickNative);
    }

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
      lenis.scrollTo(el, {
        duration: 1.4,
        // offset 0 — the section starts exactly at the page top; the
        // header floats in the section's own top padding once it is
        // revealed onComplete (client-marked header space)
        onComplete: revealHeader,
      });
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
