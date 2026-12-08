"use client";

import { motion, useReducedMotion } from "framer-motion";

/**
 * "How we work together" — the engagement-model section (client request,
 * 2026-12-08; refined same day: "এই পুরো সেকশনটাকেই হতে হবে সাদা
 * বাকগ্রাউন্ডের উপরে… ইন্ড্রাস্ট্রি সেকশনের পরে আলাদা একটা স্বাধীন
 * সেকশন… উপশিরোনাম Our engagement model দেখানোর দরকার নাই… মধ্যের ছবিটা
 * আরো প্রফেশনাল এবং অনেক বেশি বাস্তব হতে হবে"):
 *
 *   • WHITE CANVAS — the WHOLE section sits on solid white (the Cefalo
 *     reference's light surface): navy display heading, ink-gray body,
 *     `data-header-theme="light"` so the floating pill inverts to ink
 *     while this section is under it. An independent section AFTER
 *     industries — dark → white → FAQ's light blue rhythm.
 *   • NO eyebrow — the subtitle is retired; the heading opens the
 *     column directly.
 *   • Layout — one grid: stacked on phones (heading → intro → photo →
 *     steps, the mobile reference's order), two columns from md — the
 *     device split is 640px, so tablets get the PC two-column layout
 *     (client request, 2026-12-08). The left column is `md:sticky`
 *     so the intro holds while the four steps scroll — disabled under
 *     prefers-reduced-motion (framer handles only the reveals here).
 *   • Step cards — the reference's light-gray cards on the white
 *     surface: cream (#f5f3ef) surfaces with navy copy, big ghost number
 *     on the left, sharp corporate 6px radius, NO shadow (site rule).
 *     On hover the ghost number warms to the brand orange.
 *   • Copy — rewritten in the house voice ("you direct the day-to-day,
 *     we carry the employment, HR and the local follow-up"), NOT copied
 *     from the reference; the four-step subject matter is identical.
 *   • Visual — a commissioned PHOTOREALISTIC piece (public/images/
 *     work-together.webp): a real-looking BANGLADESHI engineering team
 *     collaborating around a code screen in a bright Dhaka office —
 *     Bengali faces, premium corporate photography. Client request,
 *     2026-12-08: "প্রধানত আমরা বাংলাদেশী কোম্পানি, তাই বাংলাদেশী
 *     চেহারা এখানে থাকা আবশ্যক" — the previous generic-Asian cast is
 *     retired. SAME-DAY REFINEMENT (client: "চেহারা উজ্জ্বল হাসিযুক্ত,
 *     চেহারা প্রাণবন্ত, এবং ড্রেসাপ থাকবে ক্যাজুয়াল কিন্তু খুবই
 *     পরিপাটি"): the cast was regenerated — every face is now BRIGHT
 *     and NATURALLY SMILING, vibrant and lively (the dull/gloomy
 *     expressions are gone), and the dress is casual but IMPECCABLY
 *     NEAT — pressed shirts, clean fitted polos, tidy modern kurtas,
 *     no wrinkles, put-together. Lazy, intrinsic size = zero layout
 *     shift, hairline navy frame, 6px radius.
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
 * needs → find the right people → help you get started → ongoing
 * collaboration), written in Intactic's own voice. */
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
      data-header-theme="light"
      className="relative overflow-hidden bg-white text-navy-deep"
    >
      <div className="relative mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
        <div className="grid gap-14 md:grid-cols-[1fr_1.1fr] md:gap-16 lg:gap-20">
          {/* left column — display heading, editorial intro and the
              photorealistic visual; sticky on PC so the intro holds while
              the steps scroll (static under reduced motion) */}
          <motion.div
            variants={blockReveal}
            initial={reduce ? "show" : "hidden"}
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            custom={0}
            className="md:sticky md:top-32 md:self-start"
          >
            <h2 className="font-heading text-4xl font-semibold leading-[1.08] tracking-tight text-navy-deep md:text-6xl">
              How we work{" "}
              <span className="text-navy/40">together.</span>
            </h2>

            <p className="mt-6 max-w-[52ch] font-light leading-relaxed text-navy/75">
              Intactic developers join your team as your own — you direct
              the day-to-day, while we carry the recruiting, employment, HR
              and the local follow-up. One clear process, from the first
              conversation to a team that keeps growing with you.
            </p>

            {/* the commissioned piece — photorealistic corporate
                photography (the client's realism bar); sharp 6px edge,
                hairline navy frame, no shadow */}
            <img
              src="/images/work-together.webp"
              alt="Photograph of Intactic's smiling Bangladeshi engineering team in neat smart-casual attire, collaborating around a code screen in a bright modern Dhaka office."
              width={1344}
              height={768}
              loading="lazy"
              decoding="async"
              draggable={false}
              className="mt-10 w-full max-w-[560px] select-none rounded-[6px] border border-navy/10 object-cover"
            />
          </motion.div>

          {/* right column — the four numbered step cards, the reference's
              light-gray-on-white contrast; reveal staggered top to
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
