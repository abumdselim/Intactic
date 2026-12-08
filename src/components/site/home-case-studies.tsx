"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";

/**
 * "Case Studies" — the HOME preview section (client request, 2026-12-08:
 * "ব্রেইন স্টেশনের ডীজাইনের আদলে How we work together. সেকশনের ঠিক আগে
 * কেস স্টাডীস সেকশনটা বসবে").
 *
 * The reference site's home case-study block (brainstation-23.com,
 * reviewed 2026-12-08): one big featured card per story — a large image
 * panel on one side, and on the other the topic chips → the story title
 * → one paragraph → "View Case Study ↗" → two big stat figures. The
 * rhythm here is rebuilt in the house language, never its artwork:
 *
 *   • LIGHT CANVAS (#d9eaf3 — the /case-studies index surface) so the
 *     home rhythm runs dark flagship → light cases → white engagement.
 *   • Cards alternate the media panel left/right (the reference stacks
 *     one featured story; alternating keeps three stories scannable).
 *   • Media panel — navy, the product's real logo (same artwork the
 *     flagship cards carry), hairline frame, no shadow (site rule).
 *   • Stats — the honest figures from each case study's own fact strip
 *     (grounded in the product repos; see case-studies/data.ts).
 *   • entrance: fade + rise per block, once on scroll into view —
 *     fully disabled under prefers-reduced-motion.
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

type CaseCard = {
  title: string;
  description: string;
  topics: string[];
  image: string;
  imageAlt: string;
  /** Square art fills the panel; wide wordmarks letterbox on it. */
  fit: "cover" | "contain";
  href: string;
  stats: { value: string; label: string }[];
};

const CASES: CaseCard[] = [
  {
    title: "Chatta Metro — hyper-local multivendor e-commerce for Chattogram",
    description:
      "A 25-page multivendor commerce platform: vendor onboarding at 0% commission, one reusable storefront template for every seller, edge delivery on Cloudflare Workers, and a serverless Postgres backbone with automated weekly backups.",
    topics: ["Multivendor", "Edge delivery", "Serverless database"],
    image: "/case-studies/chattametro/logo-home.png",
    imageAlt: "Chatta Metro logo",
    fit: "cover",
    href: "/case-studies/chattametro",
    stats: [
      { value: "0%", label: "seller commission — the onboarding promise" },
      { value: "24h", label: "doorstep delivery promise across Chattogram" },
    ],
  },
  {
    title: "Shamlai — the offline-first Bengali POS that never loses the খাতা",
    description:
      "A shop-management SaaS for Bangladesh's small and medium stores: POS sales, বাকির-খাতা, inventory and reports — all in Bengali, all running without internet. One atomic 7-table transaction per sale, AI that answers from the shop's own data.",
    topics: ["Offline-first", "POS", "AI assistant"],
    image: "/products/shamlai/shamlai-logo.png",
    imageAlt: "Shamlai logo",
    fit: "contain",
    href: "/case-studies/shamlai",
    stats: [
      { value: "7", label: "tables in one atomic sale transaction" },
      { value: "100%", label: "Bengali UI — টাকা-পয়শায়, ঢাকা-ঘড়িতে" },
    ],
  },
  {
    title: "Ainangon — Bangladesh's first AI-driven chamber management and Legal AI",
    description:
      "The complete digital command centre for Bangladesh's chambers and courts: 1,687 laws and 7,016 Supreme Court judgments in one corpus, an AI judgment synthesizer, statute-true calculators and a full law library in Bangla and English.",
    topics: ["LegalTech", "Legal AI", "Corpus search"],
    image: "/products/ainangon/ainangon-logo.png",
    imageAlt: "Ainangon logo",
    fit: "contain",
    href: "/case-studies/ainangon",
    stats: [
      { value: "1,687", label: "laws in the corpus" },
      { value: "7,016", label: "Supreme Court judgments" },
    ],
  },
];

export function HomeCaseStudies() {
  const reduce = useReducedMotion();

  return (
    <section id="case-studies" className="bg-[#d9eaf3] py-16 md:py-24">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        {/* heading row — heading left, "view all" right */}
        <motion.div
          variants={reduce ? undefined : reveal}
          custom={0}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <p className="text-orange-brand text-[13px] font-semibold uppercase tracking-[0.18em]">
              Case studies
            </p>
            <h2 className="font-heading mt-2 text-2xl font-semibold leading-tight text-navy-deep md:text-3xl lg:text-4xl">
              The evidence, in production.
            </h2>
          </div>
          <Link
            href="/case-studies"
            className="text-navy-deep/70 hover:text-navy-deep group inline-flex shrink-0 items-center gap-2 text-[14px] font-semibold transition-colors"
          >
            View all case studies
            <span
              aria-hidden="true"
              className="transition-transform group-hover:translate-x-1"
            >
              →
            </span>
          </Link>
        </motion.div>

        {/* the featured cards — media panel alternates sides */}
        <div className="mt-10 flex flex-col gap-8 md:mt-14 md:gap-10">
          {CASES.map((c, i) => (
            <motion.article
              key={c.href}
              variants={reduce ? undefined : reveal}
              custom={i + 1}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              className="grid overflow-hidden rounded-3xl border border-navy-deep/10 bg-white md:grid-cols-2"
            >
              {/* media panel */}
              <div
                className={`relative min-h-[240px] bg-navy-deep sm:min-h-[300px] md:min-h-[360px] ${
                  i % 2 === 1 ? "md:order-2" : ""
                }`}
              >
                <Image
                  src={c.image}
                  alt={c.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className={
                    c.fit === "cover"
                      ? "object-cover"
                      : "object-contain p-8 sm:p-10"
                  }
                />
              </div>

              {/* content panel */}
              <div className="flex flex-col justify-center p-6 sm:p-8 md:p-10">
                <div className="flex flex-wrap gap-2">
                  {c.topics.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-navy-deep/15 bg-[#d9eaf3] px-3 py-1 text-[12px] font-medium text-navy-deep/80"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <h3 className="font-heading mt-4 text-xl font-semibold leading-snug text-navy-deep md:text-2xl">
                  <Link href={c.href} className="hover:text-orange-brand transition-colors">
                    {c.title}
                  </Link>
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-navy-deep/70">
                  {c.description}
                </p>
                <Link
                  href={c.href}
                  className="text-orange-brand group mt-5 inline-flex w-fit items-center gap-2 text-[14px] font-semibold"
                >
                  Read the case study
                  <span
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-1"
                  >
                    →
                  </span>
                </Link>

                {/* the reference's big stat figures — honest facts only */}
                <div className="mt-7 grid grid-cols-2 gap-6 border-t border-navy-deep/10 pt-6">
                  {c.stats.map((s) => (
                    <div key={s.label}>
                      <p className="font-heading text-orange-brand text-3xl font-semibold md:text-4xl">
                        {s.value}
                      </p>
                      <p className="mt-1 text-[13px] leading-snug text-navy-deep/65">
                        {s.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
