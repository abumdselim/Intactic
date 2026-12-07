import { cn } from "@/lib/utils";
import { PixelGrid } from "../icons";

/**
 * Industry icon family — extends the Intactic house icon style
 * (icons.tsx): 24px grid, 1.6 stroke, round caps, ONE filled "pixel"
 * accent per icon echoing the brand mark.
 *
 * 2026-12-03 (v2, client: "প্রত্যেকটা industry-র আইকন... আরো বেশি
 * প্রফেশনাল হওয়া উচিত"): every pictogram redrawn as a layered
 * composition instead of a single glyph —
 *   • PRIMARY element at full stroke (the industry's anchor object)
 *   • SECONDARY element at ~50% opacity (context, motion, detail)
 *   • the pixel accent, always exactly one, at full fill
 * The set stays monochrome (currentColor) so it inherits navy on
 * light cards, brand orange in the dark hero eyebrow and white in the
 * related-industry chips — one family, three surfaces.
 */

type IconProps = { className?: string };

function Svg({ className, children }: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn("h-5 w-5", className)}
    >
      {children}
    </svg>
  );
}

/* ── Industry pictograms ──────────────────────────────────── */

/** EdTech — mortarboard over an open book; tassel pixel. */
export function IconIndustryEdtech(props: IconProps) {
  return (
    <Svg {...props}>
      {/* mortarboard */}
      <path
        d="M12 3.2 20.8 7.2 12 11.2 3.2 7.2 12 3.2Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* tassel + pixel */}
      <path d="M20.8 7.2v3.6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" opacity="0.5" />
      <rect x="19.85" y="11.4" width="1.9" height="1.9" rx="0.62" fill="currentColor" />
      {/* open book */}
      <path
        d="M4.4 14.4c2.4-1 4.9-1 7.6.1v5c-2.7-1.1-5.2-1.1-7.6-.1v-5Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M19.6 14.4c-2.4-1-4.9-1-7.6.1v5c2.7-1.1 5.2-1.1 7.6-.1v-5Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
        opacity="0.5"
      />
    </Svg>
  );
}

/** E-Commerce — shopping bag with a rising-trend line and a tag pixel. */
export function IconIndustryEcommerce(props: IconProps) {
  return (
    <Svg {...props}>
      {/* bag */}
      <path
        d="M5.8 8.8h12.4l-1 10.6a1.5 1.5 0 0 1-1.5 1.4H8.3a1.5 1.5 0 0 1-1.5-1.4l-1-10.6Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* handle */}
      <path d="M9.2 8.8V7.4a2.8 2.8 0 0 1 5.6 0v1.4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      {/* rising trend inside the bag */}
      <path
        d="M8.9 16.2l2.5-2.5 1.7 1.4 2.1-2.3"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.5"
      />
      {/* tag pixel */}
      <rect x="13.85" y="10.35" width="1.9" height="1.9" rx="0.62" fill="currentColor" />
    </Svg>
  );
}

/** Legal Tech — scales of justice, fulcrum pixel, wide judgment base. */
export function IconIndustryLegaltech(props: IconProps) {
  return (
    <Svg {...props}>
      {/* column + beam + base */}
      <path d="M12 4.6v14.8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M4.6 7.4h14.8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M7.6 19.4h8.8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      {/* hanging pans */}
      <path
        d="M4.6 7.4 2.7 11.6a3 3 0 0 0 3.8 0L4.6 7.4ZM19.4 7.4l-1.9 4.2a3 3 0 0 0 3.8 0L19.4 7.4Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* fulcrum pixel */}
      <rect x="11.05" y="5.5" width="1.9" height="1.9" rx="0.62" fill="currentColor" />
    </Svg>
  );
}

/** Pharma — 45° capsule with a divider and an orbiting molecule pixel. */
export function IconIndustryPharma(props: IconProps) {
  return (
    <Svg {...props}>
      {/* capsule */}
      <path
        d="M10.5 20.5a4.95 4.95 0 0 1-7-7l6.5-6.5a4.95 4.95 0 0 1 7 7l-6.5 6.5Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* half divider */}
      <path d="M8.6 12.4l3.1 3.1" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" opacity="0.5" />
      {/* molecule orbit */}
      <circle cx="18.6" cy="5.4" r="2.1" stroke="currentColor" strokeWidth="1.3" opacity="0.5" />
      <rect x="17.65" y="4.45" width="1.9" height="1.9" rx="0.62" fill="currentColor" />
    </Svg>
  );
}

