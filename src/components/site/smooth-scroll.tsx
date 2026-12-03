"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { beginAnchorGlide, endAnchorGlide } from "./header/state";

/**
 * cubic in-out — the anchor glide launches softly and lands softly
 * (client request, 2026-12: "ফ্লো আরো স্মুথ হতে হবে"; the old
 * exponential-out read as a hard launch). The ambient wheel feel keeps
 * Lenis's own exponential-out signature — this ease is only for the
 * programmatic anchor glide.
 */
const anchorEase = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

/**
 * Lenis smooth scrolling — the "butter" scroll feel of premium sites.
 * Wraps the native wheel/anchor scroll in an eased, RAF-driven glide
 * (native touch scrolling stays untouched on phones). In-page anchors
 * (#capabilities, #contact…) glide instead of jumping and land the section
 * FLUSH with the top of the page, and the floating header RIDES the whole
 * glide — visible from click to landing, mood crossfading moment-by-moment
 * — instead of flickering away and back (client request, 2026-12:
 * "Scroll down" = next section starts exactly at the page top WITH the
 * header showing; afterwards the header's own up = show / down = hide
 * rhythm resumes untouched. Arriving by real scrolling keeps the header's
 * own logic). Real wheel/touch input mid-glide ends the ride instantly and
 * hands control back to the header. Disabled entirely for
 * prefers-reduced-motion users (native CSS-smooth anchors + the same ride
 * contract, so the behavior holds on every device).
 * Pauses automatically while the mobile menu locks body scroll.
 */
export function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    // SiteControl (2026-12-03): the admin panel scrolls natively — Lenis
    // glide and the anchor-ride logic are site-only behaviors.
    if (pathname?.startsWith("/admin")) return;
    // --- anchor-glide ride (client request, 2026-12) ---------------------
    // The header rides the programmatic jump; the ride ends on completion,
    // on a hard cap, or the moment real wheel/touch input arrives —
    // whichever comes first — and the header's own logic takes over.
    let endRide: (() => void) | null = null;
    const startRide = (capMs: number) => {
      if (endRide) endRide();
      beginAnchorGlide();
      const stop = () => {
        endAnchorGlide();
        endRide = null;
      };
      const cleanup = () => {
        window.removeEventListener("wheel", onUserInput);
        window.removeEventListener("touchmove", onUserInput);
        window.clearTimeout(cap);
      };
      const onUserInput = () => {
        cleanup();
        stop();
      };
      const cap = window.setTimeout(() => {
        cleanup();
        stop();
      }, capMs);
      window.addEventListener("wheel", onUserInput, { passive: true });
      window.addEventListener("touchmove", onUserInput, { passive: true });
      endRide = () => {
        cleanup();
        stop();
      };
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // Reduced motion: Lenis is off and anchors glide via CSS
      // (`html.scroll-smooth`), already landing flush with the top.
      // Same ride contract as the Lenis path: the header is visible from
      // the click through the glide, control returns on real input.
      const onClickNative = (e: MouseEvent) => {
        const target = e.target as HTMLElement | null;
        const anchor = target?.closest?.('a[href^="#"]');
        if (!(anchor instanceof HTMLAnchorElement)) return;
        const href = anchor.getAttribute("href");
        if (!href || href.length < 2) return;
        if (!document.getElementById(href.slice(1))) return;
        startRide(2500);
        // poll until scrollY stops moving (or the cap), then end the ride
        let last = -1;
        let idle = 0;
        let waited = 0;
        const tick = () => {
          if (!endRide) return; // ride already ended (user input or cap)
          const y = window.scrollY;
          idle = y === last ? idle + 100 : 0;
          last = y;
          waited += 100;
          if (idle >= 250 || waited >= 2200) {
            endRide();
            return;
          }
          window.setTimeout(tick, 100);
        };
        window.setTimeout(tick, 150);
      };
      document.addEventListener("click", onClickNative);
      return () => {
        document.removeEventListener("click", onClickNative);
        endRide?.();
      };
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
      startRide(1900);
      lenis.scrollTo(el, {
        duration: 1.4,
        easing: anchorEase,
        // offset 0 — the section starts exactly at the page top; the
        // header rides the glide (visible throughout) and floats in the
        // section's own top padding on arrival (client-marked space)
        onComplete: () => endRide?.(),
      });
    };
    document.addEventListener("click", onClick);

    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("click", onClick);
      endRide?.();
      lenis.destroy();
    };
  }, [pathname]);

  return null;
}
