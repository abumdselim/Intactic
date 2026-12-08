"use client";

import { motion, useReducedMotion } from "framer-motion";

/**
 * "Our Process: AI-Optimized, Transparent, Scalable" — a verbatim replica
 * of brainstation-23.com's section of the same name (client request,
 * 2026-12-08: "Brainstation-23.com এর Our Process: AI-Optimized,
 * Transparent, Scalable সেকশনটা আমরা আমাদের এখানে একদম হুবহু চাই…
 * মোটামুটি এই সেকশনটার পুরোটাই ক্লোন হয়ে আমাদের এখানে আসবে এবং সেকশনটা
 * আমাদের এইখানে Industries সেকশনের পরে বসবে"), seated directly BELOW
 * "Personalized for every industry." on the home page.
 *
 * Replica fidelity — every value below was measured off the live
 * reference (DOM + computed styles probed at 320/360/390/640/767/768/
 * 1024/1040/1100/1280/1440/1920):
 *   • TWO-TREE ARCHITECTURE — the reference itself ships two DOM blocks
 *     (a desktop one and a mobile one) swapped at 768px; this replica
 *     keeps that exact behavior (§0 device isolation: a rule for one
 *     view can never touch the other).
 *   • ≥1025 — inner max 1320 centered, ROW: head column 55% / steps 45%
 *     of (content − 80px gap) — implemented as calc(55% - 44px); the
 *     four steps stack at 96px; section pads 60/100.
 *   • 768–1024 — the reference's stacked mode: head block above, four
 *     full-width cards below (80px gaps); pads 24/80.
 *   • <768 — the reference's mobile mode: h2 → photo → sub, four cards,
 *     CTA at the very bottom; pads 15/60; inner gap 60; photo gaps 40/20.
 *   • TYPE — the reference's own fluid scale (identical to the AI
 *     section's reference — the same BS23 design system): h2 clamp
 *     (36px, 26.85+2.4413vw, 62px) / lh clamp(44px, 34.14+2.6296vw,
 *     72px), ls -2.48px; sub & kicker clamp(18px, 17.3+0.1879vw, 20px);
 *     statement clamp(28px, 25.18+0.7513vw, 36px), ls -0.5px; bullets
 *     clamp(16px, 15.3+0.1879vw, 18px). Canvas #f5f8fb, Manrope.
 *   • CARD — icon 40/45/48 by range; meta row: the reference's "Step N"
 *     watermark chip (#f8f8f8 on #f5f8fb — invisible by design, kept
 *     verbatim: it sets the blue kicker's start x and still reads to
 *     screen readers), then the blue kicker #4992c1; statement #11172c;
 *     bullet list inset 8/12px with a #496d7c dot (1.25em × 1em of
 *     4/5/6px by range, 6px clear of the text).
 *   • CTA — the reference's orange pill (#fbaf32, black 16/700, 12×20,
 *     radius 40, 48px tall), left-aligned.
 *
 * House deviations (recorded): the photo is OUR OWN generated image in
 * the reference's approach — their office photo is their brand asset
 * and was never copied (987×1024 ≈ their 1740×1806's 0.9635 ratio);
 * the four step icons are house-drawn line icons in the reference's
 * visual language (48-grid, 2.5 round stroke, #4992c1: chip+lens,
 * team hierarchy, shield-check, rocket) at the reference's exact sizes;
 * the bullet dot is a plain circle (the reference's superellipse is
 * indistinguishable at 4–7px); the CTA links to /contact and gains the
 * site's standard focus ring + a quiet hover (the reference has no
 * hover state).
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

/** The four process steps — copy verbatim from the reference section. */
const STEPS = [
  {
    no: "Step 1",
    kicker: "AI-Powered Discovery Audit",
    statement: "Zero-risk assessment, tailored roadmap",
    bullets: [
      "Free 60-min strategy session to analyze your tech stack",
      "AI-driven scoping tool estimates time/cost savings",
      "Receive a GDPR/ISO 27001-compliant project blueprint",
    ],
  },
  {
    no: "Step 2",
    kicker: "Hybrid Team Onboarding",
    statement: "Right talent + AI tools from day one",
    bullets: [
      "Match with vetted engineers (800+ experts)",
      "AI-augmented sprint planning for 30% faster kickoff",
      "Dedicated PM + automated progress dashboards",
    ],
  },
  {
    no: "Step 3",
    kicker: "Build with AI Guardrails",
    statement: "Code, test, deploy—smarter",
    bullets: [
      "AI pair-programming assistants (70% faster dev)",
      "Self-healing test suites (99.9% reliability)",
      "Real-time compliance checks (ISO 27001 baked in)",
    ],
  },
  {
    no: "Step 4",
    kicker: "Scale with Confidence",
    statement: "Your growth, automated",
    bullets: [
      "AI-optimized cloud deployment",
      "Continuous performance monitoring + predictive scaling",
      "90-day post-launch support with AI-driven analytics",
    ],
  },
] as const;

