"use client";

import { motion } from "framer-motion";
import type { ComponentType } from "react";
import {
  IconDesign,
  IconDiscover,
  IconEngineer,
  IconIndustries,
  IconLiveProduct,
  IconRetention,
  IconScale,
  IconTeam,
  TrailArrow,
} from "./icons";

const CAPABILITIES: {
  title: string;
  body: string;
  icon: ComponentType<{ className?: string }>;
}[] = [
  {
    title: "Discover, strategize and validate.",
    body: "Product thinking, user research and roadmaps that de-risk your investment before a single screen is designed.",
    icon: IconDiscover,
  },
  {
    title: "Design experiences users trust.",
    body: "UX architecture, UI systems and brand-grade visual craft — validated with real users, not assumptions.",
    icon: IconDesign,
  },
  {
    title: "Engineer and ship production software.",
    body: "Web platforms, SaaS products, mobile apps and APIs built with modern TypeScript stacks and clean architecture.",
    icon: IconEngineer,
  },
  {
    title: "Scale, optimize and support.",
    body: "Performance tuning, cloud infrastructure, analytics and long-term product partnership after launch.",
    icon: IconScale,
  },
];

const STATS = [
  {
    value: "04",
    label: "Live products in production",
    note: "Fully functional and serving real users",
    icon: IconLiveProduct,
  },
  {
    value: "98%",
    label: "Clients who return",
    note: "Retention across every completed engagement",
    icon: IconRetention,
  },
  {
    value: "08",
    label: "Industries in focus",
    note: "Sectors we serve with dedicated playbooks",
    icon: IconIndustries,
  },
  {
    value: "100%",
    label: "In-house team",
    note: "Dedicated design & engineering, no outsourcing",
    icon: IconTeam,
  },
];

