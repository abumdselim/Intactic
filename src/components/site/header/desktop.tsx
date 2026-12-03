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
import { PixelGrid, TrailArrow } from "../icons";
import { cn } from "@/lib/utils";
import { NAV_LINKS } from "./nav-data";
import { MENU_ICONS } from "./menu-icons";
import { useHeaderState } from "./state";
import { useHeaderTheme } from "./theme";

const EASE = [0.32, 0.72, 0, 1] as const;
/**
 * Butter glide, tuned for ZERO perceived latency and ZERO wobble (client
 * request, 2026-12): critically damped (ζ = 1.0) — no overshoot, no
 * bounce, no oscillation — and fast enough to settle in ~0.25s. Physics,
 * so identical character on any refresh-rate display.
 */
const HIDE_SPRING = { type: "spring", stiffness: 320, damping: 34, mass: 0.9 } as const;
/**
 * Pill birth/death: a SHORT tween, not a spring (client request: no
 * কাপাকাপি, no latency). Springs only approach their target asymptotically
 * — the pill lingered semi-transparent for ~0.8s (measured). An expo-out
 * tween is monotonic, lands crisply on time, and can never wobble.
 */
const SHELL_FADE = { duration: 0.26, ease: [0.22, 1, 0.36, 1] } as const;

/**
 * PC header — the adaptive pill, same system as mobile (client request):
 *
 * - FIRST SCREEN: absolutely NO pill — the free-floating cluster (logo,
 *   links, CTA) floats over the hero, unboxed and independent. The pill
 *   is born the moment scrolling starts (12px).
 * - INVERTS against the section beneath:
 *     dark section  → WHITE pill, NAVY (#0c162c) contents
 *     light section → INK (#12131a) pill, WHITE contents
 * - NO shadow around the pill anywhere (client request) — separation
 *   comes purely from the solid fill against the page.
 * - Link styling (client request): normal weight, never bold, never
 *   gray — always full-brightness fg, dark or light.
 * - ONE spring value ("mood": 0 first screen · 1 ink pill · 2 white
 *   pill) drives every color crossfade. Hide/show: shared store
 *   (state.ts) + buttery hide spring with opacity/scale fade. The mega
 *   dropdown is the musemind white icon-card (client request, 2026-12):
 *   eyebrow + [pictogram] Title → + tagline rows — the same language as
 *   the mobile menu, hovering over both header moods.
 */