/** Telecom — broadcast mast with cross-braced legs and dual side waves. */
export function IconIndustryTelecom(props: IconProps) {
  return (
    <Svg {...props}>
      {/* antenna stub + emitter */}
      <path d="M12 3.6v3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="12" cy="9.4" r="2.1" stroke="currentColor" strokeWidth="1.5" />
      <rect x="11.05" y="8.45" width="1.9" height="1.9" rx="0.62" fill="currentColor" />
      {/* lattice legs + crossbar */}
      <path
        d="M12 11.5 8.6 20.4M12 11.5l3.4 8.9"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M9.7 16.2h4.6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" opacity="0.5" />
      {/* side waves */}
      <path d="M6 5.2a8.6 8.6 0 0 0 0 8.6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" opacity="0.5" />
      <path d="M18 5.2a8.6 8.6 0 0 1 0 8.6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" opacity="0.5" />
    </Svg>
  );
}

/** Retail — storefront with scalloped awning, door and shelf pixel. */
export function IconIndustryRetail(props: IconProps) {
  return (
    <Svg {...props}>
      {/* awning ridge */}
      <path d="M4.4 9.4 5.6 5h12.8l1.2 4.4" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      {/* scalloped valance */}
      <path
        d="M4.4 9.4a2 2 0 0 0 4 0 2 2 0 0 0 4 0 2 2 0 0 0 4 0 2 2 0 0 0 3.2.2"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.5"
      />
      {/* store body */}
      <path d="M5.8 11.8v8.2h12.4v-8.2" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      {/* door + window */}
      <path d="M10 20v-4.8h4V20" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" opacity="0.5" />
      {/* shelf pixel */}
      <rect x="7.3" y="13.7" width="1.9" height="1.9" rx="0.62" fill="currentColor" />
    </Svg>
  );
}

/** Software & ITES — browser window, code brackets, pixel app-dot. */
export function IconIndustrySoftwareItes(props: IconProps) {
  return (
    <Svg {...props}>
      {/* window */}
      <rect x="3.6" y="4.8" width="16.8" height="14.4" rx="1.6" stroke="currentColor" strokeWidth="1.6" />
      <path d="M3.6 9h16.8" stroke="currentColor" strokeWidth="1.4" opacity="0.5" />
      {/* brackets */}
      <path
        d="M9.2 11.6 6.8 14l2.4 2.4M14.8 11.6 17.2 14l-2.4 2.4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* app dot pixel */}
      <rect x="11.05" y="6.15" width="1.9" height="1.9" rx="0.62" fill="currentColor" />
    </Svg>
  );
}

/** Startups — rocket on a dashed ascent trajectory with a star pixel. */
export function IconIndustryStartups(props: IconProps) {
  return (
    <Svg {...props}>
      {/* rocket body */}
      <path
        d="M12 2.8c2.5 1.7 3.9 4.2 3.9 7.1 0 2-.7 3.8-2 5.2h-3.8c-1.3-1.4-2-3.2-2-5.2 0-2.9 1.4-5.4 3.9-7.1Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* porthole */}
      <circle cx="12" cy="9.2" r="1.6" stroke="currentColor" strokeWidth="1.4" />
      {/* fins + flame */}
      <path
        d="M10.1 15.1 8.7 18.4l2.1-.9M13.9 15.1l1.4 3.3-2.1-.9"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
        opacity="0.5"
      />
      <path d="M10.7 18.6c.4 1.1.8 1.8 1.3 2.3.5-.5.9-1.2 1.3-2.3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" opacity="0.5" />
      {/* ascent trajectory */}
      <path
        d="M2.8 21.2c4.6-.4 7.8-1.8 10.3-4.1"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeDasharray="2.6 2.6"
        opacity="0.5"
      />
      {/* star pixel */}
      <rect x="18.75" y="3.05" width="1.9" height="1.9" rx="0.62" fill="currentColor" />
    </Svg>
  );
}

/* ── Challenge pictograms (shared across industries) ──────── */

