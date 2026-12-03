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
import { ChevronDown, TrailArrow } from "../icons";
import { cn } from "@/lib/utils";
import { CONTACT, NAV_LINKS } from "./nav-data";
import { Clock } from "./clock";
import { useHeaderState } from "./state";
import { useHeaderTheme } from "./theme";

const EASE = [0.32, 0.72, 0, 1] as const;
/** butter glide (client request: "even smoother"): low stiffness + high
    damping + real mass — the pill DRIFTS out and FLOATS home in one long
    settle, never a bounce. Same character as the desktop header. */
const HIDE_SPRING = { type: "spring", stiffness: 240, damping: 27, mass: 0.8 } as const;
/** pill birth: soft, slightly softer than the hide — it *eases in* */
const SHELL_SPRING = { type: "spring", stiffness: 260, damping: 26, mass: 0.9 } as const;

/**
 * Mobile header — the adaptive pill (client request, 2026-12):
 *
 * - FIRST SCREEN: absolutely NO pill — not even the MENU button. The
 *   enlarged logo + plain white MENU cluster floats free over the hero.
 * - The moment scrolling starts (12px): the pill materializes around
 *   them (soft spring birth) and INVERTS against the section beneath:
 *     dark section  → WHITE pill, NAVY (#0c162c) contents
 *     light section → INK (#12131a) pill, WHITE contents
 *   In pill mode the MENU button becomes a mini-pill contrasting with
 *   the shell.
 * - ONE spring value ("mood": 0 first screen · 1 ink pill · 2 white pill)
 *   drives EVERY color crossfade — physics-based, frame-rate independent.
 * - Hide/show is hair-trigger (client request): a 2px/frame down-drift
 *   floats the pill away, the lightest up-flick glides it home — butter
 *   glide spring (low stiffness, high damping): one long smooth settle,
 *   never a bounce.
 * - prefers-reduced-motion: everything snaps, nothing springs.
 *
 * Root wrapper carries `md:hidden`; the PC view lives in desktop.tsx.
 * Scroll state: shared store in state.ts; section theme: theme.ts.
 */
