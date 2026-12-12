"use client";

import { motion, useReducedMotion } from "framer-motion";

/**
 * "Our Process: AI-Optimized, Transparent, Scalable" — a verbatim replica
 * of reference design's section of the same name (client request,
 * 2026-12-08: "reference design-23.com এর Our Process: AI-Optimized,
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
 *     section's reference — the same reference design design system): h2 clamp
 *     (36px, 26.85+2.4413vw, 62px) / lh clamp(44px, 34.14+2.6296vw,
 *     72px), ls -2.48px; sub & kicker clamp(18px, 17.3+0.1879vw, 20px);
 *     statement clamp(28px, 25.18+0.7513vw, 36px), ls -0.5px; bullets
 *     clamp(16px, 15.3+0.1879vw, 18px). Canvas #f5f8fb, Manrope.
 *   • CARD — icon 40/45/48 by range (icon block keeps the reference's
 *     pad-bottom 5px via the wrapper height + its 14px/6px margin, so
 *     the meta row lands at the reference's exact y: 87 desktop / 71
 *     mobile); meta row center-aligned: the reference's "Step N" BLUE
 *     PILL (#4992c1 bg, #f8f8f8 text, 56px radius, 3/12px pad, 16px
 *     400/24 — visible at every breakpoint, desktop and mobile alike;
 *     the first pass wrongly shipped it as their desktop-only watermark
 *     ghost), then the blue kicker #4992c1; statement #11172c
 *     with the reference's -4px top margin;
 *     bullet list inset 8/12px with a #496d7c dot (1.25em × 1em of
 *     4/5/6px by range, 6px clear of the text).
 *   • CTA — the reference's orange pill (#fbaf32, black 16/700, 12×20,
 *     radius 40, 48px tall), left-aligned.
 *
 * House deviations (recorded): the photo is OUR OWN generated image in
 * the reference's approach — their office photo is their brand asset
 * and was never copied (987×1024 ≈ their 1740×1806's 0.9635 ratio);
 * the four step icons are the reference's own 48-grid glyphs (their
 * public icon assets — AI brain, org chart person, security check,
 * rocket-01 — inlined verbatim at 2.5 stroke, #4992c1, per the
 * client's "icons হুবহু" directive, 2026-12-08 fix: the first pass had
 * house-drawn stand-ins and none matched); the bullet dot is a plain
 * circle (the reference's superellipse is indistinguishable at 4–7px);
 * the CTA links to /contact and gains the site's standard focus ring
 * + a quiet hover (the reference has no hover state).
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
      "Match with vetted engineers",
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

/* ── Step icons — the reference's own 48-grid glyphs, inlined verbatim
   (48 viewBox, 2.5 stroke, #4992C1) at the reference's exact rendered
   sizes (40/45/48 by range). Client directive: their exact icons were
   available, so exact ones ship — AI brain / org person / security
   check / rocket-01. */