/** Compliance & security — shield with a verification check + pixel. */
export function IconShield(props: IconProps) {
  return (
    <Svg {...props}>
      <path
        d="M12 3.4 5 5.9v5.6c0 4.3 2.9 7.5 7 8.9 4.1-1.4 7-4.6 7-8.9V5.9L12 3.4Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M9.1 11.7l2.1 2.1 3.7-3.9"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.55"
      />
      <rect x="11.05" y="15.9" width="1.9" height="1.9" rx="0.62" fill="currentColor" />
    </Svg>
  );
}

/** Performance — gauge with tick marks, needle and pixel hub. */
export function IconGauge(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M4.2 16.8a8.8 8.8 0 1 1 15.6 0" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      {/* ticks */}
      <path d="M12 6.2v1.7M6.2 9.2l1.3 1.1M17.8 9.2l-1.3 1.1" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" opacity="0.5" />
      {/* needle */}
      <path d="M12 16.4l4.2-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <rect x="10.9" y="15.3" width="2.2" height="2.2" rx="0.7" fill="currentColor" />
    </Svg>
  );
}

/** People & teams — two figures; the second head is the pixel accent. */
export function IconUsers(props: IconProps) {
  return (
    <Svg {...props}>
      <circle cx="9.2" cy="8.2" r="3.1" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M3.8 19.6c.6-3.1 2.7-4.8 5.4-4.8s4.8 1.7 5.4 4.8"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M15.7 6.3a2.9 2.9 0 0 1 0 5.5M17 14.9c1.9.5 3 1.9 3.4 4.3"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.5"
      />
      <rect x="14.75" y="7.35" width="1.9" height="1.9" rx="0.62" fill="currentColor" />
    </Svg>
  );
}

/** Integration — plug, curved cord and a socket pixel. */
export function IconPlug(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M8.8 3.4v3.8M15.2 3.4v3.8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path
        d="M6.2 7.2h11.6v2.9a5.8 5.8 0 0 1-11.6 0V7.2Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M12 15.9v1.7c0 1.9 1.3 3.2 3.2 3.2h1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
      <rect x="16.7" y="17.6" width="2" height="2" rx="0.65" fill="currentColor" />
    </Svg>
  );
}

/** Risk & exceptions — calm alert triangle with a pixel point. */
export function IconAlert(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M12 4 21 19.6H3L12 4Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M12 9.6v4.1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <rect x="11.05" y="15.85" width="1.9" height="1.9" rx="0.62" fill="currentColor" />
    </Svg>
  );
}

/** Time & speed — clock with a noon pixel and speed ticks. */
export function IconClock(props: IconProps) {
  return (
    <Svg {...props}>
      <circle cx="12" cy="12.6" r="7.9" stroke="currentColor" strokeWidth="1.6" />
      <path d="M12 8.2v4.4l3.2 2.1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      {/* speed ticks at 10 and 2 o'clock */}
      <path d="M5.9 7.2l1.4 1M18.1 7.2l-1.4 1" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" opacity="0.5" />
      <rect x="11.05" y="3" width="1.9" height="1.9" rx="0.62" fill="currentColor" opacity="0.6" />
    </Svg>
  );
}

/** Documents & contracts — signed page with a pixel seal. */
export function IconContract(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M6.2 4.4h8l4.6 4.6v10.6H6.2V4.4Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M14.2 4.6v4.4h4.4" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" opacity="0.5" />
      {/* body copy + signature line */}
      <path d="M8.8 12.4h6M8.8 15h3.4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.55" />
      {/* wax-seal pixel */}
      <rect x="14.3" y="15.1" width="2.1" height="2.1" rx="0.68" fill="currentColor" />
    </Svg>
  );
}

/** Registry — icon key → component (industries/data.ts owns the keys). */
export const INDUSTRY_ICONS: Record<
  string,
  React.ComponentType<{ className?: string }>
> = {
  edtech: IconIndustryEdtech,
  ecommerce: IconIndustryEcommerce,
  legaltech: IconIndustryLegaltech,
  pharma: IconIndustryPharma,
  telecom: IconIndustryTelecom,
  retail: IconIndustryRetail,
  "software-ites": IconIndustrySoftwareItes,
  startups: IconIndustryStartups,
  shield: IconShield,
  gauge: IconGauge,
  users: IconUsers,
  plug: IconPlug,
  alert: IconAlert,
  clock: IconClock,
  contract: IconContract,
  PixelGrid,
};
