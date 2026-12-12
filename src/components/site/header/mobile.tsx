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
import { ChevronDown, PixelGrid, TrailArrow } from "../icons";
import { cn } from "@/lib/utils";
import { NAV_LINKS } from "./nav-data";
import { useSettings } from "../settings-context";
import { MENU_ICONS } from "./menu-icons";
import { useHeaderState } from "./state";
import { useHeaderTheme } from "./theme";

const EASE = [0.32, 0.72, 0, 1] as const;
/** butter glide, tuned for ZERO perceived latency and ZERO wobble
    (client request, 2026-12): critically damped (ζ = 1.0) — no overshoot,
    no bounce — settling in ~0.25s instead of drifting ~1s. */
const HIDE_SPRING = { type: "spring", stiffness: 320, damping: 34, mass: 0.9 } as const;

/* ── Pill birth/death choreography (client request, 2026-12-03: "no flash
   AT ALL when the pill merges back into the hero — butter on every leg
   of the cycle: free → pill → free") ────────────────────────────────────
   Root causes measured in the old implementation:
   (a) menuBg/chipBg interpolated COLOR+ALPHA — the MENU mini-pill passed
       from opaque navy through a semi-transparent gray smudge to nothing
       (the exact "dirty translucency" the shell fill had already been
       cured of; the button/chip were left on the old path).
   (b) The fill's effective opacity was shellOpacity × layerOpacity — TWO
       overlapping fades — so the fill vanished ~40% faster than the
       contents' color crossfade: the logo spent 80–120ms mid-navy on an
       already-dark hero (a visible dim/blink).
   Fix, in three rules:
   1. ONE alpha path per fill — the layer set (which opaque fill) is
      selected by `fillSel`, which HOLDS its value through a death: only
      the shell's own opacity ever fades.
   2. CONTENTS LEAD, FILL FOLLOWS on death (contents colors run a fast
      front-loaded 0.14s expo-out while the fill runs a slower back-
      loaded 0.22s ease-in-out). The two luminance curves cross at their
      steepest point → the logo's contrast dip lasts ~1 frame, invisible.
   3. FILL LEADS, CONTENTS FOLLOW on birth (fill materializes with the
      crisp 0.2s expo-out; contents flip after a 0.05s head start so they
      stay max-contrast white until the fill is arriving). All tweens are
      monotonic — no spring asymptote, no lingering semi-state.
   4. Same rule on INVERSION (smoothness audit, 2026-12-08): the fill
      crossfades 0.22s expo-out while the contents trail by 50ms — the
      old simultaneous inversion crossed at mid-gray-on-mid-gray (~100ms
      contrast dip exactly when the eye watches the pill recolor). */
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
    fill leads, contents follow (mirrored from desktop.tsx, audit
    2026-12-08): no mid-inversion contrast dip */
const CONTENTS_INVERT = { duration: 0.22, ease: EXPO_OUT } as const;
const CONTENTS_INVERT_FOLLOW = { duration: 0.17, ease: EXPO_OUT, delay: 0.05 } as const;

/**
 * Mobile header — the adaptive pill (client request, 2026-12):
 *
 * - FIRST SCREEN: absolutely NO pill — not even the MENU button. The
 *   enlarged logo + plain white MENU cluster floats free over the hero.
 * - The moment scrolling starts (12px): the pill materializes around
 *   them (crisp expo-out fade — lands on time, never lingers) and
 *   INVERTS against the section beneath:
 *     dark section  → WHITE pill, NAVY (#0c162c) contents
 *     light section → INK (#12131a) pill, WHITE contents
 *   In pill mode the MENU button becomes a mini-pill contrasting with
 *   the shell.
 * - ONE motion value ("mood": 0 first screen · 1 ink pill · 2 white pill)
 *   drives the CONTENTS color crossfades; a separate "fillSel" (1 ink ·
 *   2 white) selects the opaque fill layers and holds through a death.
 *   Both are animated with monotonic, direction-aware tweens (see the
 *   choreography block above) — flash-free on every leg of the cycle
 *   (free → pill → free → pill), frame-rate independent by construction.
 * - Hide/show is hair-trigger (client request): a 2px/frame down-drift
 *   floats the pill away, the lightest up-flick glides it home — butter
 *   glide spring (low stiffness, high damping): one long smooth settle,
 *   never a bounce.
 * - prefers-reduced-motion: everything snaps, nothing springs.
 *
 * Root wrapper carries `md:hidden`; the PC view lives in desktop.tsx.
 * Scroll state: shared store in state.ts; section theme: theme.ts.
 */