function IconAiBrain() {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className="op-card__svg">
      {/* right hemisphere */}
      <path
        d="M24 39.5553C23.9992 40.6477 24.4007 41.7022 25.1279 42.5174C25.855 43.3327 26.857 43.8515 27.9424 43.975C29.0279 44.0985 30.1207 43.8179 31.0125 43.1868C31.9042 42.5558 32.5323 41.6184 32.7768 40.5537C33.9667 40.7767 35.1949 40.6715 36.3295 40.2492C37.4641 39.827 38.4624 39.1038 39.2171 38.1572C39.9717 37.2106 40.4544 36.0763 40.6132 34.8761C40.772 33.676 40.6009 32.4552 40.1184 31.3449C41.3151 30.5297 42.2943 29.4343 42.9707 28.1541C43.6471 26.8738 44.0002 25.4476 43.9992 23.9997C44.0001 22.5513 43.6468 21.1247 42.9699 19.8442C42.2931 18.5638 41.3133 17.4683 40.116 16.6533C40.5985 15.543 40.7696 14.3222 40.6108 13.122C40.452 11.9219 39.9693 10.7876 39.2147 9.84097C38.46 8.89436 37.4617 8.17113 36.3271 7.74892C35.1925 7.32671 33.9643 7.22147 32.7744 7.44449C32.5256 6.38405 31.8961 5.45185 31.0055 4.8248C30.1148 4.19774 29.025 3.91945 27.9427 4.04274C26.8605 4.16603 25.8612 4.68233 25.1344 5.49364C24.4076 6.30496 24.0039 7.35485 24 8.44409V39.5553Z"
        stroke="#4992C1"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* left hemisphere */}
      <path
        d="M23.9999 39.5557C24.0008 40.6481 23.5993 41.7026 22.8721 42.5178C22.1449 43.3331 21.1429 43.8519 20.0575 43.9754C18.9721 44.0989 17.8792 43.8183 16.9875 43.1872C16.0957 42.5562 15.4677 41.6188 15.2231 40.5541C14.0332 40.7771 12.805 40.6719 11.6704 40.2497C10.5358 39.8274 9.53754 39.1042 8.78286 38.1576C8.02818 37.211 7.54554 36.0767 7.38674 34.8765C7.22795 33.6764 7.39899 32.4556 7.88151 31.3453C6.6846 30.5303 5.70517 29.4349 5.02855 28.1547C4.35192 26.8744 3.99865 25.4481 3.99951 24.0001C3.99846 22.5518 4.35164 21.1253 5.02826 19.8448C5.70489 18.5644 6.68444 17.4688 7.88151 16.6537C7.39943 15.5434 7.22873 14.3227 7.3877 13.1228C7.54668 11.9228 8.02935 10.7887 8.78393 9.84223C9.5385 8.89574 10.5365 8.17254 11.6709 7.75019C12.8053 7.32785 14.0333 7.22231 15.2231 7.44489C15.4699 6.38214 16.0988 5.44722 16.9901 4.81808C17.8815 4.18894 18.973 3.9095 20.057 4.03296C21.141 4.15642 22.1418 4.67416 22.8689 5.48762C23.5959 6.30108 23.9985 7.35348 23.9999 8.44449V39.5557Z"
        stroke="#4992C1"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* circuit marks */}
      <path
        d="M30 18C28.4087 18 26.8826 17.3679 25.7574 16.2426C24.6321 15.1174 24 13.5913 24 12C24 13.5913 23.3679 15.1174 22.2426 16.2426C21.1174 17.3679 19.5913 18 18 18M18 30C19.5913 30 21.1174 30.6321 22.2426 31.7574C23.3679 32.8826 24 34.4087 24 36C24 34.4087 24.6321 32.8826 25.7574 31.7574C26.8826 30.6321 28.4087 30 30 30"
        stroke="#4992C1"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IconOrgPerson() {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className="op-card__svg">
      {/* top box + branches + bottom boxes */}
      <path
        d="M38.9975 35.9999V31.0007C38.9977 30.4755 38.8944 29.9554 38.6935 29.47C38.4927 28.9847 38.1982 28.5437 37.8269 28.1722C37.4556 27.8007 37.0148 27.506 36.5296 27.3048C36.0444 27.1037 35.5243 27.0001 34.9991 26.9999H28.9991M8.99751 35.9999V30.9995C8.99751 29.9388 9.4189 28.9214 10.169 28.1714C10.919 27.4213 11.9364 26.9999 12.9971 26.9999H18.9995M23.9987 14.0003V21.9995M13.9991 41.9999V38.0003C13.9991 36.8963 13.1039 35.9999 11.9999 35.9999H5.99991C4.89591 35.9999 3.99951 36.8951 3.99951 38.0003V41.9999C3.99951 43.1039 4.89471 44.0003 5.99991 44.0003H11.9999C13.1039 44.0003 13.9991 43.1039 13.9991 41.9999ZM43.9991 41.9999V38.0003C43.9991 36.8963 43.1039 35.9999 41.9999 35.9999H35.9999C34.8959 35.9999 33.9995 36.8951 33.9995 38.0003V41.9999C33.9995 43.1039 34.8947 44.0003 35.9999 44.0003H41.9999C43.1039 44.0003 43.9991 43.1039 43.9991 41.9999ZM31.9991 11.9999V5.99991C31.9991 4.89591 31.1039 3.99951 29.9999 3.99951H17.9999C16.8959 3.99951 15.9995 4.89471 15.9995 5.99991V11.9999C15.9995 13.1039 16.8947 14.0003 17.9999 14.0003H29.9999C31.1039 14.0003 31.9991 13.1039 31.9991 11.9999Z"
        stroke="#4992C1"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* person at the hub */}
      <path
        d="M28.9992 26.9998C29.0095 27.6629 28.8878 28.3215 28.6411 28.9371C28.3945 29.5527 28.0278 30.1131 27.5625 30.5856C27.0972 31.0582 26.5426 31.4335 25.9309 31.6896C25.3192 31.9458 24.6626 32.0777 23.9994 32.0777C23.3362 32.0777 22.6797 31.9458 22.068 31.6896C21.4563 31.4335 20.9016 31.0582 20.4363 30.5856C19.971 30.1131 19.6044 29.5527 19.3577 28.9371C19.1111 28.3215 18.9894 27.6629 18.9996 26.9998C19.02 25.6872 19.5557 24.4353 20.4911 23.5142C21.4265 22.5932 22.6867 22.0769 23.9994 22.0769C25.3122 22.0769 26.5723 22.5932 27.5077 23.5142C28.4432 24.4353 28.9789 25.6872 28.9992 26.9998Z"
        stroke="#4992C1"
        strokeWidth="2.5"
      />
    </svg>
  );
}

