"use client";

import React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import {
  BookOpen,
  Calculator,
  Gavel,
  Lock,
  Monitor,
  Quote,
  RefreshCcw,
  Scale,
  Smartphone,
  Tablet,
  WifiOff,
  type LucideIcon,
} from "lucide-react";
import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";
import { AINANGON_PRODUCT } from "./ainangon-data";
import { TrailArrow } from "../icons";

/**
 * Ainangon flagship product detail page — /products/ainangon (client brief,
 * 2026-12-08: "যেহেতু আইনাঙ্গন প্রজেক্টের সব ক্রেডেনশিয়ালস এবং সবকিছু
 * তোমার কাছে আছে সেহেতু Products/Ainangon পেজ টা প্রফেশনালি বানিয়ে ফেলো।
 * আইনাঙ্গনের ল্যান্ডীং পেইজে তুমি Iframe দিয়ে বিভিন্ন ডীভাইসে চালিয়ে
 * দেখানোর ফিচারটা দেখবে। সেটাও আইনাঙ্গনের পেজে নিয়ে আসবে। মানে সেই ভিউ
 * ফিচার গুলাও থাকবে").
 *
 *   • HERO (dark) — breadcrumb, one headline, one line, the bare
 *     backgroundless wordmark (the client's no-border rule), two CTAs, and
 *     the corpus stats on a quiet hairline strip.
 *   • LIVE DEMO (dark) — the centerpiece, ported from the ainangon.com
 *     landing (DeviceShowcase + ScaledLivePreview, MIT-licensed in-house
 *     code): a pill switcher swaps between a real iPad chassis (native
 *     1024×768 viewport) and a macOS browser window (native 1440×900), both
 *     hosting the LIVE app. The app here is the SAME build that serves
 *     ainangon.com, mounted same-origin at /ainangon-live (built with
 *     scripts/build-static.mjs STATIC_BASE_PATH=/ainangon-live in the
 *     Ainangon repo) — running a demo walkthrough session (localStorage,
 *     synthetic data), so no cross-origin frame permission is needed and
 *     the iframe always renders. The app renders at TRUE device CSS widths
 *     (ResizeObserver scales the whole document), so Tailwind md:/lg:/xl:
 *     behave exactly as on real hardware — the genuine system, never a
 *     hand-built imitation.
 *   • TOUR (light) — two blocks with REAL captures of the running demo
 *     chamber (dashboard + case board), taken 2026-12-08.
 *   • CAPABILITIES (dark) — the four pillars, in depth: this is where the
 *     long-form product story lives (the homepage cards stay light by
 *     client order; the detail pages carry the depth).
 *   • PLATFORM (light) — engineering truths + the production stack chips.
 *   • CTA (dark promo) — live-product CTA + related chips.
 *
 * Single responsive template: single column under md, grids from sm/md/lg.
 * MOTION — the site-wide butter reveal, disabled under
 * prefers-reduced-motion (§2.1.4). All tour imagery lazy-loaded with
 * reserved intrinsic dims.
 */

/** Reveal ease — the site-wide butter curve (§2.1.4). */
const EASE = [0.22, 1, 0.36, 1] as const;

const blockReveal = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.65, ease: EASE },
  }),
};

type AinangonProductData = typeof AINANGON_PRODUCT;

/* ── ScaledLivePreview — the live-app iframe engine ─────────────────────────
   Ported from the Ainangon landing (src/components/marketing/
   ScaledLivePreview.tsx): the iframe renders at the NATIVE device viewport
   and the whole document is scaled to the container width via a
   ResizeObserver, so true device breakpoints behave as on real hardware.
   origin-top-left scale → never a horizontal scrollbar; reserved height =
   nativeHeight × scale → nothing below ever jumps; the Bengali/English
   skeleton stays until the frame reports load (React onLoad + a
   readyState poll for the bfcache case). */

