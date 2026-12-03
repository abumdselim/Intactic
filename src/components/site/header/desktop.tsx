"use client";

import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { Logo } from "../logo";
import { TrailArrow } from "../icons";
import { cn } from "@/lib/utils";
import { NAV_LINKS } from "./nav-data";
import { useHeaderState } from "./state";
import { useHeaderTheme } from "./theme";

const EASE = [0.32, 0.72, 0, 1] as const;
/** butter: soft spring — slight settle, never a bounce */
const HIDE_SPRING = { type: "spring", stiffness: 300, damping: 34, mass: 0.9 } as const;

/**
 * PC header — floating glass pill, detached from the viewport top, that
 * INVERTS against the section beneath — same system as mobile (client
 * request, 2026-12: "white on black and black on white"):
 *
 *   DARK section  → WHITE pill, NAVY (#0c162c) contents
 *   LIGHT section → INK (#12131a) pill, WHITE contents
 *
 * ONE spring value ("mood": 0 dark · 1 light) drives every color
 * crossfade — physics-based, frame-rate independent. The mega dropdown
 * stays a navy popover surface (mirrors the mobile menu overlay).
 * Hide/show on scroll comes from the shared store in state.ts; the
 * section theme from the shared store in theme.ts (one listener for
 * both device trees, §2.3).
 */
export function HeaderDesktop() {
  const { hidden } = useHeaderState();
  const overLight = useHeaderTheme();
  const reduced = useReducedMotion();
  const [active, setActive] = useState<string | null>(null);

  const activeLink = NAV_LINKS.find((l) => l.label === active) ?? null;

  // header "mood" — one spring drives EVERY color:
  //   0 = pill over a DARK section  → WHITE shell, navy contents
  //   1 = pill over a LIGHT section → INK shell, white contents
  const moodTarget = overLight ? 1 : 0;
  const moodSource = useMotionValue(moodTarget);
  useEffect(() => {
    moodSource.set(moodTarget);
  }, [moodTarget, moodSource]);
  const mood = useSpring(moodSource, {
    stiffness: 190,
    damping: 26,
    restDelta: 0.001,
  });

  const pillBg = useTransform(mood, [0, 1], ["#ffffff", "#12131a"]);
  const pillBorder = useTransform(mood, [0, 1], [
    "rgba(12,22,44,0.10)",
    "rgba(255,255,255,0.12)",
  ]);
  const fg = useTransform(mood, [0, 1], ["#0c162c", "#ffffff"]);

  return (
    <motion.header
      initial={false}
      animate={{ y: hidden && !activeLink ? "-140%" : "0%" }}
      transition={reduced ? { duration: 0 } : HIDE_SPRING}
      style={{ willChange: "transform" }}
      onMouseLeave={() => setActive(null)}
      className="fixed inset-x-0 top-0 z-50 hidden md:block"
    >
      {/* floating pill — detached from the top edge with real breathing room,
          inverting against whatever section floats beneath it */}
      <div className="px-4 pt-3 lg:px-6 xl:pt-3.5">
        <motion.div
          style={{
            backgroundColor: pillBg,
            borderColor: pillBorder,
            willChange: "background-color",
          }}
          className="mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-6 rounded-full border shadow-[0_18px_50px_-24px_rgba(2,8,20,0.55)] px-6 lg:px-8"
        >
          <a href="#top" aria-label="Intactic — home" className="shrink-0">
            <motion.span className="inline-flex" style={{ color: fg }}>
              <Logo className="text-current" />
            </motion.span>
          </a>

          <nav aria-label="Primary">
            <ul className="flex items-center">
              {NAV_LINKS.map((link) => (
                <li key={link.label} onMouseEnter={() => setActive(link.label)}>
                  <motion.a
                    href={link.href}
                    onFocus={() => setActive(link.label)}
                    style={{ color: fg }}
                    className="group relative inline-flex items-center px-4 py-2.5 text-sm font-medium"
                  >
                    <span
                      className={cn(
                        "transition-opacity duration-200",
                        active === link.label
                          ? "opacity-100"
                          : "opacity-60 group-hover:opacity-100"
                      )}
                    >
                      {link.label}
                    </span>
                    <span
                      aria-hidden
                      className={cn(
                        "bg-gradient-brand absolute inset-x-4 bottom-[7px] h-[2px] origin-left rounded-full transition-transform duration-300",
                        active === link.label ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                      )}
                    />
                  </motion.a>
                </li>
              ))}
            </ul>
          </nav>

          <a
            href="#contact"
            className="bg-gradient-brand inline-flex shrink-0 items-center gap-2.5 rounded-full px-5 py-2.5 text-sm font-medium text-white transition-transform duration-200 hover:scale-[1.03]"
          >
            <TrailArrow className="h-3 w-[26px]" />
            Contact us
          </a>
        </motion.div>
      </div>

      {/* mega dropdown — navy popover card floating below the pill */}
      <AnimatePresence>
        {activeLink && (
          <motion.div
            key={activeLink.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.26, ease: EASE }}
            className="absolute inset-x-0 top-full mt-1.5"
          >
            <div className="mx-auto max-w-[1400px] px-4 lg:px-6">
              <div className="ml-auto mr-2 w-fit">
                <div className="w-[300px] rounded-2xl border border-white/10 bg-navy-soft/95 p-2 shadow-[0_32px_80px_-24px_rgba(2,8,20,0.7)] backdrop-blur-xl">
                  <p className="px-4 pb-1 pt-3 text-[10px] uppercase tracking-[0.2em] text-amber-brand">
                    {activeLink.note}
                  </p>
                  <ul>
                    {activeLink.children.map((child) => (
                      <li key={child}>
                        <a
                          href={activeLink.href}
                          onClick={() => setActive(null)}
                          className="group/item flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm text-white/70 transition-colors duration-200 hover:bg-white/[0.06] hover:text-white"
                        >
                          <span
                            aria-hidden
                            className="h-1 w-1 rounded-[2px] bg-white/30 transition-colors duration-200 group-hover/item:bg-amber-brand"
                          />
                          {child}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
