"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { TrailArrow } from "./icons";
import { cn } from "@/lib/utils";

/**
 * "Frequently asked Questions" — brand-inspired (client request,
 * 2026-12-03), upgraded to the site's own corporate language:
 *   • two-column: the dotted-rule accordion left (the site's own
 *     dot-rule motif happens to BE the brand's divider language — kept,
 *     500-weight questions at the approved body scale), plus/minus
 *     glyph right, one row open at a time, butter height reveal
 *   • right: the navy promo card — brand gradient glow, white mark,
 *     display headline, the white pill CTA (the brand's "Book a free
 *     call" pattern, using the site's own /contact conversion path) and
 *     the "Prefer to email?" fallback
 *   • fully responsive: single column under lg, accordion full width,
 *     promo card stacked beneath
 */

const EASE = [0.32, 0.72, 0, 1] as const;

const FAQS: { q: string; a: string }[] = [
  {
    q: "What does Intactic actually help businesses with?",
    a: "End-to-end digital products. Strategy, UX/UI design, engineering and AI development work as one team — from first sketch through production, launch and long-term support.",
  },
  {
    q: "Can you handle strategy, design and development under one roof?",
    a: "Yes — that is the operating model. Discovery, experience design, engineering and scale-and-support run as one accountable team, so nothing gets lost between disciplines and every decision stays product-led.",
  },
  {
    q: "Can you work with an existing product, or only build from scratch?",
    a: "Both. We regularly audit existing platforms, redesign critical flows, harden architecture and ship new features on live codebases — with zero-disruption release plans.",
  },
  {
    q: "What kinds of digital products does Intactic build?",
    a: "Web platforms, SaaS products, mobile apps, internal tools and AI-powered features. The common thread: production-grade engineering behind interfaces users trust.",
  },
  {
    q: "How does a project with Intactic usually start?",
    a: "With a free discovery call. We listen to your goals, review what exists today and return a clear proposal — scope, timeline, budget — before any commitment is made.",
  },
  {
    q: "How long does a typical engagement take?",
    a: "A focused first release ships in about six weeks. Larger platforms run in steady two-week iterations, each one ending in working software you can put in front of users.",
  },
  {
    q: "Can Intactic integrate AI into an existing product or workflow?",
    a: "Yes. We ship AI features that reach production — not demos: model-backed workflows, data pipelines, copilots and automation, measured against real business outcomes.",
  },
  {
    q: "Can you work alongside our in-house product or engineering team?",
    a: "Yes — embedded or parallel, whichever fits. We plug into your process, review culture and tooling, and document as we go so the work outlives the engagement.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section
      id="faq"
      data-header-theme="light"
      className="relative overflow-hidden bg-[#d9eaf3] text-ink"
    >
      <div className="noise-overlay" />
      <div className="relative mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
        <div className="grid items-start gap-14 md:grid-cols-[1.5fr_1fr] md:gap-14 lg:gap-20">
          {/* accordion column */}
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="font-heading text-4xl font-semibold leading-[1.08] tracking-tight text-ink md:text-6xl"
            >
              Frequently asked{" "}
              <span className="text-ink/45">Questions.</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 max-w-[46ch] leading-relaxed text-ink/60"
            >
              Everything clients ask before we start — straight answers,
              no fine print.
            </motion.p>

            <ul className="mt-10 md:mt-12">
              {FAQS.map((item, i) => {
                const isOpen = open === i;
                return (
                  <motion.li
                    key={item.q}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{
                      delay: Math.min(i * 0.05, 0.3),
                      duration: 0.5,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="dot-rule-dark last:border-0"
                  >
                    <button
                      onClick={() => setOpen(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      className="group flex w-full items-center justify-between gap-6 py-5 text-left md:py-6"
                    >
                      <span
                        className={cn(
                          "font-heading text-[17px] font-medium leading-snug transition-colors duration-200 md:text-lg",
                          isOpen
                            ? "text-ink"
                            : "text-ink/85 group-hover:text-ink"
                        )}
                      >
                        {item.q}
                      </span>
                      {/* plus/minus glyph — rotates 45° from + to ×-quiet */}
                      <span
                        aria-hidden="true"
                        className={cn(
                          "relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300",
                          isOpen
                            ? "border-ink/70 bg-ink text-white"
                            : "border-ink/20 text-ink/60 group-hover:border-ink/50 group-hover:text-ink"
                        )}
                      >
                        <span className="absolute h-[1.5px] w-[13px] rounded-full bg-current" />
                        <span
                          className={cn(
                            "absolute h-[13px] w-[1.5px] rounded-full bg-current transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]",
                            isOpen && "rotate-90"
                          )}
                        />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.32, ease: EASE }}
                          className="overflow-hidden"
                        >
                          <p className="max-w-[62ch] pb-6 pr-10 text-[15px] leading-relaxed text-ink/65">
                            {item.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.li>
                );
              })}
            </ul>
          </div>

          {/* promo card — the brand's conversion card, in the site's own
              brand voice: navy canvas, gradient glow, white pill CTA.
              Marked data-header-theme="dark" (client report,
              2026-12-03): this navy card sits inside the light FAQ
              section, and without the marker the header pill stayed
              ink-dark while floating over it — unreadable. The theme
              engine now treats any dark-marked surface as a dark band. */}
          <motion.aside
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            data-header-theme="dark"
            className="relative overflow-hidden rounded-2xl bg-navy-deep p-7 text-white md:p-8 md:sticky md:top-28"
          >
            {/* brand glow — the hero's aurora, miniaturized */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse 90% 55% at 85% -10%, rgba(43,95,196,0.42), rgba(7,15,32,0) 65%), radial-gradient(ellipse 70% 40% at -10% 110%, rgba(245,165,36,0.16), rgba(7,15,32,0) 60%)",
              }}
            />

            <div className="relative">
              {/* brand mark — the white pinwheel, the card's quiet anchor */}
              <svg viewBox="0 0 682 752" fill="currentColor" aria-hidden="true" className="h-12 w-12 text-white/95">
                <rect x="0" y="67" width="165" height="165" />
                <rect x="429" y="0" width="233" height="233" />
                <rect x="154" y="221" width="287" height="287" />
                <rect x="47" y="497" width="118" height="118" />
                <rect x="427" y="498" width="254" height="254" />
              </svg>

              <h3 className="font-heading mt-7 text-[1.9rem] font-bold leading-[1.12] tracking-tight text-white md:text-[2.1rem]">
                Big challenge?
                <br />
                <span className="font-accent text-orange-brand">Bring it on.</span>
              </h3>

              <p className="mt-4 max-w-[34ch] text-[15px] leading-relaxed text-white/70">
                Tell us where you want to go — we&apos;ll map the shortest
                honest route from here to shipped.
              </p>

              <a
                href="/contact"
                className="mt-8 inline-flex items-center gap-2.5 rounded-full bg-white px-6 py-3 text-[15px] font-semibold text-navy-deep transition-transform duration-200 hover:scale-[1.03] active:scale-[0.99]"
              >
                <TrailArrow className="h-3 w-[24px]" />
                Start a conversation
              </a>

              <div className="mt-8 border-t border-white/10 pt-6">
                <p className="text-[13px] text-white/55">Prefer to email?</p>
                <a
                  href="mailto:hello@intactic.net"
                  className="mt-1 inline-block text-[15px] font-medium text-white transition-colors hover:text-orange-brand"
                >
                  hello@intactic.net
                </a>
              </div>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
