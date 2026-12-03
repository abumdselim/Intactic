import { cn } from "@/lib/utils";
import { PixelGrid } from "../icons";

/**
 * Industry icon family — extends the Intactic house icon style
 * (icons.tsx): 24px grid, 1.6 stroke, round caps, one filled "pixel"
 * accent per icon echoing the brand mark. Used on the industry detail
 * pages (client request, 2026-12-03: "high quality icons" for every
 * industry page) and on the home carousel cards.
 *
 * INDUSTRY_ICONS maps the `icon` keys in industries/data.ts to
 * components; a missing key falls back to the pixel grid.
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

/** Healthcare — a clean vital-signs pulse with a pixel peak. */
export function IconIndustryHealthcare(props: IconProps) {
  return (
    <Svg {...props}>
      <path
        d="M3.5 12h3.6l2-4.6 3.3 9.2 2.1-4.6h4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="18.4" y="10.9" width="2.2" height="2.2" rx="0.7" fill="currentColor" />
    </Svg>
  );
}

/** FinTech — a bank card with a wave and a status pixel. */
export function IconIndustryFintech(props: IconProps) {
  return (
    <Svg {...props}>
      <rect x="3.5" y="5.5" width="17" height="13" rx="2.6" stroke="currentColor" strokeWidth="1.6" />
      <path d="M3.5 9.6h17" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M6.5 14.8c1-.9 1.9-.9 2.8 0 .9.9 1.9.9 2.8 0"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <rect x="15.8" y="13.6" width="2.2" height="2.2" rx="0.7" fill="currentColor" />
    </Svg>
  );
}

/** Real estate — two towers, one window lit. */
export function IconIndustryRealEstate(props: IconProps) {
  return (
    <Svg {...props}>
      <rect x="4" y="8" width="7.4" height="12" rx="1.4" stroke="currentColor" strokeWidth="1.6" />
      <rect x="12.6" y="4" width="7.4" height="16" rx="1.4" stroke="currentColor" strokeWidth="1.6" />
      <path d="M6.6 11.4h2.2M6.6 14.6h2.2M15.2 7.4h2.2M15.2 10.6h2.2M15.2 13.8h2.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
      <rect x="6.6" y="17" width="2.2" height="2.2" rx="0.7" fill="currentColor" />
    </Svg>
  );
}

/** Travel — a paper plane leaving a pixel contrail. */
export function IconIndustryTravel(props: IconProps) {
  return (
    <Svg {...props}>
      <path
        d="M20.5 3.8 4 10.4l5.8 2.4 2.4 5.8L20.5 3.8Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M9.8 12.8 20.5 3.8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
      <rect x="3.6" y="17.8" width="2" height="2" rx="0.65" fill="currentColor" opacity="0.55" />
      <rect x="6.6" y="19.4" width="1.7" height="1.7" rx="0.55" fill="currentColor" />
    </Svg>
  );
}

/** Logistics — a delivery truck with motion pixels. */
export function IconIndustryLogistics(props: IconProps) {
  return (
    <Svg {...props}>
      <rect x="3" y="6.5" width="10.6" height="8.2" rx="1.6" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M13.6 9h3.1l2.9 3v2.7h-6V9Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <circle cx="7.1" cy="17.6" r="1.9" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="17" cy="17.6" r="1.9" stroke="currentColor" strokeWidth="1.6" />
      <rect x="5.2" y="9.6" width="2.1" height="2.1" rx="0.7" fill="currentColor" opacity="0.55" />
      <path d="M4.2 19.6h9.6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
    </Svg>
  );
}

/** E-commerce — a shopping bag with a pixel tag. */
export function IconIndustryEcommerce(props: IconProps) {
  return (
    <Svg {...props}>
      <path
        d="M5.6 8.6h12.8l-1 11a1.4 1.4 0 0 1-1.4 1.3H8a1.4 1.4 0 0 1-1.4-1.3l-1-11Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M9 8.6V7.2a3 3 0 0 1 6 0v1.4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <rect x="10.95" y="12.4" width="2.1" height="2.1" rx="0.7" fill="currentColor" />
    </Svg>
  );
}

/** Education — a graduation cap with a tassel pixel. */
export function IconIndustryEducation(props: IconProps) {
  return (
    <Svg {...props}>
      <path
        d="M12 4.6 21 8.9l-9 4.3-9-4.3 9-4.3Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M6.6 11.1v4.2c0 1.5 2.4 2.7 5.4 2.7s5.4-1.2 5.4-2.7v-4.2"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path d="M21 8.9v4.4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
      <rect x="19.9" y="14.4" width="2.2" height="2.2" rx="0.7" fill="currentColor" />
    </Svg>
  );
}

