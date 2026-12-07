"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "framer-motion";
import { Logo, LogoLink } from "../logo";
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

/* ── Pill birth/death choreography — MIRRORED from mobile.tsx (§2.4: the
   same system on both devices; client request, 2026-12-03: "no flash at
   all, butter on every leg of the cycle"). Rules:
   1. ONE alpha path per fill — `fillSel` (1 ink · 2 white) selects the
      opaque layer set and HOLDS through a death; only the shell's own
      opacity fades (the old double-fade — shellOpacity × moodLayer —
      outpaced the contents recolor and blinked the logo).
   2. CONTENTS LEAD, FILL FOLLOWS on death: colors run a fast 0.14s
      expo-out while the fill dissolves with a slow-start 0.22s
      ease-in-out — the luminance crossing is ~1 frame, invisible.
   3. FILL LEADS, CONTENTS FOLLOW on birth: the fill materializes crisp
      (0.2s expo-out) and the contents flip 0.05s later, staying
      max-contrast white until the fill is arriving. Inversions (ink ↔
      white, opaque ↔ opaque) follow the SAME rule (audit 2026-12-08):
      the fill crossfades 0.22s expo-out while the contents trail it by
      50ms — no mid-gray-on-mid-gray dip mid-inversion. */
const EXPO_OUT = [0.22, 1, 0.36, 1] as const;
/** birth: fill materializes crisp (the approved "no latency" snap) */
const SHELL_BIRTH = { duration: 0.2, ease: EXPO_OUT } as const;
/** death: fill dissolves with a slow start so the leading contents
    colors always have something to read against */
const SHELL_DEATH = { duration: 0.22, ease: [0.4, 0, 0.2, 1] as const };
/** contents colors on death (pill → free): lead the fill */
const CONTENTS_DEATH = { duration: 0.14, ease: EXPO_OUT } as const;
/** contents colors on birth (free → pill): let the fill arrive first */
const CONTENTS_BIRTH = { duration: 0.14, ease: EXPO_OUT, delay: 0.05 } as const;
/** contents colors on inversion (ink pill ↔ white pill, opaque↔opaque) —
    smoothness audit, 2026-12-08 (client: "কালার চেইঞ্জিং ফিচারটার
    স্মুথনেস নিয়ে কোনো রকম আপোষ করা চলবে না"): the contents now
    FOLLOW the fill by 50ms (the birth rule, applied to inversions).
    Simultaneous tweens crossed at mid-gray-on-mid-gray — a ~100ms
    contrast dip right when the eye is watching the pill change color.
    With the stagger the contents hold their OLD color while the fill
    is already arriving, then flip fast (0.17s) onto the near-settled
    fill — near-max contrast at every point of the inversion, and the
    perceived motion reads as one continuous hand-off, not a cross. */