export function HeaderDesktop({ pinned = false }: { pinned?: boolean }) {
  const { hidden, scrolled } = useHeaderState();
  const overLight = useHeaderTheme();
  const reduced = useReducedMotion();
  const [active, setActive] = useState<string | null>(null);

  const activeLink = NAV_LINKS.find((l) => l.label === active) ?? null;

  // header "mood" — one spring drives EVERY color:
  //   0 = FIRST SCREEN: no shell, plain white cluster over the dark hero
  //   1 = pill over a LIGHT section → INK shell, white contents
  //   2 = pill over a DARK section  → WHITE shell, navy contents
  // Official pages: pinned → the shell is born at first paint (never 0).
  const moodTarget = pinned
    ? overLight
      ? 1
      : 2
    : !scrolled
      ? 0
      : overLight
        ? 1
        : 2;
  const moodSource = useMotionValue(moodTarget);
  useEffect(() => {
    moodSource.set(moodTarget);
  }, [moodTarget, moodSource]);
  const mood = useSpring(moodSource, {
    stiffness: 400,
    damping: 38,
    mass: 0.9,
    restDelta: 0.001,
  });

  const fg = useTransform(mood, [0, 1, 2], ["#ffffff", "#ffffff", "#0c162c"]);
  // pill fill: TWO OPAQUE layers crossfaded by opacity (client request,
  // 2026-12) — the fill NEVER interpolates through translucency, so there
  // is no "dirty" semi-transparent phase (the measured source of the
  // কাপাকাপি shimmer); the shell's own short fade is the only alpha path.
  const inkLayerOpacity = useTransform(mood, [0, 1, 2], [1, 1, 0]);
  const whiteLayerOpacity = useTransform(mood, [0, 1, 2], [0, 0, 1]);

  return (
    <motion.header
      initial={false}
      animate={{
        y: hidden && !pinned && !activeLink ? "-140%" : "0%",
        opacity: hidden && !pinned && !activeLink ? 0 : 1,
        scale: hidden && !pinned && !activeLink ? 0.97 : 1,
      }}
      transition={reduced ? { duration: 0 } : HIDE_SPRING}
      style={{ willChange: "transform, opacity" }}
      onMouseLeave={() => setActive(null)}
      className="fixed inset-x-0 top-0 z-50 hidden md:block"
    >
      <div className="px-4 pt-3 lg:px-6 xl:pt-3.5">
        <div className="relative mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-6 px-6 lg:px-8">
          {/* pill shell — born the moment scrolling starts (12px), behind
              the free-floating cluster; NO shadow, solid fill only. The
              fade is a short tween: monotonic, crisp end, zero wobble. */}
          <motion.div
            aria-hidden="true"
            initial={false}
            animate={{
              opacity: scrolled || pinned ? 1 : 0,
              scale: scrolled || pinned ? 1 : 0.97,
            }}
            transition={reduced ? { duration: 0 } : SHELL_FADE}
            style={{ willChange: "transform, opacity" }}
            className="absolute inset-0 rounded-full"
          >
            <motion.div
              style={{ opacity: inkLayerOpacity }}
              className="absolute inset-0 rounded-full border border-white/[0.12] bg-[#12131a]"
            />
            <motion.div
              style={{ opacity: whiteLayerOpacity }}
              className="absolute inset-0 rounded-full border border-[rgba(12,22,44,0.10)] bg-white"
            />
          </motion.div>

          <a href={pinned ? "/" : "#top"} aria-label="Intactic — home" className="relative z-10 shrink-0">
            <motion.span className="inline-flex" style={{ color: fg }}>
              <Logo className="text-current" />
            </motion.span>
          </a>

          <nav aria-label="Primary" className="relative z-10">
            <ul className="flex items-center">
              {NAV_LINKS.map((link) => (
                <li key={link.label} onMouseEnter={() => setActive(link.label)}>
                  <motion.a
                    href={link.href}
                    onFocus={() => setActive(link.label)}
                    style={{ color: fg }}
                    className="group relative inline-flex items-center px-4 py-2.5 text-sm font-normal"
                  >
                    {link.label}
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
            href="/contact"
            className="bg-gradient-brand relative z-10 inline-flex shrink-0 items-center gap-2.5 rounded-full px-5 py-2.5 text-sm font-normal text-white transition-transform duration-200 hover:scale-[1.03]"
          >
            <TrailArrow className="h-3 w-[26px]" />
            Contact us
          </a>
        </div>
      </div>

      {/* mega dropdown — musemind white icon-card floating below the pill:
          eyebrow + [pictogram] Title → + tagline rows, hairline separators */}
      <AnimatePresence>
        {activeLink && (
          <motion.div
            key={activeLink.label}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 5 }}
            transition={{ duration: 0.26, ease: EASE }}
            className="absolute inset-x-0 top-full mt-1.5"
          >
            <div className="mx-auto max-w-[1400px] px-4 lg:px-6">
              <div className="ml-auto mr-2 w-fit">
                <div className="w-[380px] rounded-2xl bg-white p-2 shadow-[0_40px_90px_-30px_rgba(2,8,20,0.35)] ring-1 ring-ink/5">
                  <p className="px-4 pb-1 pt-3 text-[10px] uppercase tracking-[0.2em] text-ink/45">
                    {activeLink.note}
                  </p>
                  <ul>
                    {activeLink.children.map((child) => {
                      const Icon = MENU_ICONS[child.icon] ?? PixelGrid;
                      return (
                        <li key={child.label}>
                          <a
                            href={activeLink.href}
                            onClick={() => setActive(null)}
                            className="group/item flex items-start gap-4 rounded-xl border-b border-ink/[0.07] px-3 py-3 transition-colors duration-200 last:border-0 hover:bg-ink/[0.04]"
                          >
                            <span className="mt-0.5 shrink-0 text-ink/40 transition-colors duration-200 group-hover/item:text-amber-brand">
                              <Icon className="h-5 w-5" />
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="flex items-center gap-2.5 text-sm font-medium text-ink">
                                {child.label}
                                <TrailArrow className="h-2.5 w-[20px] shrink-0 text-ink/35 transition-colors duration-200 group-hover/item:text-amber-brand" />
                              </span>
                              <span className="mt-1 block text-[13px] leading-snug text-ink/55">
                                {child.tagline}
                              </span>
                            </span>
                          </a>
                        </li>
                      );
                    })}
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