/* ── Step icons — house-drawn line icons in the reference's language
   (48 viewBox, 2.5 round stroke, #4992C1), one per step, at the
   reference's exact rendered sizes (40/45/48 by range). */

function IconChipLens() {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className="op-card__svg">
      {/* chip body + inner die */}
      <rect x="4.5" y="13.5" width="21" height="21" rx="4.5" stroke="#4992C1" strokeWidth="2.5" />
      <rect x="10.5" y="19.5" width="9" height="9" rx="2" stroke="#4992C1" strokeWidth="2.5" />
      {/* chip pins — left + bottom */}
      <path d="M4.5 18.5H1" stroke="#4992C1" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M4.5 29.5H1" stroke="#4992C1" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M10 34.5V38" stroke="#4992C1" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M20 34.5V38" stroke="#4992C1" strokeWidth="2.5" strokeLinecap="round" />
      {/* magnifier over the chip's lower right */}
      <circle cx="35" cy="27" r="9.5" stroke="#4992C1" strokeWidth="2.5" />
      <path d="M41.9 33.9L46.5 38.5" stroke="#4992C1" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

function IconHierarchy() {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className="op-card__svg">
      {/* lead node */}
      <circle cx="24" cy="10.5" r="5" stroke="#4992C1" strokeWidth="2.5" />
      {/* trunk + distribution bar + drops */}
      <path d="M24 15.5V22" stroke="#4992C1" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M11 22H37" stroke="#4992C1" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M11 22V27.5" stroke="#4992C1" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M24 22V27.5" stroke="#4992C1" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M37 22V27.5" stroke="#4992C1" strokeWidth="2.5" strokeLinecap="round" />
      {/* team nodes */}
      <circle cx="11" cy="33" r="5" stroke="#4992C1" strokeWidth="2.5" />
      <circle cx="24" cy="33" r="5" stroke="#4992C1" strokeWidth="2.5" />
      <circle cx="37" cy="33" r="5" stroke="#4992C1" strokeWidth="2.5" />
    </svg>
  );
}

function IconShieldCheck() {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className="op-card__svg">
      {/* shield */}
      <path
        d="M24 4.5C19.2 7.8 13.6 9.6 7.5 9.8V21.5C7.5 31.6 13.9 39.4 24 44C34.1 39.4 40.5 31.6 40.5 21.5V9.8C34.4 9.6 28.8 7.8 24 4.5Z"
        stroke="#4992C1"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* check */}
      <path
        d="M17 24L22.2 29.2L31.5 19.5"
        stroke="#4992C1"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconRocket() {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className="op-card__svg">
      {/* rocket body */}
      <path
        d="M24 5.5C30 11 33 18.5 33 26V36.5H15V26C15 18.5 18 11 24 5.5Z"
        stroke="#4992C1"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* window */}
      <circle cx="24" cy="19.5" r="4.5" stroke="#4992C1" strokeWidth="2.5" />
      {/* fins */}
      <path d="M15 29L8.5 35.5V41H15" stroke="#4992C1" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M33 29L39.5 35.5V41H33" stroke="#4992C1" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      {/* exhaust ticks — the launch energy of "scale" */}
      <path d="M18.5 43.5V47" stroke="#4992C1" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M24 43.5V47" stroke="#4992C1" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M29.5 43.5V47" stroke="#4992C1" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

const STEP_ICONS = [IconChipLens, IconHierarchy, IconShieldCheck, IconRocket];

