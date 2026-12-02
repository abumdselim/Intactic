"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Logo } from "./logo";
import { ArrowDiag, TrailArrow } from "./icons";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Capabilities", href: "#capabilities", note: "What we do" },
  { label: "Services", href: "#services", note: "Design & engineering" },
  { label: "Products", href: "#products", note: "Our own software" },
  { label: "Tech Stack", href: "#stack", note: "How we build" },
  { label: "Case Studies", href: "#work", note: "Client outcomes" },
  { label: "Insights", href: "#blog", note: "Notes from the team" },
];

function Clock() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const update = () =>
      setTime(
        new Date().toLocaleTimeString("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <span
      className="tabular-clock hidden text-[11px] uppercase tracking-[0.18em] text-white/50 md:inline-block"
      suppressHydrationWarning
    >
      [ {time ?? "--:--:--"} ]
    </span>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          scrolled
            ? "border-b border-white/10 bg-navy-deep/80 backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        )}
      >
        <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-5 sm:h-[68px] md:h-[72px] md:px-10">
          <a href="#top" aria-label="Intactic — home">
            <Logo />
          </a>

          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="bg-gradient-brand hidden items-center gap-2 rounded-full px-4 py-2 text-[13px] font-medium text-white transition-transform duration-200 hover:scale-[1.03] sm:inline-flex md:px-5 md:py-2.5 md:text-sm"
            >
              <TrailArrow className="h-2.5 w-[22px] md:h-3 md:w-[26px]" />
              Contact us
            </a>
            <button
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-label="Open menu"
              className="inline-flex items-center gap-2.5 rounded-full bg-white py-1.5 pl-4 pr-1.5 text-xs font-semibold tracking-wide text-ink transition-transform duration-200 hover:scale-[1.03] md:gap-3 md:py-2 md:pl-5 md:pr-2 md:text-sm"
            >
              MENU
              <span className="flex h-6 w-9 items-center justify-center rounded-full bg-ink md:h-7 md:w-10">
                <span className="h-1 w-1 rounded-full bg-white md:h-1.5 md:w-1.5" />
                <span className="ml-1 h-1 w-1 rounded-full bg-white md:ml-1.5 md:h-1.5 md:w-1.5" />
              </span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            key="menu"
            initial={{ opacity: 0, y: -8, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.995 }}
            transition={{
              duration: 0.45,
              ease: [0.32, 0.72, 0, 1],
            }}
            style={{ transformOrigin: "50% 0%", willChange: "transform, opacity" }}
            className="fixed inset-0 z-[60] flex flex-col bg-navy-deep"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
          >
            <div className="noise-overlay" />
            <div className="relative mx-auto flex h-16 w-full max-w-[1400px] items-center justify-between px-5 sm:h-[68px] md:h-[72px] md:px-10">
              <Logo />
              <div className="flex items-center gap-3">
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="bg-gradient-brand hidden items-center gap-2 rounded-full px-4 py-2 text-[13px] font-medium text-white sm:inline-flex md:px-5 md:py-2.5 md:text-sm"
                >
                  <TrailArrow className="h-2.5 w-[22px] md:h-3 md:w-[26px]" />
                  Contact us
                </a>
                <button
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  className="inline-flex items-center gap-2.5 rounded-full bg-white py-1.5 pl-4 pr-1.5 text-xs font-semibold tracking-wide text-ink md:gap-3 md:py-2 md:pl-5 md:pr-2 md:text-sm"
                >
                  CLOSE
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-ink md:h-7 md:w-7">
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

            <div className="relative w-full flex-1 overflow-y-auto overscroll-contain">
            <div className="mx-auto flex min-h-full w-full max-w-[1400px] flex-col px-5 pb-8 pt-4 md:grid md:grid-cols-[1.2fr_1fr] md:gap-10 md:px-10 md:py-10">
              <div className="my-auto flex w-full flex-col md:contents">
              <nav aria-label="Primary">
                <ul className="flex flex-col">
                  {NAV_LINKS.map((link, i) => (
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
                      <a
                        href={link.href}
                        onClick={() => setOpen(false)}
                        className="group flex items-center justify-between py-3 md:py-4"
                      >
                        <span className="font-heading text-[1.45rem] font-medium text-white transition-colors group-hover:text-amber-brand sm:text-3xl md:text-5xl">
                          {link.label}
                        </span>
                        <span className="hidden items-center gap-4 md:flex">
                          <span className="text-xs uppercase tracking-[0.18em] text-white/40">
                            {link.note}
                          </span>
                          <ArrowDiag className="h-6 w-6 text-white/30 transition-all group-hover:translate-x-1 group-hover:translate-y-[-2px] group-hover:text-amber-brand" />
                        </span>
                      </a>
                    </motion.li>
                  ))}
                </ul>
              </nav>

              <div className="mt-8 flex flex-col gap-5 border-t border-white/10 pt-6 md:mt-0 md:gap-6 md:self-center md:border-l md:border-t-0 md:pl-12 md:pt-0">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-white/40">
                    New business
                  </p>
                  <a
                    href="mailto:hello@intactic.net"
                    className="font-heading mt-2 block text-xl text-white hover:text-amber-brand"
                  >
                    hello@intactic.net
                  </a>
                  <a
                    href="tel:+8809678791213"
                    className="tabular-clock mt-1.5 block text-sm text-white/70 transition-colors hover:text-amber-brand"
                  >
                    +880 9678 791213
                  </a>
                  <a
                    href="tel:+8801410177888"
                    className="tabular-clock mt-1 block text-sm text-white/70 transition-colors hover:text-amber-brand"
                  >
                    +880 1410 177888
                  </a>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-white/40">
                    Globally based
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">
                    Dhaka · Singapore · Remote-first,
                    <br />
                    working across time zones.
                  </p>
                </div>
                <Clock />
              </div>
              </div>
            </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

