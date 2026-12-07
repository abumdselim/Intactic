import { cn } from "@/lib/utils";
import {
  IconDiscover,
  IconDesign,
  IconEngineer,
  IconScale,
  IconLiveProduct,
  IconIndustries,
  IconPhone,
} from "../icons";

/**
 * Menu pictogram family — extends the Intactic house icon style
 * (icons.tsx): 24px grid, 1.6 stroke, round caps, one filled "pixel"
 * accent per icon echoing the brand mark. Rendered grayscale at the
 * usage site (text-ink/45) — musemind-style dropdown language.
 *
 * MENU_ICONS maps the `icon` keys in nav-data.ts to components; a
 * missing key falls back to the pixel grid so a typo can never crash
 * the header.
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

/** Web & SaaS — browser window with a pointer cursor. */
export function IconWeb(props: IconProps) {
  return (
    <Svg {...props}>
      <rect x="3" y="4.5" width="18" height="15" rx="2.6" stroke="currentColor" strokeWidth="1.6" />
      <path d="M3 9h18" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="6" cy="6.75" r="0.9" fill="currentColor" />
      <circle cx="9" cy="6.75" r="0.9" fill="currentColor" opacity="0.55" />
      <path
        d="m12.4 12.6 5.4 1.9-2.3 1.1 1.6 2.6-1.4.9-1.6-2.6-1.7 1.9v-5.8Z"
        fill="currentColor"
      />
    </Svg>
  );
}

/** UI/UX systems — three stacked layers. */
export function IconLayers(props: IconProps) {
  return (
    <Svg {...props}>
      <path
        d="m12 3.5 8.5 4.5L12 12.5 3.5 8 12 3.5Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="m4.5 12.4 7.5 4 7.5-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="m4.5 16.4 7.5 4 7.5-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" opacity="0.45" />
    </Svg>
  );
}

/** AI product — four-point spark with a pixel satellite. */
export function IconSpark(props: IconProps) {
  return (
    <Svg {...props}>
      <path
        d="M10 4.5c.9 3.6 1.9 4.6 5.5 5.5-3.6.9-4.6 1.9-5.5 5.5-.9-3.6-1.9-4.6-5.5-5.5 3.6-.9 4.6-1.9 5.5-5.5Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <rect x="16.4" y="15.4" width="3.2" height="3.2" rx="1" fill="currentColor" />
      <path d="M17 4.8v2.4M15.8 6h2.4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </Svg>
  );
}

/** Overview — 2×2 rounded grid, one cell filled. */
export function IconGrid(props: IconProps) {
  return (
    <Svg {...props}>
      <rect x="4" y="4" width="7" height="7" rx="1.8" stroke="currentColor" strokeWidth="1.6" />
      <rect x="13" y="4" width="7" height="7" rx="1.8" stroke="currentColor" strokeWidth="1.6" opacity="0.45" />
      <rect x="4" y="13" width="7" height="7" rx="1.8" stroke="currentColor" strokeWidth="1.6" opacity="0.45" />
      <rect x="13" y="13" width="7" height="7" rx="1.8" fill="currentColor" />
    </Svg>
  );
}

/** Product engineering — gear with a pixel hub. */
export function IconGear(props: IconProps) {
  return (
    <Svg {...props}>
      <path
        d="M12 3.2v2.1M12 18.7v2.1M20.8 12h-2.1M5.3 12H3.2M18.1 5.9l-1.5 1.5M7.4 16.6l-1.5 1.5M18.1 18.1l-1.5-1.5M7.4 7.4 5.9 5.9"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="12" cy="12" r="3.6" stroke="currentColor" strokeWidth="1.6" />
      <rect x="10.9" y="10.9" width="2.2" height="2.2" rx="0.7" fill="currentColor" />
    </Svg>
  );
}

/** Frontend — layout with a sidebar and a pixel block. */
export function IconLayout(props: IconProps) {
  return (
    <Svg {...props}>
      <rect x="3.5" y="4.5" width="17" height="15" rx="2.6" stroke="currentColor" strokeWidth="1.6" />
      <path d="M9.6 4.5v15" stroke="currentColor" strokeWidth="1.6" />
      <rect x="12.4" y="7.4" width="5.4" height="4.2" rx="1.2" fill="currentColor" />
      <path d="M12.4 14.4h5.4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" opacity="0.55" />
    </Svg>
  );
}

/** Backend — two server slabs with status pixels. */
export function IconServer(props: IconProps) {
  return (
    <Svg {...props}>
      <rect x="4" y="4" width="16" height="6.4" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <rect x="4" y="13.6" width="16" height="6.4" rx="2" stroke="currentColor" strokeWidth="1.6" opacity="0.55" />
      <rect x="6.8" y="6.1" width="2.2" height="2.2" rx="0.7" fill="currentColor" />
      <rect x="6.8" y="15.7" width="2.2" height="2.2" rx="0.7" fill="currentColor" opacity="0.55" />
    </Svg>
  );
}