const reveal = {
  hidden: { opacity: 0, y: 32 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.08,
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};

/* Stylized product mockup built purely with CSS — represents a client dashboard */
function ProductMockup() {
  return (
    <div className="relative hidden md:block" aria-hidden="true">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative rounded-2xl border border-white/12 bg-navy-soft shadow-[0_40px_120px_-30px_rgba(12,22,44,0.45)]"
      >
        {/* window chrome */}
        <div className="flex items-center gap-2 border-b border-white/10 px-5 py-3.5">
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="ml-4 rounded-full bg-white/8 px-4 py-1 text-[11px] text-white/45">
            app.intactic.net — Overview
          </span>
        </div>

        <div className="grid grid-cols-[minmax(64px,30%)_minmax(0,1fr)] xl:grid-cols-[180px_minmax(0,1fr)]">
          {/* sidebar */}
          <div className="space-y-1.5 border-r border-white/8 p-4">
            {["Overview", "Analytics", "Projects", "Automation", "Reports"].map(
              (item, i) => (
                <div
                  key={item}
                  className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs ${
                    i === 0 ? "bg-white/10 text-white" : "text-white/40"
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      i === 0 ? "bg-orange-brand" : "bg-white/25"
                    }`}
                  />
                  {item}
                </div>
              )
            )}
          </div>

          {/* main panel — min-w-0 + auto-fit columns: the 3-up stat cards
              wrap to two rows in the narrow 2-col band instead of ever
              clipping (smoothness batch, 2026-12-12); three-in-a-row at
              desktop is pixel-identical to the previous fixed grid */}
          <div className="min-w-0 space-y-4 p-5">
            <div className="grid grid-cols-[repeat(auto-fit,minmax(88px,1fr))] gap-2.5 sm:gap-3">
              {[
                { k: "Active users", v: "48,210", d: "+12.4%" },
                { k: "Uptime", v: "99.98%", d: "SLA met" },
                { k: "Deployments", v: "1,284", d: "This year" },
              ].map((s) => (
                <div
                  key={s.k}
                  className="rounded-xl border border-white/8 bg-white/4 p-2.5 xl:p-3.5"
                >
                  <p className="text-[9px] uppercase tracking-wider text-white/40 xl:text-[10px]">
                    {s.k}
                  </p>
                  <p className="font-heading mt-1 text-[15px] font-semibold text-white xl:text-lg">
                    {s.v}
                  </p>
                  <p className="text-[10px] text-orange-brand">{s.d}</p>
                </div>
              ))}
            </div>

            {/* chart */}
            <div className="rounded-xl border border-white/8 bg-white/4 p-4">
              <div className="mb-3 flex items-center justify-between">
                <p className="text-xs text-white/55">Product activity</p>
                <div className="flex gap-1.5">
                  {["W", "M", "Y"].map((t, i) => (
                    <span
                      key={t}
                      className={`rounded-full px-2.5 py-0.5 text-[10px] ${
                        i === 1
                          ? "bg-orange-brand font-bold text-black"
                          : "text-white/35"
                      }`}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <svg viewBox="0 0 320 90" className="h-24 w-full">
                <defs>
                  <linearGradient id="mock-line" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0" stopColor="#f5a524" />
                    <stop offset="1" stopColor="#ff7a29" />
                  </linearGradient>
                  <linearGradient id="mock-fill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#f5a524" stopOpacity="0.28" />
                    <stop offset="1" stopColor="#f5a524" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M0 72 C30 68 45 50 70 54 S110 66 140 48 S190 20 220 30 S280 44 320 18 L320 90 L0 90 Z"
                  fill="url(#mock-fill)"
                />
                <path
                  d="M0 72 C30 68 45 50 70 54 S110 66 140 48 S190 20 220 30 S280 44 320 18"
                  fill="none"
                  stroke="url(#mock-line)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <circle cx="220" cy="30" r="3.5" fill="#ff7a29" />
              </svg>
            </div>

            <div className="flex gap-3">
              <div className="h-2 flex-1 rounded-full bg-white/8">
                <div className="bg-orange-brand-soft h-2 w-2/3 rounded-full" />
              </div>
              <div className="h-2 flex-1 rounded-full bg-white/8">
                <div className="h-2 w-1/3 rounded-full bg-white/25" />
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* floating chips */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4, duration: 0.7 }}
        className="absolute -left-10 top-16 rounded-2xl border border-white/12 bg-navy-deep/95 px-4 py-3 shadow-xl"
      >
        <p className="text-[10px] uppercase tracking-wider text-white/45">
          Sprint velocity
        </p>
        <p className="font-accent text-2xl text-orange-brand">+38%</p>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.55, duration: 0.7 }}
        className="absolute -bottom-8 right-2 rounded-2xl border border-white/12 bg-navy-deep/95 px-4 py-3 shadow-xl"
      >
        <p className="text-[10px] uppercase tracking-wider text-white/45">
          Avg. delivery
        </p>
        <p className="font-accent text-2xl text-white">
          6 <span className="text-sm">weeks</span>
        </p>
      </motion.div>
    </div>
  );
}

export function Capabilities() {
  return (
    <section
      id="capabilities"
      data-header-theme="light"
      className="relative overflow-hidden bg-[#d9eaf3] text-ink"
    >
      <div className="noise-overlay" />
      <div className="relative mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
        <div className="grid items-center gap-16 md:grid-cols-2">
          <div>
            <motion.h2
              variants={reveal}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              custom={0}
              className="font-heading text-4xl font-semibold leading-[1.08] tracking-tight text-ink md:text-6xl"
            >
              Everything your Business needs,{" "}
              <span className="text-ink/45">under one roof.</span>
            </motion.h2>

            <motion.p
              variants={reveal}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              custom={1}
              className="mt-6 max-w-[52ch] leading-relaxed text-ink/65"
            >
              Design is in our DNA — but Intactic is a full-service software
              partner. Strategy, experience design, engineering and AI-driven
              product development work as one team, so nothing gets lost
              between disciplines.
            </motion.p>

            <ul className="mt-10 flex flex-col">
              {CAPABILITIES.map((cap, i) => (
                <motion.li
                  key={cap.title}
                  variants={reveal}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, margin: "-40px" }}
                  custom={2 + i}
                  className="dot-rule-dark group py-5 last:border-0"
                >
                  <div className="flex items-start gap-4">
                    <span className="transition-colors duration-300">
                      <cap.icon className="mt-1 h-6 w-6 shrink-0 text-navy transition-colors duration-300 group-hover:text-orange-brand" />
                    </span>
                    <div>
                      <h3 className="font-heading text-lg font-medium text-ink md:text-xl">
                        {cap.title}
                      </h3>
                      <p className="mt-1.5 max-w-[48ch] text-sm leading-relaxed text-ink/60">
                        {cap.body}
                      </p>
                    </div>
                  </div>
                </motion.li>
              ))}
            </ul>

            <motion.div
              variants={reveal}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              custom={8}
              className="mt-10"
            >
              <a
                href="#services"
                className="bg-orange-brand inline-flex items-center gap-3 rounded-full px-8 py-4 text-[17px] font-bold text-black transition-transform duration-200 hover:scale-[1.04]"
              >
                <TrailArrow />
                Explore our services
              </a>
            </motion.div>
          </div>

          <ProductMockup />
        </div>

        {/* stats */}
        <div className="mt-24 grid grid-cols-2 gap-4 md:mt-32 md:grid-cols-4 md:gap-5">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              variants={reveal}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-60px" }}
              custom={i}
              className="group relative overflow-hidden rounded-2xl border border-navy/10 bg-white/70 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-navy/20 hover:shadow-[0_24px_60px_-24px_rgba(12,22,44,0.28)] md:p-7"
            >
              {/* gradient accent hairline, revealed on hover */}
              <span
                aria-hidden="true"
                className="bg-orange-brand absolute inset-x-0 top-0 h-[3px] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />
              <span
                className="block transition-colors duration-300"
                aria-hidden="true"
              >
                <stat.icon className="h-7 w-7 text-navy transition-colors duration-300 group-hover:text-orange-brand" />
              </span>
              <p className="font-heading mt-5 text-[2.6rem] font-bold leading-none tracking-tight text-navy tabular-nums md:text-[2rem] lg:text-[3.1rem]">
                {stat.value}
              </p>
              <span
                aria-hidden="true"
                className="bg-orange-brand mt-4 block h-px w-10 opacity-60"
              />
              <p className="mt-3 text-sm font-semibold tracking-tight text-ink">
                {stat.label}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-ink/55">
                {stat.note}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
