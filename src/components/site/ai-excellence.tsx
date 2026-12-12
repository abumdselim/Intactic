"use client";

import { motion, useReducedMotion } from "framer-motion";

/**
 * "AI-Driven Development Excellence" — a verbatim replica of
 * reference design's section of the same name (client request,
 * 2026-12-08: "reference design এর AI-Driven Development Excellence
 * সেকশনটা হুবুহু ক্লোন করতে হবে আমাদের এখানে। একদম প্রফেশনালি… মোবাইল ও
 * পিসি সহ সকল ভিউতে সেকশনটা একদম হুবুহু reference design এর মতোই
 * রেস্পন্সিভ হতে হবে"), seated directly ABOVE "Personalized for every
 * industry." on the home page.
 *
 * Replica fidelity — every value below was measured off the live
 * reference (DOM + computed styles at 390/640/767/768/1024/1200/1440):
 *   • CANVAS #f5f8fb (light blue-gray), inner max-width 1320px,
 *     paddings 60/15 mobile → 80/24 @768 → 100/60 @1200.
 *   • MAIN ROW — two columns, gap 150px @768+ (column split 48:52,
 *     matching the reference's rendered 559/611px at 1440); wraps to
 *     ONE column under 768px with a 40px gap — the reference's own
 *     breakpoint and rhythm.
 *   • LEFT — display heading (Manrope 500, fluid clamp 36→62px,
 *     letter-spacing -2.48px, #11172c, wraps to 3 lines), lead
 *     paragraph (#496d7c, 18→20px), the orange "Let's Talk" pill
 *     (#fbaf32, black 16/700, 12×20 padding, radius 40) and the team
 *     photo (800×830, full column width).
 *   • RIGHT — four stat groups: the huge number (40→72px, 700 weight)
 *     carrying a 3px #e6eff5 underline under the digits, the "/ label"
 *     beside it (16/700), then the info title (#11172c, 28→36px,
 *     -0.5px) and body (#496d7c, 16→18px); 60px between groups.
 *     2026-12-12 (client request, marked screenshots): the digits AND
 *     the "/ labels" draw in the brand deep navy (--navy-deep) — the
 *     orange digits (2026-12-08) and the reference's #4992c1 labels
 *     retire; owned in globals.css (.ai-exc-stat-num / -label).
 *   • BOTTOM ROW — 2px #e6eff5 top rule, two equal columns (gap 150):
 *     "10X Faster Delivery" behind a 2px left border, and the two icon
 *     badges (shield-lock, medal) split by a 2px divider.
 *     2026-12-12 (client request, marked screenshot): the 10X left rule
 *     and both badge icons join the same brand deep navy — the rule in
 *     globals.css, the icons via stroke="currentColor" + color on
 *     .ai-exc-badge-icon.
 *   • TYPOGRAPHY — Manrope (the reference's family), scoped to this
 *     section via --font-manrope (layout.tsx); the rest of the site
 *     stays Plus Jakarta Sans.
 *   • The reference's ::before dot-pattern SVG is white at 50% over
 *     #f5f8fb — literally invisible on the live site — and is
 *     therefore not replicated.
 *
 * House deviations (recorded): the team photo is OUR OWN generated
 * image (the reference's office photo is their brand asset — never
 * copied; 2026-12-12, round 3: the humanoid-robot concept was retired
 * per client report — brainstation-23.com places authentic candid
 * corporate photography, so the slot now carries two real engineers
 * around an analytics dashboard, natural window light), and the two
 * badges are house-drawn line icons in the reference's visual
 * language (48-grid, 2.5 stroke, #4992c1). The
 * "Let's Talk" pill links to /contact and gains the site's standard
 * focus ring + a quiet hover (the reference has no hover state).
 */

/** Reveal ease — the site-wide butter curve (§2.1.4). */
const EASE = [0.22, 1, 0.36, 1] as const;

const reveal = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.07, duration: 0.6, ease: EASE },
  }),
};

/** The four metric groups — copy verbatim from the reference section. */
const STATS = [
  {
    value: "70%",
    label: "/ Faster Development",
    title: "Intelligent Coding",
    text: "AI-powered code synthesis and auto-completion reduce manual effort while maintaining enterprise-grade standards.",
  },
  {
    value: "99.9%",
    label: "/ Defect-Free Releases",
    title: "Bulletproof QA",
    text: "Self-learning test suites detect bugs early, with automated fixes for flawless deployments.",
  },
  {
    value: "40%",
    label: "/ Higher Efficiency",
    title: "Peak Performance",
    text: "ML algorithms optimize resource allocation, predict scaling needs, and eliminate bottlenecks in real-time.",
  },
  {
    value: "90%",
    label: "/ Faster Deployments",
    title: "Zero-Downtime DevOps",
    text: "AI-driven CI/CD pipelines automate rollbacks and canary releases for seamless updates.",
  },
] as const;

/* ── Badge icons — house-drawn line icons in the reference's language
   (48 viewBox, 2.5 round stroke). 2026-12-12: stroke rides
   currentColor — .ai-exc-badge-icon paints both badges in the brand
   deep navy. */