export function HeaderMobile() {
  const { hidden, scrolled, atTop } = useHeaderState();
  const overLight = useHeaderTheme();
  const reduced = useReducedMotion();

  // header "mood" — one spring drives EVERY color:
  //   0 = FIRST SCREEN: no shell, plain white cluster over the dark hero
  //       (MENU is bare text + dots — zero pill, client request)
  //   1 = pill over a LIGHT section → INK shell, white contents
  //   2 = pill over a DARK section  → WHITE shell, navy contents
  const moodTarget = !scrolled ? 0 : overLight ? 1 : 2;
  const moodSource = useMotionValue(moodTarget);
  useEffect(() => {
    moodSource.set(moodTarget);
  }, [moodTarget, moodSource]);
  const mood = useSpring(moodSource, {
    stiffness: 190,
    damping: 26,
    restDelta: 0.001,
  });

  // pill shell + contents crossfade, all from the single mood spring
  const pillBg = useTransform(mood, [0, 1, 2], [
    "rgba(18,19,26,0)",
    "#12131a",
    "#ffffff",
  ]);
  const fg = useTransform(mood, [0, 1, 2], ["#ffffff", "#ffffff", "#0c162c"]);
  const menuBg = useTransform(mood, [0, 1, 2], [
    "rgba(255,255,255,0)",
    "#ffffff",
    "#0c162c",
  ]);
  const menuFg = useTransform(mood, [0, 1, 2], ["#ffffff", "#12131a", "#ffffff"]);
  // mini-dots chip + dots: transparent chip / white dots on the first
  // screen; inside the pill the chip contrasts with the button fill
  const chipBg = useTransform(mood, [0, 1, 2], [
    "rgba(255,255,255,0)",
    "#12131a",
    "#ffffff",
  ]);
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
    return () => {
      document.body.style.overflow = "";
      document.body.style.paddingRight = "";
    };
  }, [open]);

  return (
    <div className="md:hidden">
      <motion.header
        initial={false}
        animate={{
          y: hidden ? "-150%" : "0%",
          opacity: hidden ? 0 : 1,
          scale: hidden ? 0.97 : 1,
        }}
        transition={reduced ? { duration: 0 } : HIDE_SPRING}
        style={{ willChange: "transform, opacity" }}
        className="fixed inset-x-0 top-0 z-50"
      >
        <div className="px-4 pt-2.5">
          <div className="relative flex h-16 items-center justify-between px-4">
            {/* pill shell — materializes the moment scrolling starts (12px),
                behind the cluster, then inverts against the section beneath */}
            <motion.div
              aria-hidden="true"
              initial={false}
              animate={{
                opacity: scrolled ? 1 : 0,
                scale: scrolled ? 1 : 0.94,
              }}
              transition={reduced ? { duration: 0 } : SHELL_SPRING}
              style={{ backgroundColor: pillBg, willChange: "transform, opacity" }}
              className="absolute inset-0 rounded-full"
            />

            <motion.a
              href="#top"
              aria-label="Intactic — home"
              initial={false}
              animate={{ scale: atTop ? 1.4 : 1 }}
              transition={{ duration: reduced ? 0 : 0.45, ease: EASE }}
              style={{ transformOrigin: "left center" }}
              className="relative z-10 inline-flex"
            >
              <motion.span className="inline-flex" style={{ color: fg }}>
                <Logo className="text-current" />
              </motion.span>
            </motion.a>

            <motion.div
              initial={false}
              animate={{ scale: atTop ? 1.22 : 1 }}
              transition={{ duration: reduced ? 0 : 0.45, ease: EASE }}
              style={{ transformOrigin: "right center" }}
              className="relative z-10 flex items-center gap-3"
            >
              <a
                href="#contact"
                className="bg-gradient-brand hidden items-center gap-2 rounded-full px-4 py-2 text-[13px] font-medium text-white transition-transform duration-200 hover:scale-[1.03] sm:inline-flex"
              >
                <TrailArrow className="h-2.5 w-[22px]" />
                Contact us
              </a>
              <motion.button
                onClick={() => setOpen(true)}
                aria-expanded={open}
                aria-label="Open menu"
                whileTap={{ scale: 0.94 }}
                style={{ backgroundColor: menuBg, color: menuFg }}
                className="inline-flex items-center gap-2.5 rounded-full py-1.5 pl-4 pr-1.5 text-xs font-semibold tracking-wide transition-transform duration-200 hover:scale-[1.03]"
              >
                MENU
                {/* mini-dots chip — solid only in pill mode; on the first
                    screen its bg is fully transparent → bare white dots */}
                <motion.span
                  className="flex h-6 w-9 items-center justify-center rounded-full"
                  style={{ backgroundColor: chipBg }}
                >
                  <motion.span
                    className="h-1 w-1 rounded-full"
                    style={{ backgroundColor: dotBg }}
                  />
                  <motion.span
                    className="ml-1 h-1 w-1 rounded-full"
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
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16, transition: { duration: 0.42, ease: [0.4, 0, 0.2, 1] } }}
            transition={{ duration: 0.45, ease: EASE }}
            style={{ transformOrigin: "50% 0%", willChange: "transform, opacity" }}
            className="fixed inset-0 z-[60] flex flex-col bg-navy-deep"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
          >
            <div className="noise-overlay" />

            {/* overlay top bar — mirrors the floating pill's inset */}
            <div className="px-4 pt-2.5">
              <div className="flex h-16 items-center justify-between px-4">
                <Logo />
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
                              delay: 0.1 + i * 0.04,
                              duration: 0.45,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            className="dot-rule last:border-0"
                          >
                            <div className="flex items-center justify-between gap-4 py-3.5">
                              <a
                                href={link.href}
                                onClick={close}
                                className="font-heading flex-1 text-[1.4rem] font-medium text-white transition-colors hover:text-amber-brand sm:text-3xl"
                              >
                                {link.label}
                              </a>
                              <button
                                onClick={() =>
                                  setOpenSection(isOpen ? null : link.label)
                                }
                                aria-expanded={isOpen}
                                aria-label={`Toggle ${link.label} submenu`}
                                className={cn(
                                  "flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-colors duration-200",
                                  isOpen
                                    ? "border-amber-brand/60 text-amber-brand"
                                    : "border-white/15 text-white/60 hover:border-amber-brand hover:text-amber-brand"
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
                            </div>

                            {/* submenu — smooth height reveal, one open at a time */}
                            <AnimatePresence initial={false}>
                              {isOpen && (
                                <motion.ul
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: "auto", opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  transition={{ duration: 0.38, ease: EASE }}
                                  className="overflow-hidden"
                                >
                                  <li className="flex flex-col pb-4 pl-1">
                                    {link.children.map((child) => (
                                      <a
                                        key={child}
                                        href={link.href}
                                        onClick={close}
                                        className="group flex items-center gap-3 py-2 text-[15px] text-white/60 transition-colors hover:text-amber-brand"
                                      >
                                        <span className="h-1 w-1 rounded-[2px] bg-white/30 transition-colors group-hover:bg-amber-brand" />
                                        {child}
                                      </a>
                                    ))}
                                  </li>
                                </motion.ul>
                              )}
                            </AnimatePresence>
                          </motion.li>
                        );
                      })}
                    </ul>
                  </nav>

                  {/* contact block */}
                  <div className="mt-8 flex flex-col gap-5 border-t border-white/10 pt-6">
                    <div>
                      <p className="text-xs uppercase tracking-[0.2em] text-white/40">
                        New business
                      </p>
                      <a
                        href={`mailto:${CONTACT.email}`}
                        className="font-heading mt-2 block text-xl text-white hover:text-amber-brand"
                      >
                        {CONTACT.email}
                      </a>
                      <a
                        href={CONTACT.phonePrimaryHref}
                        className="tabular-clock mt-1.5 block text-sm text-white/70 transition-colors hover:text-amber-brand"
                      >
                        {CONTACT.phonePrimary}
                      </a>
                      <a
                        href={CONTACT.phoneSecondaryHref}
                        className="tabular-clock mt-1 block text-sm text-white/70 transition-colors hover:text-amber-brand"
                      >
                        {CONTACT.phoneSecondary}
                      </a>
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-[0.2em] text-white/40">
                        Globally based
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-white/70">
                        {CONTACT.locations} · Remote-first,
                        <br />
                        working across time zones.
                      </p>
                    </div>
                    <a
                      href="#contact"
                      onClick={close}
                      className="bg-gradient-brand inline-flex items-center justify-center gap-2.5 rounded-full px-5 py-3.5 text-sm font-medium text-white transition-transform duration-200 hover:scale-[1.02]"
                    >
                      <TrailArrow className="h-3 w-[24px]" />
                      Contact us
                    </a>
                    <Clock />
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