const CONTENTS_INVERT = { duration: 0.22, ease: EXPO_OUT } as const;
const CONTENTS_INVERT_FOLLOW = { duration: 0.17, ease: EXPO_OUT, delay: 0.05 } as const;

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
  // Anchor links (#capabilities…) only resolve on the home page; from the
  // industry detail pages they navigate home first ("/#capabilities" —
  // the footer's proven at() mapping).
  const pathname = usePathname();
  const at = (href: string) =>
    href.startsWith("#") && pathname !== "/" ? `/${href}` : href;

  const activeLink = NAV_LINKS.find((l) => l.label === active) ?? null;
  const pillAlive = scrolled || pinned;

  // Audit fix (2026-12-03): Escape closes the mega dropdown — the standard
  // keyboard escape hatch for a hover/focus-opened menu (the card only
  // cleared on mouse-leave before, so keyboard users were trapped).
  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  // header "mood" — drives the CONTENTS colors (logo, nav links, CTA text):
  //   0 = FIRST SCREEN: no shell, plain white cluster over the dark hero
  //   1 = pill over a LIGHT section → INK shell, white contents
  //   2 = pill over a DARK section  → WHITE shell, navy contents
  // Official pages (client request, 2026-12-03): the pill is the SCROLLED
  // pill — INK, white contents — born at first paint and FROZEN: the page
  // canvas is the light #d9eaf3, so the over-light look is the only correct
  // one, and NOTHING about the header may change on scroll (no inversion —
  // even over the navy footer at the page bottom — no hide/show, no free
  // state). Animated imperatively for the home page only.
  const moodTarget = pinned
    ? 1
    : !scrolled
      ? 0
      : overLight
        ? 1
        : 2;
  const mood = useMotionValue(moodTarget);
  const prevMood = useRef(moodTarget);
  useEffect(() => {
    const from = prevMood.current;
    prevMood.current = moodTarget;
    if (reduced) {
      mood.set(moodTarget);
      return;
    }
    const t =
      moodTarget === 0
        ? CONTENTS_DEATH // pill → free: contents lead the dissolving fill
        : from === 0
          ? CONTENTS_BIRTH // free → pill: fill arrives, then colors flip
          : CONTENTS_INVERT_FOLLOW; // ink ↔ white: fill leads, contents follow
    const controls = animate(mood, moodTarget, t);
    return () => controls.stop();
  }, [moodTarget, reduced, mood]);

  // Fill selection (`fillSel`): WHICH opaque fill the shell shows. On the
  // home page it follows the section inversion and HOLDS through a death,
  // so the shell fades through exactly ONE alpha path (its own opacity).
  // Official pages: FROZEN to ink (1) — the light-canvas pill, never white,
  // never inverting over the navy footer (client directive: zero change on
  // scroll).
  const fillSel = useMotionValue(pinned || overLight ? 1 : 2);
  const prevFill = useRef(pinned || overLight ? 1 : 2);
  useEffect(() => {
    const target = pinned || overLight ? 1 : 2;
    const from = prevFill.current;
    prevFill.current = target;
    if (from === target) return;
    const controls = animate(
      fillSel,
      target,
      reduced ? { duration: 0 } : CONTENTS_INVERT
    );
    return () => controls.stop();
  }, [overLight, pinned, reduced, fillSel]);

  const fg = useTransform(mood, [0, 1, 2], ["#ffffff", "#ffffff", "#0c162c"]);
  // pill fill: TWO OPAQUE layers crossfaded by opacity (client request,
  // 2026-12) — the fill NEVER interpolates through translucency; the
  // shell's own opacity is the only alpha path.
  const inkLayerOpacity = useTransform(fillSel, [1, 2], [1, 0]);
  const whiteLayerOpacity = useTransform(fillSel, [1, 2], [0, 1]);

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
      className="fixed inset-x-0 top-0 z-50 hidden lg:block"
    >
      <div className="px-4 pt-3 lg:px-6 xl:pt-3.5">
        <div className="relative mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-6 px-6 lg:px-8">
          {/* pill shell — born the moment scrolling starts (12px), behind
              the free-floating cluster; NO shadow, solid fill only.
              Birth: crisp expo-out. Death: contents colors LEAD while
              this fill dissolves with a slow start — flash-free merge
              back into the free hero state (mirrored from mobile). */}
          <motion.div
            aria-hidden="true"
            initial={false}
            animate={{
              opacity: pillAlive ? 1 : 0,
              scale: pillAlive ? 1 : 0.97,
            }}
            transition={
              reduced
                ? { duration: 0 }
                : pillAlive
                  ? SHELL_BIRTH
                  : SHELL_DEATH
            }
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

          <LogoLink className="relative z-10 shrink-0">
            <motion.span className="inline-flex" style={{ color: fg }}>
              <Logo className="text-current" />
            </motion.span>
          </LogoLink>

          <nav aria-label="Primary" className="relative z-10">
            <ul className="flex items-center">
              {NAV_LINKS.map((link) => (
                <li key={link.label} onMouseEnter={() => setActive(link.label)}>
                  <motion.a
                    href={at(link.href)}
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
            className="bg-gradient-brand relative z-10 inline-flex shrink-0 items-center gap-2.5 rounded-full px-5 py-2.5 text-sm font-normal text-navy-deep transition-transform duration-200 hover:scale-[1.03]"
          >
            <TrailArrow className="h-3 w-[26px]" />
            Contact us
          </a>
        </div>
      </div>

      {/* mega dropdown — musemind white icon-card floating below the pill:
          eyebrow + [pictogram] Title → + tagline rows, hairline separators.
          Childless nav entries (Home) hover to an underline only — no card.
          Audit fix (2026-12-03): the 6px air gap is BRIDGED by the
          wrapper's own padding (pt-1.5, not mt-1.5) — with a margin the
          strip below the header belonged to no element, so any real-mouse
          path from a nav item to the card crossed dead space, fired the
          header's mouseleave and closed the card before the pointer could
          land on it (the dropdown was literally unreachable by mouse).
          With padding, the pointer rides a descendant the whole way. */}
      <AnimatePresence>
        {activeLink && activeLink.children.length > 0 && (
          <motion.div
            key={activeLink.label}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 5 }}
            transition={{ duration: 0.26, ease: EASE }}
            className="absolute inset-x-0 top-full pt-1.5"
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
                            href={child.href ?? at(activeLink.href)}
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
