"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Logo } from "../logo";
import { TrailArrow } from "../icons";
import { cn } from "@/lib/utils";
import { NAV_LINKS } from "./nav-data";
import { useHeaderState } from "./state";

const EASE = [0.32, 0.72, 0, 1] as const;
/** butter: soft spring — slight settle, never a bounce */
const HIDE_SPRING = { type: "spring", stiffness: 300, damping: 34, mass: 0.9 } as const;

/**
 * PC header — floating glass pill, detached from the viewport top (client
 * request: "not glued to the top edge"). The pill floats away with a
 * buttery spring while the user scrolls down and glides back the moment
 * they scroll up. Root carries `hidden md:block`; the mobile view lives in
 * mobile.tsx; scroll state comes from the shared store in state.ts.
 */
export function HeaderDesktop() {
  const { hidden, scrolled } = useHeaderState();
  const [active, setActive] = useState<string | null>(null);

  const activeLink = NAV_LINKS.find((l) => l.label === active) ?? null;

  return (
    <motion.header
      initial={false}
      animate={{ y: hidden && !activeLink ? "-140%" : "0%" }}
      transition={HIDE_SPRING}
      style={{ willChange: "transform" }}
      onMouseLeave={() => setActive(null)}
      className="fixed inset-x-0 top-0 z-50 hidden md:block"
    >
      {/* floating pill — detached from the top edge with real breathing room */}
      <div className="px-4 pt-3 lg:px-6 xl:pt-3.5">
        <div
          className={cn(
            "mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-6 rounded-full border px-6 transition-[background-color,border-color,box-shadow] duration-500 lg:px-8",
            scrolled
              ? "border-white/10 bg-navy-deep/85 shadow-[0_18px_50px_-24px_rgba(2,8,20,0.85)] backdrop-blur-xl"
              : "border-white/10 bg-navy-deep/55 backdrop-blur-md"
          )}
        >
          <a href="#top" aria-label="Intactic — home" className="shrink-0">
            <Logo />
          </a>

          <nav aria-label="Primary">
            <ul className="flex items-center">
              {NAV_LINKS.map((link) => (
                <li key={link.label} onMouseEnter={() => setActive(link.label)}>
                  <a
                    href={link.href}
                    onFocus={() => setActive(link.label)}
                    className={cn(
                      "group relative inline-flex items-center px-4 py-2.5 text-sm font-medium transition-colors duration-200",
                      active === link.label ? "text-white" : "text-white/65 hover:text-white"
                    )}
                  >
                    {link.label}
                    <span
                      aria-hidden
                      className={cn(
                        "bg-gradient-brand absolute inset-x-4 bottom-[7px] h-[2px] origin-left rounded-full transition-transform duration-300",
                        active === link.label ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                      )}
                    />
                  </a>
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
        </div>
      </div>

      {/* mega dropdown — popover card floating below the pill */}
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
