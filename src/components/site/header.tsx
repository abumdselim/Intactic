"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Logo, LogoMark } from "./logo";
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
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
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
        <div className="mx-auto flex h-[72px] max-w-[1400px] items-center justify-between px-5 md:px-10">
          <a href="#top" aria-label="Intactic — home">
            <Logo />
          </a>

          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="bg-gradient-brand hidden items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-white transition-transform duration-200 hover:scale-[1.03] sm:inline-flex"
            >
              <TriArrow />
              Contact us
            </a>
            <button
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-label="Open menu"
              className="inline-flex items-center gap-3 rounded-full bg-white py-2.5 pl-5 pr-2.5 text-sm font-semibold tracking-wide text-ink transition-transform duration-200 hover:scale-[1.03]"
            >
              MENU
              <span className="flex h-7 w-10 items-center justify-center rounded-full bg-ink">
                <span className="h-1.5 w-1.5 rounded-full bg-white" />
                <span className="ml-1 h-1.5 w-1.5 rounded-full bg-white" />
              </span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            key="menu"
            initial={{ opacity: 0, y: -24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.35, ease: [0.32, 0.72, 0, 1] }}
            className="fixed inset-0 z-[60] flex flex-col bg-navy-deep"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
          >
            <div className="noise-overlay" />
            <div className="relative mx-auto flex h-[72px] w-full max-w-[1400px] items-center justify-between px-5 md:px-10">
              <Logo />
              <div className="flex items-center gap-3">
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="bg-gradient-brand hidden items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-white sm:inline-flex"
                >
                  <TriArrow />
                  Contact us
                </a>
                <button
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  className="inline-flex items-center gap-3 rounded-full bg-white py-2.5 pl-5 pr-2.5 text-sm font-semibold tracking-wide text-ink"
                >
                  CLOSE
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-ink">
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

            <div className="relative mx-auto grid w-full max-w-[1400px] flex-1 content-center gap-10 px-5 py-10 md:grid-cols-[1.2fr_1fr] md:px-10">
              <nav aria-label="Primary">
                <ul className="flex flex-col">
                  {NAV_LINKS.map((link, i) => (
                    <motion.li
                      key={link.label}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.08 + i * 0.05, duration: 0.4 }}
                      className="dot-rule last:border-0"
                    >
                      <a
                        href={link.href}
                        onClick={() => setOpen(false)}
                        className="group flex items-center justify-between py-4"
                      >
                        <span className="font-heading text-3xl font-medium text-white transition-colors group-hover:text-amber-brand md:text-5xl">
                          {link.label}
                        </span>
                        <span className="hidden items-center gap-4 md:flex">
                          <span className="text-xs uppercase tracking-[0.18em] text-white/40">
                            {link.note}
                          </span>
                          <ArrowUpRight className="h-6 w-6 text-white/30 transition-all group-hover:translate-x-1 group-hover:text-amber-brand" />
                        </span>
                      </a>
                    </motion.li>
                  ))}
                </ul>
              </nav>

              <div className="flex flex-col justify-end gap-6 self-center border-t border-white/10 pt-8 md:border-l md:border-t-0 md:pl-12 md:pt-0">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-white/40">
                    New business
                  </p>
                  <a
                    href="mailto:hello@intactic.com"
                    className="font-heading mt-2 block text-xl text-white hover:text-amber-brand"
                  >
                    hello@intactic.com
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
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export function TriArrow({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 12"
      fill="none"
      aria-hidden="true"
      className={cn("h-3 w-7", className)}
    >
      <path
        d="M1 6h9M7 2l5 4-5 4M14 6h9M20 2l5 4-5 4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export { ArrowRight };
