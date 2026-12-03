"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Logo } from "../logo";
import { TrailArrow } from "../icons";
import { cn } from "@/lib/utils";
import { CONTACT, NAV_LINKS } from "./nav-data";
import { Clock } from "./clock";

const EASE = [0.32, 0.72, 0, 1] as const;

/**
 * PC header — corporate-grade: utility top bar, inline nav with
 * gradient-underline hovers, smooth mega dropdowns, gradient CTA.
 * Root carries `hidden md:block`; the mobile view lives in mobile.tsx.
 */
export function HeaderDesktop() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const activeLink = NAV_LINKS.find((l) => l.label === active) ?? null;

  return (
    <header
      onMouseLeave={() => setActive(null)}
      className={cn(
        "fixed inset-x-0 top-0 z-50 hidden transition-[background-color,border-color,backdrop-filter] duration-300 md:block",
        scrolled
          ? "border-b border-white/10 bg-navy-deep/85 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      )}
    >
      {/* utility top bar — contact details collapse away on scroll */}
      <motion.div
        initial={false}
        animate={{ height: scrolled ? 0 : 36, opacity: scrolled ? 0 : 1 }}
        transition={{ duration: 0.35, ease: EASE }}
        className="hidden overflow-hidden lg:block"
      >
        <div className="mx-auto flex h-9 max-w-[1400px] items-center justify-between px-10">
          <div className="flex items-center gap-5 text-[11px] uppercase tracking-[0.16em] text-white/45">
            <a
              href={`mailto:${CONTACT.email}`}
              className="transition-colors duration-200 hover:text-white/85"
            >
              {CONTACT.email}
            </a>
            <span aria-hidden className="h-[3px] w-[3px] rounded-[1px] bg-amber-brand/70" />
            <a
              href={CONTACT.phonePrimaryHref}
              className="tabular-clock transition-colors duration-200 hover:text-white/85"
            >
              {CONTACT.phonePrimary}
            </a>
            <span aria-hidden className="h-[3px] w-[3px] rounded-[1px] bg-amber-brand/70" />
            <span>{CONTACT.locations}</span>
          </div>
          <Clock />
        </div>
      </motion.div>

      {/* main bar — logo / inline nav / CTA */}
      <div className="mx-auto flex h-[72px] max-w-[1400px] items-center justify-between px-10">
        <a href="#top" aria-label="Intactic — home">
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
          className="bg-gradient-brand inline-flex items-center gap-2.5 rounded-full px-5 py-2.5 text-sm font-medium text-white transition-transform duration-200 hover:scale-[1.03]"
        >
          <TrailArrow className="h-3 w-[26px]" />
          Contact us
        </a>
      </div>

      {/* mega dropdown — one panel, right-aligned under the nav */}
      <AnimatePresence>
        {activeLink && (
          <motion.div
            key={activeLink.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.26, ease: EASE }}
            className="absolute inset-x-0 top-full"
          >
            <div className="mx-auto max-w-[1400px] px-10">
              <div className="ml-auto w-fit">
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
    </header>
  );
}