function ScaledLivePreview({
  src,
  nativeWidth,
  nativeHeight,
  title,
}: {
  src: string;
  nativeWidth: number;
  nativeHeight: number;
  title: string;
}) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const [scale, setScale] = React.useState(1);
  const [isLoaded, setIsLoaded] = React.useState(false);
  const iframeRef = React.useRef<HTMLIFrameElement>(null);

  // Belt-and-braces load detection: React's onLoad can be missed when the
  // document finishes before the handler attaches (warm connection /
  // bfcache) — a short readyState poll catches that case.
  React.useEffect(() => {
    if (isLoaded) return;
    const id = window.setInterval(() => {
      const frame = iframeRef.current;
      try {
        if (frame?.contentDocument?.readyState === "complete") {
          window.clearInterval(id);
          setIsLoaded(true);
        }
      } catch {
        /* cross-origin — onLoad remains the signal */
      }
    }, 400);
    return () => window.clearInterval(id);
  }, [isLoaded]);

  React.useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const updateScale = () => {
      const w = el.clientWidth;
      if (w > 0) setScale(w / nativeWidth);
    };
    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(el);
    return () => observer.disconnect();
  }, [nativeWidth]);

  return (
    <div
      ref={containerRef}
      className="relative w-full overflow-hidden bg-white"
      style={{ height: `${Math.round(nativeHeight * scale)}px` }}
    >
      {!isLoaded && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#f8fafc] text-slate-400">
          <div className="border-orange-brand mb-3 h-8 w-8 animate-spin rounded-full border-[3px] border-t-transparent" />
          <span className="font-serif text-xs text-slate-500">
            Ainangon loading — the live system, not a screenshot…
          </span>
        </div>
      )}
      <iframe
        sandbox="allow-scripts allow-same-origin"
        ref={iframeRef}
        src={src}
        title={title}
        loading="lazy"
        onLoad={() => setIsLoaded(true)}
        className={`absolute left-0 top-0 origin-top-left border-0 transition-opacity duration-500 ${
          isLoaded ? "opacity-100" : "opacity-0"
        }`}
        style={{
          width: `${nativeWidth}px`,
          height: `${nativeHeight}px`,
          transform: `scale(${scale})`,
          transformOrigin: "top left",
        }}
      />
    </div>
  );
}

/* ── Device frames — the hardware stage (ported from the ainangon.com
   landing, restyled in the Intactic house chrome) ── */

const DEMO_SRC = AINANGON_PRODUCT.demoSrc;

function IpadLiveFrame() {
  return (
    <div className="mx-auto w-full max-w-[860px]">
      {/* chassis — space-grey aluminium rail + camera pinhole */}
      <div className="relative rounded-[32px] bg-gradient-to-b from-slate-700 via-slate-800 to-slate-900 p-3 shadow-2xl sm:rounded-[36px] sm:p-4">
        <span
          aria-hidden
          className="absolute left-1/2 top-[7px] z-30 h-[7px] w-[7px] -translate-x-1/2 rounded-full bg-[#0a0f1a] shadow-[inset_0_0_2px_rgba(255,255,255,0.28),0_0_0_1px_rgba(255,255,255,0.08)] sm:top-[9px]"
        >
          <span className="absolute inset-[2px] rounded-full bg-[radial-gradient(circle_at_40%_35%,#2c3a52_30%,#05070d_75%)]" />
        </span>
        <div className="relative overflow-hidden rounded-[20px] border border-slate-900/40 bg-white sm:rounded-[24px]">
          <ScaledLivePreview
            src={DEMO_SRC}
            nativeWidth={1024}
            nativeHeight={768}
            title="Ainangon panel — live tablet view"
          />
        </div>
      </div>
    </div>
  );
}