/** Cloud & DevOps — cloud outline with a pixel ping. */
export function IconCloud(props: IconProps) {
  return (
    <Svg {...props}>
      <path
        d="M7.2 18.5a3.7 3.7 0 0 1-.5-7.4 5.3 5.3 0 0 1 10.3-1.3 4.4 4.4 0 0 1-.7 8.7H7.2Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <rect x="14.6" y="8.2" width="2.4" height="2.4" rx="0.8" fill="currentColor" />
    </Svg>
  );
}

/** AI & data — database cylinder. */
export function IconDatabase(props: IconProps) {
  return (
    <Svg {...props}>
      <ellipse cx="12" cy="5.6" rx="7.5" ry="2.6" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M4.5 5.6v12.8c0 1.4 3.4 2.6 7.5 2.6s7.5-1.2 7.5-2.6V5.6"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path d="M4.5 12c0 1.4 3.4 2.6 7.5 2.6s7.5-1.2 7.5-2.6" stroke="currentColor" strokeWidth="1.6" opacity="0.55" />
    </Svg>
  );
}

/** Featured work — star with a pixel core. */
export function IconStar(props: IconProps) {
  return (
    <Svg {...props}>
      <path
        d="m12 3.6 2.4 4.9 5.4.8-3.9 3.8.9 5.4-4.8-2.5-4.8 2.5.9-5.4L4.2 9.3l5.4-.8L12 3.6Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <rect x="10.9" y="10.9" width="2.2" height="2.2" rx="0.7" fill="currentColor" />
    </Svg>
  );
}

/** Client outcomes — rising trend line into an arrow. */
export function IconTrend(props: IconProps) {
  return (
    <Svg {...props}>
      <path
        d="m3.5 17.5 5-5 3.5 3.5 8-8"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M15.5 8h4.5v4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="4.2" y="5.2" width="2.4" height="2.4" rx="0.8" fill="currentColor" opacity="0.55" />
    </Svg>
  );
}

/** Blog — document with text lines. */
export function IconDoc(props: IconProps) {
  return (
    <Svg {...props}>
      <rect x="4.5" y="3.5" width="15" height="17" rx="2.4" stroke="currentColor" strokeWidth="1.6" />
      <path d="M8 8.5h8M8 12h8M8 15.5h4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <rect x="15.2" y="12.8" width="2.2" height="2.2" rx="0.7" fill="currentColor" opacity="0.55" />
    </Svg>
  );
}

/** Guides — open book. */
export function IconBook(props: IconProps) {
  return (
    <Svg {...props}>
      <path
        d="M12 6.5C10.2 4.9 7.6 4.3 4 4.5v13.6c3.6-.2 6.2.4 8 2 1.8-1.6 4.4-2.2 8-2V4.5c-3.6-.2-6.2.4-8 2Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M12 6.5V20" stroke="currentColor" strokeWidth="1.6" />
      <rect x="14.4" y="8" width="2.2" height="2.2" rx="0.7" fill="currentColor" opacity="0.55" />
    </Svg>
  );
}

/** Company notes — sticky note with a folded corner. */
export function IconNote(props: IconProps) {
  return (
    <Svg {...props}>
      <path
        d="M5 5.9c0-1.3 1-2.4 2.4-2.4h9.2c1.3 0 2.4 1 2.4 2.4v9.3L14.4 20H7.4c-1.3 0-2.4-1-2.4-2.4V5.9Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M14.4 20v-3.2c0-1 .8-1.9 1.9-1.9H19" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" opacity="0.55" />
      <rect x="8" y="7.4" width="2.2" height="2.2" rx="0.7" fill="currentColor" opacity="0.55" />
    </Svg>
  );
}

/** Home — the door back to the start (compact-tier Menu panel rows). */
export function IconHome(props: IconProps) {
  return (
    <Svg {...props}>
      <path
        d="M4 10.6 12 4l8 6.6V19a1.6 1.6 0 0 1-1.6 1.6H5.6A1.6 1.6 0 0 1 4 19v-8.4Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M9.4 20.4v-6.2h5.2v6.2"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <rect x="14.2" y="7.2" width="2.1" height="2.1" rx="0.6" fill="currentColor" />
    </Svg>
  );
}

/** Registry — icon key → component (nav-data.ts is the source of keys). */
export const MENU_ICONS: Record<
  string,
  (props: IconProps) => React.ReactElement
> = {
  discover: IconDiscover,
  design: IconDesign,
  engineer: IconEngineer,
  scale: IconScale,
  web: IconWeb,
  phone: IconPhone,
  layers: IconLayers,
  spark: IconSpark,
  grid: IconGrid,
  live: IconLiveProduct,
  gear: IconGear,
  layout: IconLayout,
  server: IconServer,
  cloud: IconCloud,
  database: IconDatabase,
  star: IconStar,
  trend: IconTrend,
  industries: IconIndustries,
  doc: IconDoc,
  book: IconBook,
  note: IconNote,
  home: IconHome,
};
