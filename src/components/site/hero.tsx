"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { PixelGrid, TrailArrow } from "./icons";

function HeroClock() {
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
    <span className="tabular-clock text-[11px] uppercase tracking-[0.18em] text-white/60" suppressHydrationWarning>
      [ {time ?? "--:--:--"} ]
    </span>
  );
}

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

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-svh flex-col overflow-hidden bg-navy-deep text-white"
    >
      <Aurora />

      <div className="relative mx-auto flex w-full max-w-[1400px] flex-1 flex-col px-5 pb-8 pt-32 md:px-10 md:pt-36">
        <motion.div variants={fadeUp} initial="hidden" animate="show" custom={0}>
          <div className="inline-flex items-center rounded-2xl border border-white/12 bg-white/[0.05] p-1.5 pr-6 shadow-[0_12px_44px_-14px_rgba(245,165,36,0.5)] backdrop-blur-md">
            <span className="bg-gradient-brand flex h-9 w-9 items-center justify-center rounded-xl">
              <Image
                src="/brand/intactic-mark.png"
                alt=""
                width={912}
                height={1003}
                className="h-4 w-auto"
              />
            </span>
            <span aria-hidden="true" className="mx-4 h-4 w-px bg-white/15" />
            <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-white/80 md:text-xs">
              Software design &amp; development company
            </span>
          </div>
        </motion.div>

        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={1}
          className="font-heading mt-8 max-w-[13ch] text-[13.5vw] font-medium leading-[1.02] tracking-[-0.02em] sm:text-[11vw] md:mt-12 lg:text-[6.6rem]"
        >
          Software, crafted{" "}
          <span className="text-gradient-brand">end to end.</span>
        </motion.h1>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={2}
          className="mt-6 max-w-[46ch] text-base leading-relaxed text-white/70 md:text-lg"
        >
          Intactic is a design-led software company. We help ambitious teams
          discover, design, engineer and scale digital products — from first
          sketch to production and beyond.
        </motion.p>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={3}
          className="mt-10 flex flex-wrap items-center gap-6"
        >
          <a
            href="#contact"
            className="inline-flex items-center gap-3 rounded-full bg-white px-8 py-4 text-[15px] font-semibold text-ink transition-transform duration-200 hover:scale-[1.04]"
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

        <div className="mt-auto pt-16">
          <div className="dot-rule flex flex-wrap items-center justify-between gap-4 pb-5 text-[11px] uppercase tracking-[0.18em] text-white/55">
            <span className="flex items-center gap-3">
              Scroll
              <span className="relative h-px w-10 overflow-hidden bg-white/25">
                <motion.span
                  className="absolute inset-y-0 left-0 w-1/2 bg-amber-brand"
                  animate={{ x: ["-100%", "200%"] }}
                  transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
                />
              </span>
              Down
            </span>
            <span className="hidden sm:inline">Globally based</span>
            <HeroClock />
          </div>
        </div>
      </div>
    </section>
  );
}
