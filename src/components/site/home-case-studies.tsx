"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

/**
 * "Case Studies" — the HOME preview section, verbatim brainstation-23.com
 * replica (client request, 2026-12-08: "Case studies সেকশনের ডীজাইন টা
 * একদম brainstation-23.com এর অনুকরণে হতে হবে").
 *
 * The reference (reviewed live 2026-12-08 in headless Chromium — markup,
 * computed styles and screenshots captured):
 *
 *   • WHITE canvas, ~100px vertical padding, 1160px boxed inner.
 *   • Header row — H2 "Case Studies" (Manrope 45.6/500, #11172c) over a
 *     two-line slate lead (#496d7c 19.7/500); an orange pill button
 *     ("See all Case Studies", #fbaf32, black 16/700, radius 40, h48)
 *     rides the right edge.
 *   • Client-logo TAB STRIP (gap 20) — #f8f8f8 tiles (radius 8, padding
 *     9×14, logo 120×78 contain); the selected tile gets a 3px #4992c1
 *     bottom border. Clicking a tile swaps the featured panel.
 *   • PANEL — image left (486px, radius 10), content right (80px gap):
 *     blue category (#4992c1 19.7/500) → story title (#11172c 34.8/500,
 *     -0.5px) → slate paragraph (#496d7c 19.4/27.4) → orange
 *     "View Case Study →" text button (14/700) → hairline divider →
 *     TWO stats per block: huge thin blue digits (59/200, ls -2.48px,
 *     #4992c1) over slate labels.
 *   • The section renders in Manrope via --font-manrope (layout.tsx) —
 *     the recorded client-directed exception, same scoping as the
 *     AI-Excellence and Our-Process replicas.
 *   • Content is NEVER the reference's: our own case studies, our own
 *     logos/artwork, the honest fact-strip figures already published on
 *     each /case-studies/<slug> page.
 *   • Motion: one quiet entrance per block (fade + 24px rise), tabs and
 *     panels swap without animation cost; fully disabled under
 *     prefers-reduced-motion. Buttons carry the site's standard focus
 *     ring; tabs are a real ARIA tablist with arrow-key support.
 */

const EASE = [0.22, 1, 0.36, 1] as const;

const reveal = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.65, ease: EASE },
  }),
};

type CaseStory = {
  /** blue kicker over the title — the reference's "AI & ML, LMS" slot */
  category: string;
  title: string;
  description: string;
  /** wordmark/square art shown inside the #f8f8f8 tab tile */
  tileImage: string;
  tileAlt: string;
  tileFit: "cover" | "contain";
  /** the large media block (the reference's 486px photo slot) */
  image: string;
  imageAlt: string;
  href: string;
  stats: { value: string; label: string }[];
};

const CASES: CaseStory[] = [
  {
    category: "E-commerce, Multivendor",
    title: "Chatta Metro — hyper-local multivendor e-commerce for Chattogram",
    description:
      "A 25-page multivendor commerce platform: vendor onboarding at 0% commission, one reusable storefront template for every seller, edge delivery on Cloudflare Workers, and a serverless Postgres backbone with automated weekly backups.",
    tileImage: "/case-studies/chattametro/logo-home.png",
    tileAlt: "Chatta Metro",
    tileFit: "cover",
    image: "/case-studies/chattametro/logo-home.png",
    imageAlt: "Chatta Metro brand artwork",
    href: "/case-studies/chattametro",
    stats: [
      { value: "0%", label: "seller commission — the onboarding promise" },
      { value: "24h", label: "doorstep delivery promise across Chattogram" },
    ],
  },
  {
    category: "POS, SaaS",
    title: "Shamlai — the offline-first Bengali POS that never loses the খাতা",
    description:
      "A shop-management SaaS for Bangladesh's small and medium stores: POS sales, বাকির-খাতা, inventory and reports — all in Bengali, all running without internet. One atomic 7-table transaction per sale, AI that answers from the shop's own data.",
    tileImage: "/products/shamlai/shamlai-logo.png",
    tileAlt: "Shamlai",
    tileFit: "cover",
    image: "/products/shamlai/landing.jpg",
    imageAlt: "Shamlai app landing screen",
    href: "/case-studies/shamlai",
    stats: [
      { value: "7", label: "tables in one atomic sale transaction" },
      { value: "100%", label: "Bengali UI — টাকা-পয়শায়, ঢাকা-ঘড়িতে" },
    ],
  },
  {
    category: "LegalTech, Legal AI",
    title: "Ainangon — Bangladesh's first AI-driven chamber management and Legal AI",
    description:
      "The complete digital command centre for Bangladesh's chambers and courts: 1,687 laws and 7,016 Supreme Court judgments in one corpus, an AI judgment synthesizer, statute-true calculators and a full law library in Bangla and English.",
    tileImage: "/products/ainangon/app-cases.png",
    tileAlt: "Ainangon",
    tileFit: "contain",
    image: "/products/ainangon/app-dashboard.png",
    imageAlt: "Ainangon dashboard screen",
    href: "/case-studies/ainangon",
    stats: [
      { value: "1,687", label: "laws in the corpus" },
      { value: "7,016", label: "Supreme Court judgments" },
    ],
  },
];