function IconSecurityCheck() {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className="op-card__svg">
      {/* swoosh check */}
      <path
        d="M18 26C18 26 20 26 22 30C22 30 28.353 20 34 18"
        stroke="#4992C1"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* shield */}
      <path
        d="M42 22.3666V16.5606C42 13.2806 42 11.6406 41.1918 10.5706C40.3836 9.50058 38.5562 8.98112 34.9014 7.9422C32.4044 7.2324 30.2032 6.37726 28.4446 5.59658C26.0468 4.5322 24.848 4 24 4C23.152 4 21.9532 4.5322 19.5554 5.59658C17.7968 6.37726 15.5957 7.23238 13.0987 7.9422C9.44386 8.98112 7.61644 9.50058 6.80822 10.5706C6 11.6406 6 13.2806 6 16.5606V22.3666C6 33.617 16.1255 40.367 21.188 43.0388C22.4022 43.6796 23.0092 44 24 44C24.9908 44 25.5978 43.6796 26.812 43.0388C31.8744 40.367 42 33.617 42 22.3666Z"
        stroke="#4992C1"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IconRocket01() {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className="op-card__svg">
      {/* rocket body, diagonal */}
      <path
        d="M23.6026 12.979L26.5738 10.0078C29.9192 6.66241 34.299 5.27475 38.9342 5.04799C40.7372 4.95979 41.6386 4.91569 42.3614 5.63857C43.0844 6.36143 43.0402 7.26287 42.952 9.06579C42.7252 13.701 41.3376 18.0808 37.9922 21.4262L35.021 24.3974C32.5742 26.8442 31.8786 27.54 32.3922 30.194C32.8992 32.2214 33.3898 34.1846 31.9156 35.6588C30.1274 37.447 28.4962 37.447 26.708 35.6588L12.3412 21.292C10.553 19.5038 10.5529 17.8726 12.3412 16.0844C13.8153 14.6102 15.7786 15.1009 17.8059 15.6078C20.46 16.1215 21.1558 15.4258 23.6026 12.979Z"
        stroke="#4992C1"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* porthole */}
      <path d="M33.9917 14H34.0097" stroke="#4992C1" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      {/* speed lines */}
      <path d="M5 43L15 33" stroke="#4992C1" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M17 43L21 39" stroke="#4992C1" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M5 31L9 27" stroke="#4992C1" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

const STEP_ICONS = [IconAiBrain, IconOrgPerson, IconSecurityCheck, IconRocket01];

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
          the reference image's own 0.9635 ratio); 2026-12-12, round 3:
          whiteboard-presenter concept retired per client report —
          brainstation-23.com places authentic candid corporate
          photography, so the slot now carries the reference's own
          hero-2 recipe: overhead sprint-planning tabletop with hands,
          wireframe notebook, sticky notes and a laptop */}
      <img
        src="/images/our-process-team.webp"
        alt="Overhead view of hands sketching wireframes beside a laptop during an Intactic sprint planning session on the office table"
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