/** Telecom — a broadcast mast with signal arcs. */
export function IconIndustryTelecom(props: IconProps) {
  return (
    <Svg {...props}>
      <path
        d="M8.9 14.2a4.4 4.4 0 0 1 6.2 0M6.1 11.4a8.3 8.3 0 0 1 11.8 0M3.5 8.6a12.1 12.1 0 0 1 17 0"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path d="M12 16.6V20" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="12" cy="16.4" r="1.7" fill="currentColor" />
    </Svg>
  );
}

/* ── Challenge pictograms (shared across industries) ──────── */

/** Compliance & security — a shield with a pixel core. */
export function IconShield(props: IconProps) {
  return (
    <Svg {...props}>
      <path
        d="M12 3.6 5 6.1v5.4c0 4.3 2.9 7.5 7 8.9 4.1-1.4 7-4.6 7-8.9V6.1l-7-2.5Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <rect x="10.9" y="10.9" width="2.2" height="2.2" rx="0.7" fill="currentColor" />
    </Svg>
  );
}

/** Performance — a gauge with a pixel hub. */
export function IconGauge(props: IconProps) {
  return (
    <Svg {...props}>
      <path
        d="M4.4 16.8a8.6 8.6 0 1 1 15.2 0"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path d="M12 16.6 16 10.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <rect x="10.9" y="15.5" width="2.2" height="2.2" rx="0.7" fill="currentColor" />
    </Svg>
  );
}

/** People & teams — two figures, partner head is the pixel accent. */
export function IconUsers(props: IconProps) {
  return (
    <Svg {...props}>
      <circle cx="9" cy="8.4" r="3.1" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M3.6 19.6c.6-3.1 2.7-4.8 5.4-4.8s4.8 1.7 5.4 4.8"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M15.4 6.6a2.9 2.9 0 0 1 0 5.6M17 15c1.9.5 3 1.9 3.4 4.2"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.5"
      />
      <rect x="14.9" y="7.6" width="1.9" height="1.9" rx="0.62" fill="currentColor" />
    </Svg>
  );
}

/** Integration — a plug meeting a socket pixel. */
export function IconPlug(props: IconProps) {
  return (
    <Svg {...props}>
      <path
        d="M9.2 3.8v3.4M14.8 3.8v3.4M6.4 7.2h11.2v3.2a5.6 5.6 0 0 1-11.2 0V7.2Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M12 16v4.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <rect x="14.6" y="18" width="2" height="2" rx="0.65" fill="currentColor" opacity="0.55" />
    </Svg>
  );
}

/** Risk & exceptions — a calm alert triangle. */
export function IconAlert(props: IconProps) {
  return (
    <Svg {...props}>
      <path
        d="M12 4.2 21 19.6H3L12 4.2Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M12 10v4.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <rect x="11.05" y="16.2" width="1.9" height="1.9" rx="0.62" fill="currentColor" />
    </Svg>
  );
}

/** Time & speed — a clock with a pixel at noon. */
export function IconClock(props: IconProps) {
  return (
    <Svg {...props}>
      <circle cx="12" cy="12" r="8.4" stroke="currentColor" strokeWidth="1.6" />
      <path d="M12 7.4V12l3.4 2.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="11.05" y="4" width="1.9" height="1.9" rx="0.62" fill="currentColor" opacity="0.55" />
    </Svg>
  );
}

/** Documents & contracts — a page with a signature pixel. */
export function IconContract(props: IconProps) {
  return (
    <Svg {...props}>
      <path
        d="M6 4.6h8.4L19 9.2v10.2H6V4.6Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M14.2 4.8v4.4H18.8" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" opacity="0.5" />
      <path d="M8.8 13h6.4M8.8 16h4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <rect x="15.4" y="15" width="2" height="2" rx="0.65" fill="currentColor" />
    </Svg>
  );
}

/** Registry — icon key → component (industries/data.ts owns the keys). */
export const INDUSTRY_ICONS: Record<
  string,
  React.ComponentType<{ className?: string }>
> = {
  healthcare: IconIndustryHealthcare,
  fintech: IconIndustryFintech,
  "real-estate": IconIndustryRealEstate,
  travel: IconIndustryTravel,
  logistics: IconIndustryLogistics,
  ecommerce: IconIndustryEcommerce,
  education: IconIndustryEducation,
  telecom: IconIndustryTelecom,
  shield: IconShield,
  gauge: IconGauge,
  users: IconUsers,
  plug: IconPlug,
  alert: IconAlert,
  clock: IconClock,
  contract: IconContract,
  PixelGrid,
};