export function HomeCaseStudies() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const story = CASES[active];

  const onTabKeyDown = (e: React.KeyboardEvent, i: number) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next =
      e.key === "ArrowRight"
        ? (i + 1) % CASES.length
        : (i - 1 + CASES.length) % CASES.length;
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id="case-studies" className="cs-rep-section" data-header-theme="light">
      <div className="cs-rep-inner">
        {/* header row — heading + lead left, see-all pill right */}
        <div className="cs-rep-head">
          <div>
            <motion.h2
              variants={reduce ? undefined : reveal}
              initial={reduce ? "show" : "hidden"}
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              custom={0}
              className="cs-rep-h2"
            >
              Case Studies
            </motion.h2>
            <motion.p
              variants={reduce ? undefined : reveal}
              initial={reduce ? "show" : "hidden"}
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              custom={1}
              className="cs-rep-lead"
            >
              Case studies that show how our own software, built end-to-end
              in-house, performs in real production.
            </motion.p>
          </div>
          <motion.div
            variants={reduce ? undefined : reveal}
            initial={reduce ? "show" : "hidden"}
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            custom={2}
          >
            <Link href="/case-studies" className="cs-rep-pill">
              See all Case Studies
            </Link>
          </motion.div>
        </div>

        {/* client-logo tab strip — the selected tile rides a 3px blue rule */}
        <motion.div
          variants={reduce ? undefined : reveal}
          initial={reduce ? "show" : "hidden"}
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          custom={3}
          className="cs-rep-tabs-wrap"
        >
          <div className="cs-rep-tabs" role="tablist" aria-label="Featured case studies">
            {CASES.map((c, i) => (
              <button
                key={c.href}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`cs-rep-tab-${i}`}
                aria-selected={i === active}
                aria-controls="cs-rep-panel"
                tabIndex={i === active ? 0 : -1}
                onClick={() => setActive(i)}
                onKeyDown={(e) => onTabKeyDown(e, i)}
                className={`cs-rep-tab${i === active ? " is-active" : ""}`}
              >
                <Image
                  src={c.tileImage}
                  alt={c.tileAlt}
                  width={120}
                  height={78}
                  className={c.tileFit === "cover" ? "cs-rep-tabimg-cover" : "cs-rep-tabimg-contain"}
                />
              </button>
            ))}
          </div>
        </motion.div>

        {/* the featured panel — image left, story right (80px gap) */}
        <motion.div
          key={story.href}
          variants={reduce ? undefined : reveal}
          initial={reduce ? "show" : "hidden"}
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          custom={4}
          className="cs-rep-panel"
          role="tabpanel"
          id="cs-rep-panel"
          aria-labelledby={`cs-rep-tab-${active}`}
        >
          <div className="cs-rep-media">
            <Image
              src={story.image}
              alt={story.imageAlt}
              fill
              sizes="(max-width: 768px) 100vw, 42vw"
              className="object-cover"
            />
          </div>

          <div className="cs-rep-body">
            <h3 className="cs-rep-cat">{story.category}</h3>
            <p className="cs-rep-title">
              <Link href={story.href} className="hover:text-orange-brand transition-colors">
                {story.title}
              </Link>
            </p>
            <p className="cs-rep-desc">{story.description}</p>
            <Link href={story.href} className="cs-rep-view group">
              View Case Study
              <svg
                aria-hidden="true"
                viewBox="0 0 16 16"
                fill="none"
                className="h-[14px] w-[14px] transition-transform group-hover:translate-x-1"
              >
                <path
                  d="M2 8h11M9 3.5 13.5 8 9 12.5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>

            <div className="cs-rep-divider" aria-hidden="true" />

            <div className="cs-rep-stats">
              {story.stats.map((s) => (
                <div key={s.label}>
                  <p className="cs-rep-statnum">{s.value}</p>
                  <p className="cs-rep-statlabel">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
