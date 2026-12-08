"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";

/**
 * Cookie notice (client request, 2026-12-03) — the the brand design pill:
 * a floating white pill bottom-center, "This website uses Cookies."
 * with a black Accept button. Shown ONLY to new visitors (no stored
 * consent in localStorage); Accept persists and the pill glides away.
 *
 * 2026-12-03 (client request): the line now ends with a link to the
 * Cookies Policy page (/cookies). The pill card keeps its strict
 * pointer-events contract — ONLY the Accept button and the policy
 * link are interactive; the rest of the card stays click-through so
 * the hero's bottom-center "Scroll down" CTA beneath remains usable.
 *
 * Motion: transform/opacity only (composited — zero jank), expo-out
 * landing like the header pill. Sits above the mobile menu overlay
 * (z-[70]) exactly like the brand's, which stays visible over the open
 * menu. Reduced motion: snaps, no glide.
 */

const CONSENT_KEY = "intactic-cookie-consent";

export function CookieNotice() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (pathname?.startsWith("/admin")) return; // never a site notice in the admin panel
    let stored: string | null = null;
    try {
      stored = window.localStorage.getItem(CONSENT_KEY);
    } catch {
      // storage can be disabled (private mode) — treat as new visitor
    }
    if (stored) return;
    // let the first paint settle, then glide in
    const id = window.setTimeout(() => setVisible(true), 900);
    return () => window.clearTimeout(id);
  }, []);

  const accept = () => {
    try {
      window.localStorage.setItem(CONSENT_KEY, "accepted");
    } catch {
      // best effort — the pill still dismisses for this session
    }
    setVisible(false);
  };

  if (pathname?.startsWith("/admin")) return null;

  return (
    <AnimatePresence>
      {visible && (
        <div
          className="pointer-events-none fixed inset-x-0 bottom-4 z-[70] flex justify-center px-4 sm:bottom-6"
        >
          <motion.div
            key="cookies"
            initial={{ opacity: 0, y: 90, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 70, scale: 0.98, transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] } }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            style={{ willChange: "transform, opacity" }}
            className="pointer-events-auto w-full max-w-[500px] sm:w-auto"
            role="dialog"
            aria-label="Cookie consent"
          >
            <div className="pointer-events-none flex items-center justify-between gap-4 rounded-full bg-white py-2 pl-6 pr-2 shadow-[0_24px_70px_-20px_rgba(2,8,20,0.45)] ring-1 ring-ink/5">
              <p className="text-[14px] leading-snug text-ink sm:text-[15px]">
                This website uses <span className="font-semibold">Cookies</span>.{" "}
                <Link
                  href="/cookies"
                  className="pointer-events-auto font-medium text-ink underline decoration-ink/30 underline-offset-[3px] transition-colors hover:decoration-orange-brand"
                >
                  Cookies Policy
                </Link>
              </p>
              <button
                onClick={accept}
                aria-label="Accept cookies"
                className="pointer-events-auto shrink-0 rounded-full bg-ink px-6 py-2.5 text-[14px] font-semibold text-white transition-transform duration-200 hover:scale-[1.04] active:scale-[0.97] sm:text-[15px]"
              >
                Accept
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