/** The list's dot marker — the reference's tiny filled dot. */
function DotMarker() {
  return (
    <svg viewBox="0 0 512 512" fill="currentColor" aria-hidden="true" focusable="false">
      <circle cx="256" cy="256" r="248" />
    </svg>
  );
}

/* ── Shared pieces (one source of truth for the copy; both trees
   render their own instances so their motion/reveal lives independently
   per view). */

function Headline({ reduce }: { reduce: boolean | null }) {
  return (
    <motion.h2
      variants={reveal}
      initial={reduce ? "show" : "hidden"}
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      custom={0}
      className="op-h2"
    >
      Our Process:
      <br />
      AI-Optimized, Transparent, Scalable
    </motion.h2>
  );
}

function Subline({ reduce }: { reduce: boolean | null }) {
  return (
    <motion.p
      variants={reveal}
      initial={reduce ? "show" : "hidden"}
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      custom={1}
      className="op-sub"
    >
      We blend human expertise with AI precision—delivering faster
      outcomes without compromising security.
    </motion.p>
  );
}

function CtaButton({ reduce }: { reduce: boolean | null }) {
  return (
    <motion.a
      variants={reveal}
      initial={reduce ? "show" : "hidden"}
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
      custom={2}
      href="/contact"
      className="op-cta"
    >
      Schedule a Call
    </motion.a>
  );
}

function Photo({ reduce, k }: { reduce: boolean | null; k: number }) {
  return (
    <motion.figure
      variants={reveal}
      initial={reduce ? "show" : "hidden"}
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
      custom={k}
      className="op-photo"
    >
      {/* our own generated image in the reference's slot — the
          reference's office photo is their brand asset (987×1024,
          the reference image's own 0.9635 ratio) */}
      <img
        src="/images/our-process-team.webp"
        alt="Intactic team member presenting to colleagues in the office"
        width={987}
        height={1024}
        loading="lazy"
        decoding="async"
        draggable={false}
      />
    </motion.figure>
  );
}

function StepCard({
  step,
  index,
  reduce,
}: {
  step: (typeof STEPS)[number];
  index: number;
  reduce: boolean | null;
}) {
  const Icon = STEP_ICONS[index];
  return (
    <motion.div
      variants={reveal}
      initial={reduce ? "show" : "hidden"}
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
      custom={index % 4}
      className="op-card"
    >
      <div className="op-card__iconwrap">
        <Icon />
      </div>
      <div className="op-card__meta">
        <span className="op-card__no">{step.no}</span>
        <h3 className="op-card__kicker">{step.kicker}</h3>
      </div>
      <h3 className="op-card__statement">{step.statement}</h3>
      <ul className="op-list">
        {step.bullets.map((b) => (
          <li key={b}>
            <span className="op-list__icon">
              <DotMarker />
            </span>
            <span className="op-list__text">{b}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

export function OurProcess() {
  const reduce = useReducedMotion();

  return (
    <section id="our-process" data-header-theme="light" aria-label="Our process">
      {/* ── desktop/tablet tree (≥768) — the reference's desktop block ── */}
      <div className="op op-d">
        <div className="op-inner">
          <div className="op-head">
            <Headline reduce={reduce} />
            <Subline reduce={reduce} />
            <div className="op-ctawrap">
              <CtaButton reduce={reduce} />
            </div>
            <Photo reduce={reduce} k={3} />
          </div>
          <div className="op-steps">
            {STEPS.map((step, i) => (
              <StepCard key={step.no} step={step} index={i} reduce={reduce} />
            ))}
          </div>
        </div>
      </div>

      {/* ── mobile tree (<768) — the reference's mobile block:
             h2 → photo → sub, then the steps, CTA at the very end ── */}
      <div className="op op-m">
        <div className="op-inner">
          <div className="op-m-top">
            <Headline reduce={reduce} />
            <Photo reduce={reduce} k={1} />
            <Subline reduce={reduce} />
          </div>
          {STEPS.map((step, i) => (
            <StepCard key={step.no} step={step} index={i} reduce={reduce} />
          ))}
          <div className="op-m-cta">
            <CtaButton reduce={reduce} />
          </div>
        </div>
      </div>
    </section>
  );
}