export function HeaderMobile({ pinned = false }: { pinned?: boolean }) {
  // Work log 90 (audit P9): the CTA label is admin-editable (Settings).
  const ctaLabel = useSettings()?.navbarCtaLabel ?? "Contact us";
  const { hidden, scrolled, atTop } = useHeaderState();
  const overLight = useHeaderTheme();
  const reduced = useReducedMotion();
  const pillAlive = scrolled || pinned;
  // 2026-12-12 (320px audit): below 360px the enlarged free-state
  // cluster (logo 1.4×, MENU 1.22×) overflows the h-16 row — the
  // logo's scaled box runs INTO the MENU button ("IntacticMENU",
  // measured 34px overlap at 320). On those tiny widths the free
  // state keeps scale 1, restoring a ~36px logo↔MENU gap. Every
  // other width is untouched: ≥360 keeps the approved 1.4×/1.22×
  // enlargement and the pill state was always scale 1.
  const [tinyFree, setTinyFree] = useState(false);
  useEffect(() => {
    const mql = window.matchMedia("(max-width: 359px)");
    const onChange = () => setTinyFree(mql.matches);
    onChange();
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, []);
  // Anchor links (#capabilities…) only resolve on the home page; from the
  // industry detail pages they navigate home first ("/#capabilities" —
  // the footer's proven at() mapping).
  const pathname = usePathname();
  const at = (href: string) =>
    href.startsWith("#") && pathname !== "/" ? `/${href}` : href;

  // header "mood" — drives the CONTENTS colors (logo, MENU text, dots):
  //   0 = FIRST SCREEN: no shell, plain white cluster over the dark hero
  //       (MENU is bare text + dots — zero pill, client request)
  //   1 = pill over a LIGHT section → INK shell, white contents
  //   2 = pill over a DARK section  → WHITE shell, navy contents
  // Official pages (client request, 2026-12-03): the pill is the SCROLLED
  // pill — INK, white contents, MENU mini-pill white — born at first paint
  // and FROZEN: the canvas is the light #d9eaf3 and NOTHING about the
  // header may change on scroll (no inversion over the navy footer, no
  // hide/show, no free state). Imperative tweens apply to home only.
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

  // Fill selection (`fillSel`): WHICH opaque fill the pill shows —
  //   1 = ink (over a light section) · 2 = white (over a dark section).
  // Home page: follows ONLY the section inversion and HOLDS its value when
  // the pill dies — so the shell, the MENU mini-pill and the dots chip each
  // fade through exactly ONE alpha path (their own layer opacity).
  // Official pages: FROZEN to ink (1) — the light-canvas pill, never white,
  // never inverting over the navy footer (client directive: zero header
  // change on scroll).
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

  // pill shell fill: TWO OPAQUE layers crossfaded by opacity — the fill
  // NEVER interpolates through translucency (client request, 2026-12).
  const inkLayerOpacity = useTransform(fillSel, [1, 2], [1, 0]);
  const whiteLayerOpacity = useTransform(fillSel, [1, 2], [0, 1]);
  // MENU mini-pill + dots chip fills: the SAME two-opaque-layer technique
  // (the old menuBg/chipBg color interpolation passed through
  // semi-transparent gray — the flash on the menu buttons, client report
  // 2026-12-03). Button fill contrasts the shell (white on ink pill,
  // navy on white pill); the chip mirrors the shell's own fill.
  const btnInkLayer = useTransform(fillSel, [1, 2], [1, 0]);
  const btnWhiteLayer = useTransform(fillSel, [1, 2], [0, 1]);
  const chipInkLayer = useTransform(fillSel, [1, 2], [1, 0]);
  const chipWhiteLayer = useTransform(fillSel, [1, 2], [0, 1]);

  // contents colors ride the mood (crossfaded, opaque, never translucent)
  const fg = useTransform(mood, [0, 1, 2], ["#ffffff", "#ffffff", "#0c162c"]);
  const menuFg = useTransform(mood, [0, 1, 2], ["#ffffff", "#12131a", "#ffffff"]);
  const dotBg = useTransform(mood, [0, 1, 2], ["#ffffff", "#ffffff", "#0c162c"]);

  const [open, setOpen] = useState(false);
  const [openSection, setOpenSection] = useState<string | null>(null);

  const close = () => {
    setOpen(false);
    setOpenSection(null);
  };

  useEffect(() => {
    if (!open) return;
    // lock scroll WITHOUT layout shift: compensate the scrollbar width
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = "hidden";
    if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`;
    // Audit fix (2026-12-03): Escape closes the menu drawer — the standard
    // keyboard escape hatch for a modal surface.
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setOpenSection(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.body.style.paddingRight = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className="sm:hidden">
      <motion.header
        initial={false}
        animate={{
          y: hidden && !pinned ? "-150%" : "0%",
          opacity: hidden && !pinned ? 0 : 1,
          scale: hidden && !pinned ? 0.97 : 1,
        }}
        transition={reduced ? { duration: 0 } : HIDE_SPRING}
        style={{ willChange: "transform, opacity" }}
        className="fixed inset-x-0 top-0 z-50"
      >
        <div className="px-4 pt-2.5">
          <div className="relative flex h-16 items-center justify-between px-4">
            {/* pill shell — materializes once the page has truly left the
              hero's free zone (past 88px — client request, 2026-12-03: zero
              pill design over the free hero), behind the cluster, then
              inverts against the section beneath. Hairline ring on both
              opaque fills (mirrored from desktop.tsx — one design system,
              both devices; the ring replaces the old flat edge for a more
              finished, corporate look). Birth: crisp expo-out. Death: the
              contents colors LEAD (0.14s) while this fill dissolves with a
              slow start (0.22s ease-in-out) — and because the death fires
              at the 64px free-form line, the shell is guaranteed gone
              before the enlarged free state settles. ONE alpha path: the
              opaque layer set inside is selected by fillSel, which holds
              through the death. */}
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

            {/* logo — client request (2026-12-03): from ANY page and ANY
                scroll position a click must land on the homepage; the
                mark is inline svg + pointer-events-none (see logo.tsx),
                and the link closes right-click / drag / long-press. */}
            <motion.a
              href="/"
              aria-label="Intactic — home"
              onContextMenu={(e) => e.preventDefault()}
              onDragStart={(e) => e.preventDefault()}
              draggable={false}
              style={{ transformOrigin: "left center", WebkitTouchCallout: "none" }}
              initial={false}
              animate={{ scale: atTop && !pinned && !tinyFree ? 1.4 : 1 }}
              transition={{ duration: reduced ? 0 : 0.32, ease: EASE }}
              className="relative z-10 inline-flex select-none"
            >
              <motion.span className="inline-flex" style={{ color: fg }}>
                <Logo className="text-current" />
              </motion.span>
            </motion.a>

            <motion.div
              initial={false}
              animate={{ scale: atTop && !pinned && !tinyFree ? 1.22 : 1 }}
              transition={{ duration: reduced ? 0 : 0.32, ease: EASE }}
              style={{ transformOrigin: "right center" }}
              className="relative z-10 flex items-center gap-3"
            >
              <a
                href="/contact"
                className="bg-orange-brand hidden items-center gap-2 rounded-full px-5 py-2.5 text-[14px] font-bold text-black transition-transform duration-200 hover:scale-[1.03] sm:inline-flex"
              >
                <TrailArrow className="h-2.5 w-[22px]" />
                {ctaLabel}
              </a>
              <motion.button
                onClick={() => setOpen(true)}
                aria-expanded={open}
                aria-label="Open menu"
                whileTap={{ scale: 0.94 }}
                style={{ color: menuFg }}
                className="relative inline-flex items-center gap-2.5 rounded-full py-1.5 pl-4 pr-1.5 text-xs font-semibold tracking-wide transition-transform duration-200 hover:scale-[1.03]"
              >
                {/* MENU mini-pill fill — TWO OPAQUE layers (white on the ink
                    pill, navy on the white pill) selected by fillSel; the
                    set fades with the shell's own birth/death curve. The old
                    interpolated backgroundColor passed through translucent
                    gray — THE flash on the menu buttons (client report,
                    2026-12-03). Text and dots sit above (relative). */}
                <motion.span
                  aria-hidden="true"
                  initial={false}
                  animate={{ opacity: pillAlive ? 1 : 0 }}
                  transition={
                    reduced
                      ? { duration: 0 }
                      : pillAlive
                        ? SHELL_BIRTH
                        : SHELL_DEATH
                  }
                  className="absolute inset-0 rounded-full"
                >
                  <motion.span
                    style={{ opacity: btnInkLayer }}
                    className="absolute inset-0 rounded-full bg-white"
                  />
                  <motion.span
                    style={{ opacity: btnWhiteLayer }}
                    className="absolute inset-0 rounded-full bg-[#0c162c]"
                  />
                </motion.span>
                <span className="relative">MENU</span>
                {/* mini-dots chip — same treatment: opaque fill set (ink
                    chip on the ink pill, white chip on the white pill),
                    fading with the shell; bare white dots on the first
                    screen */}
                <motion.span className="relative flex h-6 w-9 items-center justify-center rounded-full">
                  <motion.span
                    aria-hidden="true"
                    initial={false}
                    animate={{ opacity: pillAlive ? 1 : 0 }}
                    transition={
                      reduced
                        ? { duration: 0 }
                        : pillAlive
                          ? SHELL_BIRTH
                          : SHELL_DEATH
                    }
                    className="absolute inset-0 rounded-full"
                  >
                    <motion.span
                      style={{ opacity: chipInkLayer }}
                      className="absolute inset-0 rounded-full bg-[#12131a]"
                    />
                    <motion.span
                      style={{ opacity: chipWhiteLayer }}
                      className="absolute inset-0 rounded-full bg-white"
                    />
                  </motion.span>
                  <motion.span
                    className="relative h-1 w-1 rounded-full"
                    style={{ backgroundColor: dotBg }}
                  />
                  <motion.span
                    className="relative ml-1 h-1 w-1 rounded-full"
                    style={{ backgroundColor: dotBg }}
                  />
                </motion.span>
              </motion.button>
            </motion.div>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            key="menu"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12, transition: { duration: 0.28, ease: [0.4, 0, 0.2, 1] } }}
            transition={{ duration: 0.28, ease: EASE }}
            style={{ transformOrigin: "50% 0%", willChange: "transform, opacity" }}
            className="fixed inset-0 z-[60] flex flex-col bg-[#d9eaf3]"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
          >
            {/* overlay top bar — mirrors the floating pill's inset */}
            <div className="px-4 pt-2.5">
              <div className="flex h-16 items-center justify-between px-4">
                <LogoLink onClick={close}>
                  <Logo tone="dark" />
                </LogoLink>
                <button
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  className="inline-flex items-center gap-2.5 rounded-full bg-white py-1.5 pl-4 pr-1.5 text-xs font-semibold tracking-wide text-ink transition-transform duration-200 hover:scale-[1.03]"
                >
                  CLOSE
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-ink">
                    <svg viewBox="0 0 12 12" className="h-3 w-3 text-white">
                      <path
                        d="M2 2 L10 10 M10 2 L2 10"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                </button>
              </div>
            </div>

            {/* scrollable body */}
            <div className="relative w-full flex-1 overflow-y-auto overscroll-contain">
              <div className="mx-auto flex min-h-full w-full flex-col px-5 pb-8 pt-2">
                <div className="my-auto flex w-full flex-col">
                  <nav aria-label="Primary">
                    <ul className="flex flex-col">
                      {NAV_LINKS.map((link, i) => {
                        const isOpen = openSection === link.label;
                        return (
                          <motion.li
                            key={link.label}
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                              delay: 0.04 + i * 0.02,
                              duration: 0.28,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            className="dot-rule-dark last:border-0"
                          >
                            <div className="flex items-center justify-between gap-4 py-[1.1rem]">
                              <a
                                href={at(link.href)}
                                onClick={close}
                                className="font-heading flex-1 text-[1.5rem] font-medium leading-tight text-ink transition-all duration-200 hover:text-orange-brand active:opacity-70 sm:text-3xl"
                              >
                                {link.label}
                              </a>
                              {/* accordion chevron only for sections that
                                  actually have children — Home is a plain
                                  row (nav-data.ts, client request). */}
                              {link.children.length > 0 && (
                                <button
                                  onClick={() =>
                                    setOpenSection(isOpen ? null : link.label)
                                  }
                                  aria-expanded={isOpen}
                                  aria-label={`Toggle ${link.label} submenu`}
                                  className={cn(
                                    "flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-200 active:scale-95",
                                    isOpen
                                      ? "border-ink/70 text-ink"
                                      : "border-ink/25 text-ink/60 hover:border-ink hover:text-ink"
                                  )}
                                >
                                  <motion.span
                                    animate={{ rotate: isOpen ? 180 : 0 }}
                                    transition={{ duration: 0.35, ease: EASE }}
                                    className="flex"
                                  >
                                    <ChevronDown className="h-[17px] w-[17px]" />
                                  </motion.span>
                                </button>
                              )}
                            </div>

                            {/* submenu — the brand design white icon card: eyebrow,
                                [pictogram] Title → + tagline rows, hairlines.
                                Smooth height reveal, one open at a time. */}
                            <AnimatePresence initial={false}>
                              {isOpen && link.children.length > 0 && (
                                <motion.ul
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: "auto", opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  transition={{ duration: 0.28, ease: EASE }}
                                  className="overflow-hidden"
                                >
                                  <li className="mb-5">
                                    <div className="rounded-2xl bg-white p-2 shadow-[0_28px_70px_-30px_rgba(12,22,44,0.28)]">
                                      <p className="px-4 pb-1 pt-3 text-[10px] uppercase tracking-[0.2em] text-ink/45">
                                        {link.note}
                                      </p>
                                      {link.children.map((child) => {
                                        const Icon =
                                          MENU_ICONS[child.icon] ?? PixelGrid;
                                        return (
                                          <a
                                            key={child.label}
                                            href={child.href ?? at(link.href)}
                                            onClick={close}
                                            className="group/item flex items-start gap-4 rounded-xl border-b border-ink/[0.07] px-3 py-3 transition-colors last:border-0 hover:bg-ink/[0.04]"
                                          >
                                            <span className="mt-0.5 shrink-0 text-ink/40 transition-colors duration-200 group-hover/item:text-orange-brand">
                                              <Icon className="h-5 w-5" />
                                            </span>
                                            <span className="min-w-0 flex-1">
                                              <span className="flex items-center gap-2.5 text-[15px] font-medium text-ink">
                                                {child.label}
                                                <TrailArrow className="h-2.5 w-[20px] shrink-0 text-ink/35 transition-colors duration-200 group-hover/item:text-orange-brand" />
                                              </span>
                                              <span className="mt-1 block text-[13px] leading-snug text-ink/55">
                                                {child.tagline}
                                              </span>
                                            </span>
                                          </a>
                                        );
                                      })}
                                    </div>
                                  </li>
                                </motion.ul>
                              )}
                            </AnimatePresence>
                          </motion.li>
                        );
                      })}
                    </ul>
                  </nav>

                  {/* menu footer (client request, 2026-12-03 — screenshot
                      marked): the New-business / Globally-based contact
                      block AND the clock are REMOVED. One corporate action
                      remains: the full-width gradient CTA, anchored with a
                      hairline so the nav reads as its own quiet group. */}
                  <div className="mt-10 border-t border-ink/10 pt-8">
                    <a
                      href="/contact"
                      onClick={close}
                      className="bg-orange-brand inline-flex w-full items-center justify-center gap-2.5 rounded-full px-5 py-4 text-[16px] font-bold text-black transition-transform duration-200 hover:scale-[1.02] active:scale-[0.99]"
                    >
                      <TrailArrow className="h-3 w-[24px]" />
                      {ctaLabel}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