function DesktopBrowserLiveFrame() {
  return (
    <div className="mx-auto w-full max-w-[1060px]">
      <div className="overflow-hidden rounded-2xl border border-slate-300/80 bg-slate-100 shadow-[0_25px_60px_-15px_rgba(15,23,42,0.35)]">
        {/* browser top bar — traffic lights · active tab · SSL pill */}
        <div className="flex items-end gap-3 border-b border-slate-300/80 bg-slate-200/70 px-3 pb-0 pt-2.5">
          <div className="flex shrink-0 items-center gap-2 pb-2.5" aria-hidden>
            <span className="h-3 w-3 rounded-full bg-[#ff5f56] shadow-[inset_0_0_0_0.5px_rgba(0,0,0,0.18)]" />
            <span className="h-3 w-3 rounded-full bg-[#ffbd2e] shadow-[inset_0_0_0_0.5px_rgba(0,0,0,0.18)]" />
            <span className="h-3 w-3 rounded-full bg-[#27c93f] shadow-[inset_0_0_0_0.5px_rgba(0,0,0,0.18)]" />
          </div>
          <div className="flex h-9 max-w-[60%] items-center gap-2 rounded-t-lg border border-b-0 border-slate-300/80 bg-white px-4 text-[11.5px] font-semibold text-slate-700">
            <span
              aria-hidden
              className="grid h-[14px] w-[14px] shrink-0 place-items-center rounded-[3px] bg-[#0040a8]"
            >
              <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3v18" />
                <path d="M5 7h14" />
                <path d="M5 7l-3 6a3.5 3.5 0 0 0 6 0L5 7z" />
                <path d="M19 7l-3 6a3.5 3.5 0 0 0 6 0l-3-6z" />
              </svg>
            </span>
            <span className="truncate">Ainangon — Legal OS (chamber view)</span>
          </div>
          <div className="hidden h-9 w-20 rounded-t-lg border border-b-0 border-slate-300/60 bg-slate-200/60 sm:block" aria-hidden />
          <div className="flex flex-1 justify-end pb-2.5">
            <div className="flex max-w-[340px] items-center gap-2 rounded-full border border-slate-300/80 bg-white px-4 py-1.5 font-mono text-[11px] text-slate-600">
              <Lock size={11} strokeWidth={2.4} className="shrink-0 text-emerald-600" />
              <span className="truncate">https://ainangon.com/app</span>
            </div>
          </div>
        </div>
        <ScaledLivePreview
          src={DEMO_SRC}
          nativeWidth={1440}
          nativeHeight={900}
          title="Ainangon panel — live desktop view"
        />
      </div>
    </div>
  );
}

/* ── Section heading (shared) ─────────────────────────────── */

function SectionHeading({
  eyebrow,
  title,
  accent,
  intro,
  dark = false,
}: {
  eyebrow: string;
  title: string;
  accent: string;
  intro: string;
  dark?: boolean;
}) {
  return (
    <div className="max-w-[760px]">
      <p
        className={`flex items-center gap-2.5 text-[11px] font-medium uppercase tracking-[0.22em] ${
          dark ? "text-white/55" : "text-navy"
        }`}
      >
        <span className="bg-orange-brand h-px w-4 shrink-0" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2
        className={`font-heading mt-4 text-3xl font-semibold leading-[1.1] tracking-tight sm:text-4xl md:text-5xl ${
          dark ? "text-white" : "text-ink"
        }`}
      >
        {title} <span className={dark ? "text-white/45" : "text-ink/45"}>{accent}</span>
      </h2>
      <p className={`mt-5 leading-relaxed ${dark ? "text-white/65" : "text-ink/65"}`}>
        {intro}
      </p>
    </div>
  );
}

/* ── Browser-chrome window frame (around a real capture) ── */

function WindowShot({ src, alt, caption }: { src: string; alt: string; caption: string }) {
  return (
    <figure className="min-w-0 flex-1">
      <div className="overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-[0_30px_80px_-40px_rgba(2,8,20,0.45)]">
        <div className="flex items-center gap-2 border-b border-navy/10 px-4 py-2.5">
          <span className="h-2 w-2 rounded-full bg-navy/15" />
          <span className="h-2 w-2 rounded-full bg-navy/15" />
          <span className="h-2 w-2 rounded-full bg-navy/15" />
          <span className="ml-3 truncate rounded-full bg-[#d9eaf3] px-3 py-0.5 text-[10px] text-navy/60">
            ainangon.com
          </span>
        </div>
        <img
          src={src}
          alt={alt}
          width={1280}
          height={800}
          loading="lazy"
          className="block h-auto w-full"
        />
      </div>
      <figcaption className="mt-3 text-[12.5px] leading-relaxed text-ink/60">
        {caption}
      </figcaption>
    </figure>
  );
}