function IconShieldLock() {
  return (
    <svg
      width="48"
      height="48"
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className="ai-exc-badge-icon"
    >
      {/* shield outline */}
      <path
        d="M24 4.5C19.2 7.2 14.1 8.6 8.5 8.8V21.6C8.5 31.4 14.6 38.9 24 43.5C33.4 38.9 39.5 31.4 39.5 21.6V8.8C33.9 8.6 28.8 7.2 24 4.5Z"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* padlock body */}
      <path
        d="M18 26.5C18 24.6 19.1 23.5 21 23.5H27C28.9 23.5 30 24.6 30 26.5V30.5C30 32.4 28.9 33.5 27 33.5H21C19.1 33.5 18 32.4 18 30.5V26.5Z"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* shackle */}
      <path
        d="M20.5 23.5V20.5C20.5 18.6 22.1 17 24 17C25.9 17 27.5 18.6 27.5 20.5V23.5"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {/* keyhole dot */}
      <path
        d="M24 27.5V29.5"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IconMedal() {
  return (
    <svg
      width="48"
      height="48"
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className="ai-exc-badge-icon"
    >
      {/* medal ring */}
      <path
        d="M24 30.5C30.9036 30.5 36.5 24.9036 36.5 18C36.5 11.0964 30.9036 5.5 24 5.5C17.0964 5.5 11.5 11.0964 11.5 18C11.5 24.9036 17.0964 30.5 24 30.5Z"
        stroke="currentColor"
        strokeWidth="2.5"
      />
      {/* star inside */}
      <path
        d="M24 11.5L25.9 15.4L30.2 16L27.1 19L27.8 23.3L24 21.3L20.2 23.3L20.9 19L17.8 16L22.1 15.4L24 11.5Z"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* left ribbon */}
      <path
        d="M16.5 28L13.5 41.5L19 39.5L22.5 43.5L24.5 30.5"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* right ribbon */}
      <path
        d="M31.5 28L34.5 41.5L29 39.5L25.5 43.5"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function AIExcellence() {
  const reduce = useReducedMotion();

  return (
    <section
      id="ai-excellence"
      data-header-theme="light"
      className="ai-exc-section"
    >
      <div className="ai-exc-inner">
        <div className="ai-exc-main">
          {/* ── left column: heading, lead, CTA, photo ── */}
          <div className="ai-exc-left">
            <motion.h2
              variants={reveal}
              initial={reduce ? "show" : "hidden"}
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              custom={0}
              className="ai-exc-title"
            >
              AI-Driven Development Excellence
            </motion.h2>

            <motion.p
              variants={reveal}
              initial={reduce ? "show" : "hidden"}
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              custom={1}
              className="ai-exc-lead"
            >
              We integrate cutting-edge AI across the development
              lifecycle—delivering solutions 10X faster with unmatched
              reliability. Our engineers augment human expertise with AI to
              automate, optimize, and future-proof your software.
            </motion.p>

            <motion.div
              variants={reveal}
              initial={reduce ? "show" : "hidden"}
              whileInView="show"
              viewport={{ once: true, margin: "-60px" }}
              custom={2}
            >
              <a href="/contact" className="ai-exc-btn">
                Let&rsquo;s Talk
              </a>
            </motion.div>

            <motion.figure
              variants={reveal}
              initial={reduce ? "show" : "hidden"}
              whileInView="show"
              viewport={{ once: true, margin: "-60px" }}
              custom={3}
              className="ai-exc-figure"
            >
              {/* our own generated image in the reference's slot — the
                  reference's office photo is their brand asset (800×830);
                  2026-12-12: engineers + AI dashboard replace the retired
                  humanoid-robot concept (client: brainstation-23.com is the
                  style reference — authentic candid corporate photography) */}
              <img
                src="/images/ai-excellence-team.webp"
                alt="Software engineer pointing at an analytics dashboard on a monitor while a colleague looks on in a bright modern office"
                width={800}
                height={830}
                loading="lazy"
                decoding="async"
                draggable={false}
              />
            </motion.figure>
          </div>

          {/* ── right column: the four metric groups ── */}
          <div className="ai-exc-right">
            {STATS.map((stat, i) => (
              <motion.div
                key={stat.value}
                variants={reveal}
                initial={reduce ? "show" : "hidden"}
                whileInView="show"
                viewport={{ once: true, margin: "-60px" }}
                custom={i}
                className="ai-exc-stat"
              >
                <div className="ai-exc-stat-row">
                  <span className="ai-exc-stat-num">{stat.value}</span>
                  <span className="ai-exc-stat-label">{stat.label}</span>
                </div>
                <div className="ai-exc-stat-info">
                  <h3>{stat.title}</h3>
                  <p>{stat.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ── bottom row: 10X statement + the two badges ── */}
        <motion.div
          variants={reveal}
          initial={reduce ? "show" : "hidden"}
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          custom={1}
          className="ai-exc-bottom"
        >
          <div className="ai-exc-tenx">
            <h3>10X Faster Delivery</h3>
            <p>
              Our world-class engineers leverage cutting-edge AI to deliver
              solutions 10X faster without compromising quality.
            </p>
          </div>

          <div className="ai-exc-badges">
            <div className="ai-exc-badge ai-exc-badge-ip">
              <IconShieldLock />
              <h3>100% IP Protection</h3>
            </div>
            <div className="ai-exc-badge ai-exc-badge-talent">
              <IconMedal />
              <h3>Top 1% Talent</h3>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
