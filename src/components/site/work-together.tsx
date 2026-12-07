"use client";

import { motion, useReducedMotion } from "framer-motion";

/**
 * "How we work together" — the engagement-model section (client request,
 * 2026-12-08: "ইন্ড্রাস্ট্রি সেকশনের পরে একটা নতুন সেকশন ডিজাইন করতে হবে…
 * মোবাইল পিসি এবং সকল ডীভাইসের জন্যে রেস্পন্সিভ", the Cefalo-style
 * numbered-steps layout: intro + visual LEFT, four numbered step cards
 * RIGHT; copy written in Intactic's own tone, subject matter unchanged).
 *
 *   • Layout — one grid: stacked on phones/tablets (intro → visual →
 *     steps, the mobile reference's order), two columns from lg (intro +
 *     visual left, steps right, the PC reference's order). The left
 *     column is `lg:sticky` so the intro stays in view while the four
 *     steps scroll — a quiet corporate touch, disabled under
 *     prefers-reduced-motion (framer handles only the reveals here).
 *   • Step cards — the reference's light-card-on-dark-canvas contrast:
 *     cream (#f5f3ef) surfaces with navy copy, big ghost number on the
 *     left (the mobile reference's gray numerals), sharp corporate
 *     6px radius, NO shadow (the site's standing rule). On hover the
 *     ghost number warms to the brand orange — the ONE accent, solid.
 *   • Copy — rewritten in the house voice ("you direct the day-to-day,
 *     we carry the employment, HR and the local follow-up"), NOT copied
 *     from the reference; the four-step subject matter is identical.
 *   • Visual — the isometric brand-artwork set's language (navy canvas,
 *     amber bloom, glow): a generated collaboration piece commissioned
 *     for this section (public/images/work-together.webp), lazy WebP
 *     with intrinsic size = zero layout shift.
 *   • entrance: fade + rise per block, staggered, once on scroll into
 *     view — fully disabled under prefers-reduced-motion.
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

/** The four steps — subject matter per the client's reference (clarify
 *  needs → find the right people → help you get started → ongoing
 *  collaboration), written in Intactic's own voice. */
const STEPS = [
  {
    n: "01",
    title: "We map what you need",
    body: "Roles, skills, team shape, budget, start date and the way you like to run things — we ask the questions first, so the engagement starts from a picture both of us trust.",
  },
  {
    n: "02",
    title: "We bring the right people",
    body: "We shortlist from the top 1% of our talent pool — or open a targeted hunt when your stack demands it. The final call on who joins your team is always yours.",
  },
  {
    n: "03",
    title: "We set you up for a strong start",
    body: "Onboarding, tooling, access and rituals are ready before day one, so your new developer walks in with the same information, tools and meetings as the rest of your team.",
  },
  {
    n: "04",
    title: "We stay in it for the long run",
    body: "You manage the work directly; we carry the employment, HR and local follow-up behind it — and the team scales up or down whenever the roadmap says so.",
  },
] as const;

export function WorkTogether() {
  const reduce = useReducedMotion();

  return (
    <section
      id="how-we-work"
      data-header-theme="dark"
      className="relative overflow-hidden bg-navy-deep text-white"
    >
      <div className="relative mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          {/* left column — eyebrow, display heading, editorial intro and
              the commissioned isometric visual; sticky on PC so the intro
              holds while the steps scroll (static under reduced motion) */}
          <motion.div
            variants={blockReveal}
            initial={reduce ? "show" : "hidden"}
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            custom={0}
            className="lg:sticky lg:top-32 lg:self-start"
          >
            <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/60">
              <span aria-hidden="true" className="bg-orange-brand h-px w-4 shrink-0" />
              Our engagement model
            </p>

            <h2 className="font-heading mt-5 text-4xl font-semibold leading-[1.08] tracking-tight text-white md:text-6xl">
              How we work{" "}
              <span className="text-white/50">together.</span>
            </h2>

            <p className="mt-6 max-w-[52ch] font-light leading-relaxed text-white/85">
              Intactic developers join your team as your own — you direct
              the day-to-day, while we carry the recruiting, employment, HR
              and the local follow-up. One clear process, from the first
              conversation to a team that keeps growing with you.
            </p>

            {/* the commissioned piece — the site's isometric brand-artwork
                language (navy canvas, amber bloom, glow); sharp 6px edge,
                hairline frame, no shadow */}
            <img
              src="/images/work-together.webp"
              alt="Isometric illustration of two partners shaking hands on a glass platform in front of a glowing product screen — Intactic joining a client's team."
              width={1344}
              height={768}
              loading="lazy"
              decoding="async"
              draggable={false}
              className="mt-10 w-full max-w-[560px] select-none rounded-[6px] border border-white/10 object-cover"
            />
          </motion.div>

          {/* right column — the four numbered step cards, the reference's
              light-card-on-dark-canvas contrast; reveal staggered top to
              bottom */}
          <ol className="flex flex-col gap-4 md:gap-5">
            {STEPS.map((step, i) => (
              <motion.li
                key={step.n}
                variants={blockReveal}
                initial={reduce ? "show" : "hidden"}
                whileInView="show"
                viewport={{ once: true, margin: "-60px" }}
                custom={i + 1}
                className="group rounded-[6px] bg-cream p-6 text-navy md:p-8"
              >
                <div className="flex items-start gap-5 md:gap-8">
                  <span
                    aria-hidden="true"
                    className="font-heading text-[2.5rem] font-semibold leading-none text-navy/20 transition-colors duration-300 group-hover:text-orange-brand md:text-[3rem]"
                  >
                    {step.n}
                  </span>
                  <div>
                    <h3 className="font-heading text-lg font-semibold tracking-tight text-navy-deep md:text-[22px]">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-[14.5px] leading-relaxed text-navy/70 md:text-[15px]">
                      {step.body}
                    </p>
                  </div>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