/* ── HERO (dark) ──────────────────────────────────────────── */

function HeroSection({ p }: { p: AinangonProductData }) {
  const reduce = useReducedMotion();
  return (
    <section
      id="top"
      data-header-theme="dark"
      className="relative overflow-hidden bg-navy-deep text-white"
    >
      {/* brand blooms — mirrored from the home/industry heroes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-56 right-[-10%] h-[34rem] w-[70vw] rounded-full opacity-25 blur-3xl"
        style={{
          background:
            "radial-gradient(closest-side, rgba(245,165,36,0.35), rgba(7,15,32,0))",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-20%] left-[-10%] h-[26rem] w-[50vw] rounded-full opacity-30 blur-3xl"
        style={{
          background:
            "radial-gradient(closest-side, rgba(27,58,128,0.55), rgba(7,15,32,0))",
        }}
      />

      <div className="relative mx-auto max-w-[1400px] px-5 pb-14 pt-28 md:px-10 md:pb-16 md:pt-40">
        <motion.div
          variants={blockReveal}
          initial={reduce ? "show" : "hidden"}
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          custom={0}
        >
          {/* breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-2 text-xs text-white/50">
              <li>
                <Link href="/" className="transition-colors hover:text-white">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/products" className="transition-colors hover:text-white">
                  Products
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-white/80">
                {p.hero.breadcrumb}
              </li>
            </ol>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
            <div>
              <p className="flex items-center gap-2.5 text-[11px] font-medium uppercase tracking-[0.22em] text-white/60">
                <span className="bg-orange-brand h-px w-4 shrink-0" aria-hidden="true" />
                {p.hero.eyebrow}
              </p>
              <h1 className="font-heading mt-4 max-w-[16ch] text-[2.7rem] font-bold leading-[1.05] tracking-tight text-white sm:text-6xl md:text-[4.2rem]">
                {p.hero.headline}{" "}
                <span className="text-orange-brand">{p.hero.accent}</span>
              </h1>
              <p className="mt-6 max-w-[52ch] leading-relaxed text-white/70 md:text-lg">
                {p.hero.line}
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href={p.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-orange-brand inline-flex w-fit items-center justify-center gap-3 rounded-full px-8 py-4 text-[17px] font-bold text-black transition-transform duration-200 hover:scale-[1.03]"
                >
                  <TrailArrow className="h-3 w-[24px]" />
                  {p.ctaLive}
                </a>
                <Link
                  href="/contact"
                  className="inline-flex w-fit items-center justify-center gap-2.5 rounded-full border border-white/20 px-7 py-3.5 text-[15px] font-semibold text-white transition-colors duration-200 hover:border-white/50 hover:bg-white/[0.04]"
                >
                  Talk to the team
                </Link>
              </div>
            </div>

            {/* the real wordmark — backgroundless, NO border (client rule) */}
            <div className="relative mx-auto w-full max-w-[380px] lg:justify-self-end">
              <img
                src={p.hero.logo}
                alt="Ainangon — আইনাঙ্গন, the product wordmark"
                width={1400}
                height={284}
                loading="eager"
                className="block w-full select-none"
                draggable={false}
              />
              <span className="absolute -bottom-5 left-2 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-navy px-4 py-1.5 text-[11px] font-medium tracking-wide text-white/85 shadow-[0_16px_40px_-18px_rgba(2,8,20,0.9)]">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-orange-brand" />
                {p.status}
              </span>
            </div>
          </div>
        </motion.div>

        {/* the corpus behind every answer — the product's own numbers */}
        <div className="mt-14 grid grid-cols-3 gap-4 border-t border-white/10 pt-7 md:mt-16 md:gap-6">
          {p.stats.map((s) => (
            <div key={s.label} className="flex flex-col gap-1.5">
              <span className="font-heading text-2xl font-bold tracking-tight text-white tabular-nums md:text-3xl">
                {s.value}
              </span>
              <span className="text-xs leading-snug text-white/55 md:text-[13px]">
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── LIVE DEMO (dark) — the device showcase ───────────────── */

type DeviceView = "tablet" | "pc";

function DemoBadge({ title, body, icon: Icon, delay, className }: {
  title: string;
  body: string;
  icon: LucideIcon;
  delay: number;
  className: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ delay, duration: 0.55, ease: EASE }}
      className={`absolute z-20 hidden max-w-[240px] items-center gap-3 rounded-2xl border border-white/12 bg-navy-soft/95 px-4 py-3.5 shadow-[0_16px_40px_-18px_rgba(2,8,20,0.9)] backdrop-blur xl:flex ${className}`}
    >
      <span
        aria-hidden
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-orange-brand"
      >
        <Icon className="h-[18px] w-[18px]" strokeWidth={1.9} />
      </span>
      <span className="min-w-0">
        <span className="block text-[12.5px] font-bold text-white">{title}</span>
        <span className="mt-0.5 block text-[11px] leading-snug text-white/55">{body}</span>
      </span>
    </motion.div>
  );
}

function DemoSection({ p }: { p: AinangonProductData }) {
  const reduce = useReducedMotion();
  const [view, setView] = React.useState<DeviceView>("tablet");

  return (
    <section
      id="live-demo"
      data-header-theme="dark"
      className="relative overflow-hidden border-y border-white/10 bg-navy-soft text-white"
    >
      <div className="relative mx-auto max-w-[1400px] px-5 py-20 md:px-10 md:py-28">
        <motion.div
          variants={blockReveal}
          initial={reduce ? "show" : "hidden"}
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          custom={0}
        >
          <SectionHeading
            eyebrow="The live demo"
            title={p.demoTitle}
            accent={p.demoAccent}
            intro={p.demoIntro}
            dark
          />
          <p className="mt-4 max-w-[62ch] text-[13px] leading-relaxed text-white/50">
            {p.demoNote}
          </p>
        </motion.div>

        {/* pill-style viewport switcher */}
        <motion.div
          variants={blockReveal}
          initial={reduce ? "show" : "hidden"}
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          custom={1}
          className="mt-10 flex justify-center"
        >
          <div
            role="tablist"
            aria-label="Device view selection"
            className="relative inline-flex items-center rounded-full border border-white/12 bg-white/[0.04] p-1.5"
          >
            <motion.span
              aria-hidden
              className="bg-orange-brand absolute bottom-1.5 top-1.5 rounded-full"
              initial={false}
              animate={{
                left: view === "tablet" ? 6 : "50%",
                right: view === "tablet" ? "50%" : 6,
              }}
              transition={{ type: "spring", stiffness: 420, damping: 34 }}
              style={{ width: "calc(50% - 6px)" }}
            />
            {p.devices.map(({ id, label }) => {
              const active = view === id;
              return (
                <button
                  key={id}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setView(id)}
                  className={`relative z-10 flex min-h-[40px] items-center gap-2.5 rounded-full px-5 text-[13px] font-bold transition-colors duration-200 sm:px-7 ${
                    active ? "text-black" : "text-white/55 hover:text-white"
                  }`}
                >
                  {id === "tablet" ? (
                    <Tablet className="h-4 w-4" strokeWidth={2.1} aria-hidden />
                  ) : (
                    <Monitor className="h-4 w-4" strokeWidth={2.1} aria-hidden />
                  )}
                  {label}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* the stage — hardware frames + flanking badges */}
        <motion.div
          variants={blockReveal}
          initial={reduce ? "show" : "hidden"}
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          custom={2}
          className="relative mt-14"
        >
          <DemoBadge
            title={p.demoBullets[0].title}
            body={p.demoBullets[0].body}
            icon={RefreshCcw}
            delay={0.1}
            className="-left-2 top-10 2xl:-left-14"
          />
          <DemoBadge
            title={p.demoBullets[1].title}
            body={p.demoBullets[1].body}
            icon={WifiOff}
            delay={0.25}
            className="-right-2 bottom-12 2xl:-right-12"
          />

          {/* small-screen chips (the floating ones are xl-only) */}
          <div className="mb-8 grid gap-3 sm:grid-cols-2 xl:hidden">
            {p.demoBullets.map((b) => (
              <div
                key={b.title}
                className="flex items-center gap-2.5 rounded-xl border border-white/12 bg-white/[0.03] px-3.5 py-3"
              >
                <span
                  aria-hidden
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.05] text-orange-brand"
                >
                  {b.title === "Real-time sync" ? (
                    <RefreshCcw className="h-4 w-4" strokeWidth={1.9} />
                  ) : (
                    <WifiOff className="h-4 w-4" strokeWidth={1.9} />
                  )}
                </span>
                <div className="min-w-0">
                  <div className="text-[12px] font-bold text-white">{b.title}</div>
                  <div className="text-[11px] leading-snug text-white/55">{b.body}</div>
                </div>
              </div>
            ))}
          </div>

          {/* cross-fading hardware stage — mode="wait" unmounts the leaving
              frame (and its iframe) before the next mounts */}
          <AnimatePresence mode="wait" initial={false}>
            {view === "tablet" ? (
              <motion.div
                key="tablet"
                initial={{ opacity: 0, scale: 0.965, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.965, y: -8 }}
                transition={{ duration: 0.4, ease: EASE }}
              >
                <IpadLiveFrame />
              </motion.div>
            ) : (
              <motion.div
                key="pc"
                initial={{ opacity: 0, scale: 0.965, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.965, y: -8 }}
                transition={{ duration: 0.4, ease: EASE }}
              >
                <DesktopBrowserLiveFrame />
              </motion.div>
            )}
          </AnimatePresence>

          <p className="mt-8 text-center text-[12.5px] tracking-wide text-white/45">
            {p.demoCaption}
          </p>
        </motion.div>
      </div>
    </section>
  );
}

/* ── TOUR (light) — real captures ─────────────────────────── */

function TourSection({ p }: { p: AinangonProductData }) {
  const reduce = useReducedMotion();
  return (
    <section
      data-header-theme="light"
      className="relative overflow-hidden bg-[#d9eaf3] text-ink"
    >
      <div className="noise-overlay" />
      <div className="relative mx-auto max-w-[1400px] px-5 py-20 md:px-10 md:py-28">
        <motion.div
          variants={blockReveal}
          initial={reduce ? "show" : "hidden"}
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          custom={0}
        >
          <SectionHeading
            eyebrow="Inside the product"
            title={p.tourTitle}
            accent={p.tourAccent}
            intro={p.tourIntro}
          />
        </motion.div>

        <div className="mt-16 flex flex-col gap-20 md:mt-20 md:gap-24">
          {p.featureTour.map((f, i) => (
            <motion.article
              key={f.no}
              variants={blockReveal}
              initial={reduce ? "show" : "hidden"}
              whileInView="show"
              viewport={{ once: true, margin: "-60px" }}
              custom={i + 1}
              className="grid items-start gap-10 md:grid-cols-[0.82fr_1.18fr] lg:gap-14"
            >
              <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                <div className="flex items-baseline gap-4">
                  <span
                    aria-hidden="true"
                    className="font-heading text-[2.6rem] font-bold leading-none tracking-tight text-navy/15 md:text-[3.2rem]"
                  >
                    {f.no}
                  </span>
                  <div>
                    <h3 className="font-heading text-[1.5rem] font-semibold leading-tight tracking-tight text-ink md:text-[1.9rem]">
                      {f.title}
                    </h3>
                    <p className="mt-1.5 text-[13.5px] font-medium leading-relaxed text-navy/75">
                      {f.sub}
                    </p>
                  </div>
                </div>
                {f.body.map((para) => (
                  <p key={para.slice(0, 24)} className="mt-5 text-[14.5px] leading-relaxed text-ink/70">
                    {para}
                  </p>
                ))}
                <ul className="mt-6 space-y-2.5">
                  {f.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="bg-orange-brand mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full"
                      />
                      <span className="text-[13.5px] leading-relaxed text-ink/70">{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className={i % 2 === 1 ? "lg:order-1" : ""}>
                <WindowShot src={f.shot.src} alt={f.shot.alt} caption={f.shot.caption} />
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── CAPABILITIES (dark) — the four pillars, in depth ─────── */

const CAP_ICONS: Record<string, LucideIcon> = {
  gavel: Gavel,
  scale: Scale,
  calculator: Calculator,
  book: BookOpen,
};

function CapabilitiesSection({ p }: { p: AinangonProductData }) {
  const reduce = useReducedMotion();
  return (
    <section
      data-header-theme="dark"
      className="relative overflow-hidden bg-navy-deep text-white"
    >
      <div className="relative mx-auto max-w-[1400px] px-5 py-20 md:px-10 md:py-28">
        <motion.div
          variants={blockReveal}
          initial={reduce ? "show" : "hidden"}
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          custom={0}
        >
          <SectionHeading
            eyebrow="What it does"
            title={p.capTitle}
            accent={p.capAccent}
            intro={p.capIntro}
            dark
          />
        </motion.div>

        <div className="mt-14 grid gap-5 md:mt-16 md:grid-cols-2 md:gap-6">
          {p.capabilities.map((c, i) => {
            const Icon = CAP_ICONS[c.icon] ?? Gavel;
            return (
              <motion.article
                key={c.title}
                variants={blockReveal}
                initial={reduce ? "show" : "hidden"}
                whileInView="show"
                viewport={{ once: true, margin: "-60px" }}
                custom={i + 1}
                className="group flex flex-col rounded-3xl border border-white/10 bg-navy-soft p-7 transition-colors duration-300 hover:border-white/20 md:p-9"
              >
                <span
                  aria-hidden
                  className="flex h-11 w-11 items-center justify-center rounded-[12px] border border-white/10 bg-white/[0.04] text-orange-brand transition-colors duration-300 group-hover:border-orange-brand/40"
                >
                  <Icon className="h-5 w-5" strokeWidth={1.9} />
                </span>
                <h3 className="font-heading mt-5 text-[1.3rem] font-semibold leading-snug tracking-tight text-white md:text-[1.45rem]">
                  {c.title}
                </h3>
                <p className="mt-3.5 text-[14px] leading-relaxed text-white/65">
                  {c.body}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ── PLATFORM (light) — engineering truths + stack ────────── */

const PLATFORM_ICONS: Record<number, LucideIcon> = {
  0: Smartphone,
  1: RefreshCcw,
  2: Quote,
};

function PlatformSection({ p }: { p: AinangonProductData }) {
  const reduce = useReducedMotion();
  return (
    <section
      data-header-theme="light"
      className="relative overflow-hidden bg-white text-ink"
    >
      <div className="noise-overlay" />
      <div className="relative mx-auto max-w-[1400px] px-5 py-20 md:px-10 md:py-28">
        <motion.div
          variants={blockReveal}
          initial={reduce ? "show" : "hidden"}
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          custom={0}
        >
          <SectionHeading
            eyebrow="The platform"
            title={p.platformTitle}
            accent={p.platformAccent}
            intro={p.platformIntro}
          />
        </motion.div>

        <div className="mt-12 grid gap-5 md:mt-14 md:grid-cols-3 md:gap-6">
          {p.platform.map((c, i) => {
            const Icon = PLATFORM_ICONS[i] ?? Smartphone;
            return (
              <motion.article
                key={c.title}
                variants={blockReveal}
                initial={reduce ? "show" : "hidden"}
                whileInView="show"
                viewport={{ once: true, margin: "-60px" }}
                custom={i + 1}
                className="flex flex-col rounded-2xl border border-navy/10 bg-[#f4f8fb] p-6 shadow-[0_18px_50px_-30px_rgba(12,22,44,0.18)] transition-transform duration-300 hover:-translate-y-1 md:p-7"
              >
                <span
                  aria-hidden
                  className="flex h-10 w-10 items-center justify-center rounded-[10px] border border-navy/10 bg-white text-navy"
                >
                  <Icon className="h-[18px] w-[18px]" strokeWidth={1.9} />
                </span>
                <h3 className="font-heading mt-4 text-[1.1rem] font-semibold leading-snug text-ink">
                  {c.title}
                </h3>
                <p className="mt-2.5 text-[13.5px] leading-relaxed text-ink/65">
                  {c.body}
                </p>
              </motion.article>
            );
          })}
        </div>

        {/* quiet stack strip — chips only */}
        <motion.div
          variants={blockReveal}
          initial={reduce ? "show" : "hidden"}
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          custom={4}
          className="mt-14 rounded-2xl border border-navy/10 bg-[#f4f8fb] p-6 shadow-[0_18px_50px_-30px_rgba(12,22,44,0.18)] md:p-8"
        >
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-navy">
            {p.stackTitle} <span className="text-navy/45">{p.stackAccent}</span>
          </p>
          <ul className="mt-5 flex flex-wrap gap-2.5">
            {p.stackChips.map((c) => (
              <li
                key={c}
                className="rounded-full border border-navy/15 bg-white px-4 py-1.5 text-xs font-medium tracking-wide text-navy"
              >
                {c}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}

/* ── CTA (dark promo) ─────────────────────────────────────── */

const RELATED = [
  { label: "Shamlai — AI shop management", href: "/products/shamlai" },
  { label: "All products", href: "/products" },
  { label: "Industries", href: "/#industries" },
  { label: "Contact", href: "/contact" },
];

function CtaSection({ p }: { p: AinangonProductData }) {
  return (
    <section
      data-header-theme="dark"
      className="relative overflow-hidden bg-navy-deep text-white"
    >
      <div className="relative mx-auto max-w-[1400px] px-5 py-20 md:px-10 md:py-28">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-navy-soft p-8 shadow-[0_40px_120px_-50px_rgba(2,8,20,0.9)] md:p-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full opacity-25 blur-3xl"
            style={{
              background:
                "radial-gradient(closest-side, rgba(245,165,36,0.55), rgba(22,35,63,0))",
            }}
          />
          <div className="relative grid items-center gap-10 md:grid-cols-[1.4fr_1fr]">
            <div>
              <h2 className="font-heading text-3xl font-semibold leading-[1.1] tracking-tight text-white md:text-[2.6rem]">
                {p.ctaTitle}
              </h2>
              <p className="mt-4 max-w-[52ch] leading-relaxed text-white/65">
                {p.ctaBody}
              </p>
            </div>
            <div className="flex flex-col items-start gap-4 lg:items-end">
              <a
                href={p.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-orange-brand inline-flex w-full items-center justify-center gap-3 rounded-full px-8 py-4 text-[17px] font-bold text-black transition-transform duration-200 hover:scale-[1.03] sm:w-fit"
              >
                <TrailArrow className="h-3 w-[24px]" />
                ainangon.com
              </a>
              <Link
                href="/contact"
                className="inline-flex w-full items-center justify-center gap-3 rounded-full bg-white px-8 py-4 text-[15px] font-semibold text-navy transition-transform duration-200 hover:scale-[1.03] sm:w-fit"
              >
                <TrailArrow className="h-3 w-[24px] text-navy" />
                Start the conversation
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-14 md:mt-16">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-white/45">
            Explore more
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            {RELATED.map((r) => (
              <Link
                key={r.label}
                href={r.href}
                className="group inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-5 py-2.5 transition-all duration-200 hover:border-white/30 hover:bg-white/[0.07]"
              >
                <span className="text-sm font-medium text-white/80 transition-colors duration-200 group-hover:text-white">
                  {r.label}
                </span>
                <TrailArrow className="h-2.5 w-[16px] text-white/50 transition-colors duration-200 group-hover:text-white" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Page shell ───────────────────────────────────────────── */

export function AinangonProductPage({ data }: { data?: AinangonProductData }) {
  const p = data ?? AINANGON_PRODUCT;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Ainangon",
    url: "https://ainangon.com",
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "Legal practice management",
    operatingSystem: "Web, Android, iOS (PWA)",
    description:
      "Bangladesh's first AI-driven chamber management system and Legal AI covering the full breadth of Bangladeshi law.",
    author: { "@id": "https://intactic.tech/#organization" },
  };
  return (
    <div className="flex min-h-screen flex-col bg-navy-deep">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header live />
      <main className="flex-1">
        <HeroSection p={p} />
        <DemoSection p={p} />
        <TourSection p={p} />
        <CapabilitiesSection p={p} />
        <PlatformSection p={p} />
        <CtaSection p={p} />
      </main>
      <Footer />
    </div>
  );
}
