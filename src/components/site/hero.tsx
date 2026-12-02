"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { PixelGrid, TrailArrow } from "./icons";

function Aurora() {
  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* deep blue undertone */}
      <div
        className="aurora-1 aurora-blob"
        style={{
          width: "55vw",
          height: "34vw",
          left: "-8%",
          top: "8%",
          background:
            "radial-gradient(closest-side, rgba(43,84,166,0.65), rgba(12,22,44,0))",
        }}
      />
      {/* amber core */}
      <div
        className="aurora-2 aurora-blob"
        style={{
          width: "50vw",
          height: "32vw",
          right: "-6%",
          top: "18%",
          background:
            "radial-gradient(closest-side, rgba(245,165,36,0.62), rgba(12,22,44,0))",
        }}
      />
      {/* orange sweep */}
      <div
        className="aurora-3 aurora-blob"
        style={{
          width: "70vw",
          height: "20vw",
          left: "12%",
          bottom: "2%",
          background:
            "radial-gradient(closest-side, rgba(255,122,41,0.45), rgba(12,22,44,0))",
        }}
      />
      {/* faint horizon glow */}
      <div
        className="aurora-4 aurora-blob"
        style={{
          width: "34vw",
          height: "12vw",
          left: "34%",
          top: "44%",
          background:
            "radial-gradient(closest-side, rgba(255,214,150,0.30), rgba(12,22,44,0))",
        }}
      />
      {/* static light streak */}
      <div
        className="absolute left-1/2 top-[58%] h-px w-[120%] -translate-x-1/2 opacity-15"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(245,165,36,0.8), rgba(255,255,255,0.9), rgba(245,165,36,0.8), transparent)",
        }}
      />
      <div className="noise-overlay" />
      {/* vignette to keep text readable */}
      <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_0%,rgba(7,15,32,0.1)_0%,rgba(7,15,32,0.5)_78%,rgba(7,15,32,0.8)_100%)]" />
    </div>
  );
}

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.15 + i * 0.12, duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

/**
 * Signature scroll indicator — brand TrailArrow set vertically inside a
 * slowly rotating ring of text. Clicking glides to the next section.
 */
function ScrollBadge({ href }: { href: string }) {
  return (
    <a
      href={href}
      aria-label="Scroll down to explore"
      className="group relative block h-14 w-14 md:h-[68px] md:w-[68px]"
    >
      <svg
        viewBox="0 0 64 64"
        className="h-full w-full animate-spin text-white/60 [animation-duration:16s]"
        aria-hidden="true"
      >
        <defs>
          <path
            id="scroll-ring"
            d="M32,32 m-24,0 a24,24 0 1,1 48,0 a24,24 0 1,1 -48,0"
          />
        </defs>
        <text
          fill="currentColor"
          fontSize="6.1"
          letterSpacing="1.1"
          fontFamily="var(--font-heading), sans-serif"
          textLength="150.5"
          lengthAdjust="spacingAndGlyphs"
        >
          <textPath href="#scroll-ring">
            SCROLL TO EXPLORE · SCROLL TO EXPLORE ·
          </textPath>
        </text>
      </svg>
      {/* vertical TrailArrow — the trail flows downward */}
      <span className="absolute inset-0 flex items-center justify-center">
        <TrailArrow className="h-3 w-[26px] rotate-90 text-amber-brand transition-transform duration-300 group-hover:translate-y-1" />
      </span>
    </a>
  );
}

export function Hero() {
  return (
    <section
      id="top"
      className="hero-vh relative flex flex-col overflow-hidden bg-navy-deep text-white"
    >
      <Aurora />

      <div className="relative mx-auto flex w-full max-w-[1400px] min-h-0 flex-1 flex-col px-5 pb-4 pt-16 sm:pb-6 sm:pt-[68px] md:px-10 md:pb-8 md:pt-[72px]">
        {/* content group — vertically centered between header and bottom bar */}
        <div className="my-auto flex flex-col">
          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0}
            className="font-heading max-w-[13ch] text-[13.5vw] font-medium leading-[1.02] tracking-[-0.02em] sm:text-[11vw] lg:text-[6.6rem]"
          >
            Software, crafted{" "}
            <span className="text-gradient-brand">end to end.</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={1}
            className="mt-4 max-w-[46ch] text-sm leading-relaxed text-white/70 sm:mt-6 sm:text-base md:text-lg"
          >
            Intactic is a design-led software company. We help ambitious teams
            discover, design, engineer and scale digital products — from first
            sketch to production and beyond.
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={2}
            className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4 sm:mt-10"
          >
            <a
              href="#contact"
              className="inline-flex items-center gap-3 rounded-full bg-white px-6 py-3 text-sm font-semibold text-ink transition-transform duration-200 hover:scale-[1.04] sm:px-8 sm:py-4 sm:text-[15px]"
            >
              <TrailArrow className="text-ink" />
              Talk to us
            </a>

            <a href="#work" className="group flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 transition-colors group-hover:border-amber-brand">
                <span className="bg-gradient-brand-soft flex h-5 w-5 items-center justify-center rounded-md">
                  <PixelGrid className="h-2.5 w-2.5 text-navy-deep" />
                </span>
              </span>
              <span className="leading-tight">
                <span className="flex items-center gap-1.5 font-heading text-lg font-semibold">
                  4.9
                  <span className="flex gap-0.5 text-amber-brand" aria-label="4.9 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </span>
                </span>
                <span className="text-xs text-white/55">
                  Average client rating, 2024–2026
                </span>
              </span>
            </a>
          </motion.div>
        </div>

        {/* bottom meta bar — pinned to the fold */}
        <div className="dot-rule flex items-center justify-between gap-4 pb-5 pt-6 md:pt-10">
          <ScrollBadge href="#capabilities" />
          <span className="hidden text-[11px] uppercase tracking-[0.18em] text-white/55 sm:inline">
            Globally based — Dhaka · Singapore
          </span>
        </div>
      </div>
    </section>
  );
}
