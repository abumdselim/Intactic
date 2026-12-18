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
 *   (state.ts) + buttery hide spring with opacity/scale fade.
 *
 * ── Mega menu (client request, 2026-12-08: "PC ভিউতে হেডারের লিংকের
 *    ড্রপডাউন reference design-এর মতো ফাংশনালিটি নিয়ে উন্নত করতে
 *    হবে — আমাদের pill হেডারের ডীজাইনের সাথে সামঞ্জস্য রেখে") ──
 * The old right-aligned 380px card grew into a FULL-WIDTH mega panel —
 * the reference site's mega-menu functionality rebuilt in the site's own
 * design language (white the brand design surface, hairlines, icon discs, navy
 * evidence card):
 *
 *   ┌ left rail ───────┬ link rows ────────────┬ featured card ┐
 *   │ eyebrow          │ [disc] Title  →       │ navy #0c162c  │
 *   │ menu title       │        tagline        │ eyebrow/title │
 *   │ intro paragraph  │ [disc] Title  →       │ + tagline +   │
 *   │ …                │        tagline        │ TrailArrow    │
 *   │ Explore … →      │ [disc] Title  →       │ (whole card   │
 *   │                  │        tagline        │  is a link)   │
 *   └──────────────────┴───────────────────────┴───────────────┘
 *
 * Behavior (the reference's interaction model, client doctrine layered
 * on top):
 * - OPENS INSTANTLY on hover/focus (zero perceived latency — the same
 *   doctrine as the pill itself; no open delay).
 * - SWITCHING top items never closes the panel: the shell stays mounted
 *   and only the CONTENT swaps (keyed, 0.2s rise-in) — moving across the
 *   nav reads as one continuous surface, exactly like the reference.
 * - CLOSES on: Escape · click on the page veil · pointer leaving the
 *   header band (140ms grace so diagonal mouse paths survive) · any
 *   scroll (a menu glued to a scrolling page is a bug, not a feature).
 * - PAGE VEIL: a fixed navy dim (z-40, BELOW the z-50 header) fades in
 *   behind the panel so the page recedes and the panel floats — the
 *   header (pill, nav, CTA) stays fully interactive above it. The veil
 *   lives OUTSIDE the header element: position:fixed inside a
 *   transformed (motion) ancestor would resolve against the header box,
 *   not the viewport.
 * - Panel width = the pill's own container (max-w-[1400px], same px
 *   rhythm) — it reads as the pill birthing a panel, not a foreign
 *   overlay. Constant content height (min-h) so switching between
 *   3-row and 4-row menus never jumps.
 * - BIRTH FROM THE PILL (client request, 2026-12-08: "ডিজাইনটা এমন হবে
 *   যেন লিংকে হোভার গেলে ডিটেইল প্যানেলটা পিলের ভেতর থেকে বের হচ্ছে —
 *   খুবই স্মুথ ফ্লোতে"): the panel no longer slides up from below — it
 *   UNFOLDS out of the pill itself. A clip-path mask starts as a
 *   pill-shaped sliver the size of the header bar itself (full card
 *   width, ~16% tall, round 999px — the pill's own silhouette, tucked
 *   1.5% under the pill's bottom edge to bridge the 6px air gap) and
 *   expands on the header's butter glide to the full panel (the end
 *   state's insets sit NEGATIVE so the card's soft shadow stays fully
 *   painted once the mask settles — a 0%-inset clip would amputate it
 *   forever). Content stays undistorted — the mask reveals, it never
 *   squashes. Exit runs the same path in reverse (ease-in), so the
 *   panel visibly retracts back INTO the pill. Reduced motion snaps.
 * - Childless entries (Home) hover to an underline only — no panel.
 * - CHEVRON AFFORDANCE (client request, 2026-12-08: "যেসব লিংক থেকে এই
 *   ভাবে কার্ড বের হয়ে দেখাবে সেগুলোর পাশে একটা এরো দেয়া যায়"): every
 *   preview-bearing trigger carries a thin ChevronDown after the label
 *   — the same glyph the mobile drawer's accordions already use, at
 *   10px PC / 8px compact, 60% opacity so it stays subordinate to the
 *   label. It rides the link's color crossfade (stroke: currentColor)
 *   and rotates 180° while that menu is open — pointing down at rest,
 *   up when its panel is out.
 * - a11y: triggers carry aria-haspopup/aria-expanded, the panel is a
 *   labelled region, Escape always closes, focus opens (keyboard users
 *   tab into the rows), and everything snaps under reduced motion.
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
  // Work log 90 (audit P9): the CTA label is admin-editable (Settings).
  const ctaLabel = useSettings()?.navbarCtaLabel ?? "Contact us";

  const activeLink = NAV_LINKS.find((l) => l.label === active) ?? null;
  const pillAlive = scrolled || pinned;

  /* ── Compact-tier synthetic menu (640–1023px) ──
     Below 1024 the full label row + logo + CTA physically cannot share
     the pill (audit 2026-12-03), so the compact tier swaps the whole
     link row for ONE "Menu" trigger — the reference design pattern the
     client pointed at. The trigger opens the SAME mega panel (same
     birth-from-pill mask, same veil, same anatomy) with every
     top-level section as a row: a synthetic NavLinks-shaped entry built
     right here so the panel body needs zero special cases. */
  const MENU_PARENT_ICONS: Record<string, string> = {
    Home: "home",
    Services: "web",
    Products: "grid",
    "Case Studies": "trend",
    Insights: "doc",
  };
  // "Capabilities" is retired from the menus (client-marked screenshot,
  // 2026-12-08) — the Menu panel's featured card falls back to the
  // Services entry's (the panel keeps its evidence card).
  const servicesMenu = NAV_LINKS.find((l) => l.label === "Services");
  const menuLink =
    active === "Menu"
      ? {
          label: "Menu",
          note: "The whole map",
          intro:
            "Every section of Intactic on one surface — strategy, design, engineering, our own products and the teams behind them.",
          href: "/",
          children: NAV_LINKS.map((l) => ({
            label: l.label,
            tagline: l.note,
            icon: MENU_PARENT_ICONS[l.label] ?? "grid",
            href: l.href,
          })),
          featured: servicesMenu?.featured,
        }
      : activeLink;

  /* ── open/close engine ──
     openMenu   — cancels any pending close, then opens instantly.
     scheduleClose — the grace window (140ms): pointer paths that leave
                    the header band for the page close the menu, but a
                    140ms stay of execution absorbs diagonal flicks and
                    veil-edge brushes without a flicker.
     cancelClose — re-entering the header (or hovering another item)
                   revokes the execution. */
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const cancelClose = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };
  const scheduleClose = (delay = 140) => {
    cancelClose();
    closeTimer.current = setTimeout(() => setActive(null), delay);
  };
  const openMenu = (label: string) => {
    cancelClose();
    setActive(label);
  };
  const closeNow = () => {
    cancelClose();
    setActive(null);
  };
  useEffect(() => cancelClose, []);

  // Audit fix (2026-12-03): Escape closes the mega dropdown — the standard
  // keyboard escape hatch for a hover/focus-opened menu (the card only
  // cleared on mouse-leave before, so keyboard users were trapped).
  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeNow();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  // Any scroll closes the mega menu (reference behavior): a full-width
  // panel glued over scrolling content reads as a rendering bug. The
  // header's own hide/show takes over again the moment the menu closes.
  useEffect(() => {
    if (!active) return;
    const onScroll = () => setActive(null);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [active]);

  // Navigating closes — a panel must never survive a route change (the
  // row links close it themselves; this guards back/forward and any
  // programmatic navigation). Reset-during-render (the React-endorsed
  // "adjust state when a prop changes" pattern — no cascading effect).
  const [prevPath, setPrevPath] = useState(pathname);
  if (pathname !== prevPath) {
    setPrevPath(pathname);
    // Plain setActive here (no closeNow — refs must not be touched during
    // render): a pending grace timer firing afterwards would only call
    // setActive(null) again, which is exactly where we already are.
    setActive(null);
  }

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
    <>
      {/* Page veil — the reference site dims the page behind its mega
          menus; here the same idea in the site's own navy. Rendered as a
          SIBLING of the header (z-40 under the header's z-50): inside a
          transformed ancestor, position:fixed would resolve against the
          header's box instead of the viewport. Clicking the veil closes;
          hovering it means the pointer has left the header band, which
          the grace-delayed header mouseleave already handles. */}
      <AnimatePresence>
        {menuLink && menuLink.children.length > 0 && (
          <motion.div
            key="mega-veil"
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={reduced ? { duration: 0 } : { duration: 0.3, ease: "easeOut" }}
            onClick={closeNow}
            className="fixed inset-0 z-40 bg-navy-deep/45"
            style={{ willChange: "opacity" }}
          />
        )}
      </AnimatePresence>

      <motion.header
        initial={false}
        animate={{
          y: hidden && !pinned && !menuLink ? "-140%" : "0%",
          opacity: hidden && !pinned && !menuLink ? 0 : 1,
          scale: hidden && !pinned && !menuLink ? 0.97 : 1,
        }}
        transition={reduced ? { duration: 0 } : HIDE_SPRING}
        style={{ willChange: "transform, opacity" }}
        onMouseEnter={cancelClose}
        onMouseLeave={() => scheduleClose()}
        className="fixed inset-x-0 top-0 z-50 hidden sm:block"
      >
        <div className="px-4 pt-3 lg:px-6 xl:pt-3.5">
          <div className="relative mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-4 px-6 lg:px-8 xl:gap-6">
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
              {/* full link row — ≥1024 only. Below it the compact tier
                  swaps the seven labels for one Menu trigger: seven
                  labels + logo + CTA physically cannot share the pill
                  under 1024px (audit 2026-12-03), and squeezing them
                  into 10px type would break the header's own craft
                  rules. The trigger opens the SAME mega panel — the PC
                  view, with the PC view's preview, on every screen
                  bigger than a phone. */}
              <ul className="hidden items-center lg:flex">
                {NAV_LINKS.map((link) => (
                  <li
                    key={link.label}
                    onMouseEnter={() => openMenu(link.label)}
                  >
                    <motion.a
                      href={at(link.href)}
                      onFocus={() => openMenu(link.label)}
                      style={{ color: fg }}
                      aria-haspopup={link.children.length > 0 || undefined}
                      aria-expanded={
                        link.children.length > 0
                          ? active === link.label
                          : undefined
                      }
                      className="group relative inline-flex items-center whitespace-nowrap px-1.5 py-2.5 text-[12.5px] font-normal xl:px-4 xl:text-sm"
                    >
                      {link.label}
                      {/* preview affordance — the same thin chevron the
                          drawer's accordions use; rotates while the panel
                          is open, rides the pill's color crossfade */}
                      {link.children.length > 0 && (
                        <span
                          aria-hidden="true"
                          className={cn(
                            "ml-1 inline-flex opacity-60 transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] xl:ml-1.5",
                            active === link.label && "rotate-180",
                          )}
                        >
                          <ChevronDown className="h-2 w-2 xl:h-2.5 xl:w-2.5" />
                        </span>
                      )}
                      <span
                        aria-hidden
                        className={cn(
                          "bg-orange-brand absolute inset-x-1.5 bottom-[7px] h-[2px] origin-left rounded-full transition-transform duration-300 xl:inset-x-4",
                          active === link.label ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                        )}
                      />
                    </motion.a>
                  </li>
                ))}
              </ul>

              {/* compact tier (640–1023): the Menu trigger — the pill's
                  own typography and colors, a thin chevron mirroring the
                  full row's affordance, rotating while its panel is out.
                  Hover opens (pointer devices); tap toggles (touch); the
                  panel is the identical mega surface. */}
              <motion.button
                type="button"
                onMouseEnter={() => openMenu("Menu")}
                onFocus={() => openMenu("Menu")}
                onClick={() => (active === "Menu" ? closeNow() : openMenu("Menu"))}
                aria-haspopup="true"
                aria-expanded={active === "Menu"}
                style={{ color: fg }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-sm font-normal lg:hidden"
              >
                Menu
                <span
                  aria-hidden="true"
                  className={cn(
                    "inline-flex opacity-60 transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]",
                    active === "Menu" && "rotate-180",
                  )}
                >
                  <ChevronDown className="h-2.5 w-2.5" />
                </span>
              </motion.button>
            </nav>

            <a
              href="/contact"
              className="bg-orange-brand relative z-10 inline-flex shrink-0 items-center gap-2.5 rounded-full px-5 py-3 text-[14px] font-bold text-black transition-transform duration-200 hover:scale-[1.03] xl:px-6 xl:text-[15px]"
            >
              <TrailArrow className="h-3 w-[26px]" />
              {ctaLabel}
            </a>
          </div>
        </div>

        {/* mega panel — the PILL'S OWN SIZE (client request, 2026-12-08:
            "চবির এইটা পিলের সাইজেই দেখাতে হবে" — the panel must be shown
            at exactly the pill's size): the wrapper carries the pill
            wrapper's own horizontal padding (px-4/lg:px-6) and the inner
            container is the pill's own max-w-[1400px] with NO extra
            padding of its own — so the white card spans EXACTLY the pill
            box at every viewport (before, the card's own px shaved 24px
            off each side and the panel sat visibly inset from the pill
            edges). The SHELL stays mounted while the pointer sweeps
            across the nav (keyed "mega", not by label) and only the
            CONTENT swaps (keyed by label, 0.2s rise-in, no exit) — one
            continuous surface, the reference site's mega behavior. The
            6px air gap below the header is BRIDGED by the wrapper's own
            padding (pt-1.5, not mt-1.5 — audit fix 2026-12-03: with a
            margin the strip belonged to no element and real-mouse paths
            crossed dead space, closing the panel before the pointer
            could land on it; with padding the pointer rides a
            descendant the whole way). */}
        <AnimatePresence>
          {menuLink && menuLink.children.length > 0 && (
            <motion.div
              key="mega-panel"
              initial={{
                clipPath: "inset(-1.5% 0% 84% 0% round 999px)",
                opacity: 0,
              }}
              animate={{
                clipPath: "inset(-8% -8% -25% -8% round 40px)",
                opacity: 1,
              }}
              exit={{
                clipPath: "inset(-1.5% 0% 84% 0% round 999px)",
                opacity: 0,
                transition: reduced
                  ? { duration: 0 }
                  : {
                      clipPath: { duration: 0.3, ease: [0.4, 0, 1, 1] },
                      opacity: { duration: 0.2, ease: "easeIn", delay: 0.05 },
                    },
              }}
              transition={
                reduced
                  ? { duration: 0 }
                  : {
                      clipPath: { duration: 0.45, ease: EASE },
                      opacity: { duration: 0.2, ease: "easeOut" },
                    }
              }
              className="absolute inset-x-0 top-full px-4 pt-1.5 lg:px-6"
              style={{ willChange: "clip-path, opacity" }}
            >
              <div className="mx-auto max-w-[1400px]">
                <div
                  aria-label={`${menuLink.label === "Menu" ? "Site" : menuLink.label} menu`}
                  className="overflow-hidden rounded-[28px] bg-white shadow-[0_50px_120px_-40px_rgba(2,8,20,0.45)] ring-1 ring-ink/[0.06]"
                >
                  <motion.div
                    key={menuLink.label}
                    initial={reduced ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={reduced ? { duration: 0 } : { duration: 0.2, ease: EXPO_OUT }}
                    className="flex min-h-[336px]"
                  >
                    {/* ── left rail: eyebrow + menu title + intro lead +
                        the explore action (the reference's per-menu
                        header column, in the site's own voice).
                        ≥1024 only — the compact tier's narrower panel
                        runs on rows (+ featured from md) alone. ── */}
                    <div className="hidden w-[270px] shrink-0 flex-col border-r border-ink/[0.06] p-7 pr-6 lg:flex">
                      <p className="text-[10px] uppercase tracking-[0.2em] text-ink/45">
                        {menuLink.note}
                      </p>
                      <h3 className="font-heading mt-2 text-[26px] font-semibold leading-[1.15] tracking-tight text-ink">
                        {menuLink.label}
                      </h3>
                      <p className="mt-3 text-[13px] leading-relaxed text-ink/60">
                        {menuLink.intro}
                      </p>
                      <div className="mt-auto pt-5">
                        <a
                          href={
                            menuLink.children[0]?.href
                              ? at(menuLink.children[0].href)
                              : at(menuLink.href)
                          }
                          onClick={closeNow}
                          className="group/explore inline-flex items-center gap-2.5 text-[13px] font-semibold text-ink"
                        >
                          Explore {menuLink.label.toLowerCase()}
                          <TrailArrow className="text-orange-brand h-2.5 w-[20px] transition-transform duration-200 group-hover/explore:translate-x-1" />
                        </a>
                      </div>
                    </div>

                    {/* ── link rows: the the brand design icon-card language the
                        client approved, scaled up. Rows share the panel
                        height (flex-1) so 3-row and 4-row menus render
                        the SAME panel silhouette — no jumping on switch.
                        Icon disc = the footer's hairline-disc language;
                        the icon warms brand-orange on hover. ── */}
                    <div className="flex min-w-0 flex-1 flex-col p-3">
                      {menuLink.children.map((child) => {
                        const Icon = MENU_ICONS[child.icon] ?? PixelGrid;
                        return (
                          <a
                            key={child.label}
                            href={child.href ?? at(menuLink.href)}
                            onClick={closeNow}
                            className="group/item flex flex-1 items-center gap-4 rounded-xl border-b border-ink/[0.06] px-4 transition-colors duration-200 last:border-0 hover:bg-ink/[0.04]"
                          >
                            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-ink/10 bg-ink/[0.03] text-ink/50 transition-colors duration-200 group-hover/item:border-orange-brand/40 group-hover/item:text-orange-brand">
                              <Icon className="h-5 w-5" />
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="flex items-center gap-2.5 text-[15px] font-medium text-ink">
                                {child.label}
                                <TrailArrow className="h-2.5 w-[20px] shrink-0 text-ink/35 opacity-0 transition-all duration-200 group-hover/item:text-orange-brand group-hover/item:opacity-100" />
                              </span>
                              <span className="mt-0.5 block text-[13px] leading-snug text-ink/55">
                                {child.tagline}
                              </span>
                            </span>
                          </a>
                        );
                      })}
                    </div>

                    {/* ── featured card: the reference's featured column
                        (case study / testimonial) rebuilt as the site's
                        own navy evidence card — solid fill, hairline
                        ring, brand-orange trail, zero gradients. ── */}
                    {menuLink.featured && (
                      <div className="hidden w-[300px] shrink-0 p-4 pl-1 md:block">
                        <a
                          href={menuLink.featured.href}
                          onClick={closeNow}
                          className="group/feat flex h-full flex-col rounded-2xl bg-[#0c162c] p-6 text-white ring-1 ring-white/[0.08] transition-colors duration-200 hover:bg-[#0e1a31]"
                        >
                          {(() => {
                            const f = menuLink.featured;
                            if (!f) return null;
                            const FeatIcon =
                              MENU_ICONS[f.icon] ?? PixelGrid;
                            return (
                              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/[0.07] text-white/70 transition-colors duration-200 group-hover/feat:text-orange-brand">
                                <FeatIcon className="h-5 w-5" />
                              </span>
                            );
                          })()}
                          <p className="mt-4 text-[10px] uppercase tracking-[0.2em] text-white/45">
                            {menuLink.featured.eyebrow}
                          </p>
                          <h4 className="font-heading mt-1.5 text-[19px] font-semibold leading-snug text-white">
                            {menuLink.featured.title}
                          </h4>
                          <p className="mt-2 text-[13px] leading-relaxed text-white/60">
                            {menuLink.featured.tagline}
                          </p>
                          <span className="mt-auto inline-flex items-center gap-2.5 pt-5 text-[13px] font-semibold text-white">
                            {menuLink.featured.cta}
                            <TrailArrow className="text-orange-brand h-2.5 w-[20px] transition-transform duration-200 group-hover/feat:translate-x-1" />
                          </span>
                        </a>
                      </div>
                    )}
                  </motion.div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
}
