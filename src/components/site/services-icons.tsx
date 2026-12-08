import { cn } from "@/lib/utils";

/**
 * Intactic service-section icon set ("From strategy to scale & everything
 * in between", 2026-12-08).
 *
 * Style rules (house language, §2.1.6 / icons.tsx): 24px grid, 1.6 stroke,
 * round caps & joins, exactly one filled "pixel" accent per icon echoing
 * the five-square brand mark. Every icon is drawn in-house — none is
 * derived from the brand's or any external icon set.
 *
 * The three category glyphs are the tab icons; the service glyphs sit in
 * each service row's slot in place of the reference site's artwork
 * thumbnails (client directive: modern, professional, in-house icons —
 * the design stays same-to-same, the iconography is ours).
 */

type IconProps = { className?: string };

/* ── Shared pixel accent ──────────────────────────────────────────── */

function Pixel({ x, y }: { x: number; y: number }) {
  return (
    <rect
      x={x}
      y={y}
      width="3.2"
      height="3.2"
      rx="0.9"
      fill="currentColor"
    />
  );
}

/* ── Category tab icons ───────────────────────────────────────────── */

/** Design — a stylus nib meeting its curve (the designer's tool). */
export function IconServiceDesign({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn("h-5 w-5", className)}
    >
      <path
        d="M12 3 15.3 9.3 12 13.6 8.7 9.3 12 3Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M12 13.6v3"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="12" cy="19" r="1.8" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M4.8 18.2C4.8 11.4 11 5.6 18.4 5.6"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.45"
      />
      <Pixel x={4.1} y={15.2} />
    </svg>
  );
}

/** Development — chevron brackets with a live cursor pixel. */
export function IconServiceDev({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn("h-5 w-5", className)}
    >
      <path
        d="M8.4 7.4 4.8 12l3.6 4.6"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M15.6 7.4 19.2 12l-3.6 4.6"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M13.4 5.4 10.6 18.6"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.45"
      />
      <Pixel x={10.4} y={10.4} />
    </svg>
  );
}

/** Artificial Intelligence — a neural cluster around a core pixel. */
export function IconServiceAI({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn("h-5 w-5", className)}
    >
      <circle cx="12" cy="12" r="3.1" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="5" cy="6.4" r="1.9" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="19" cy="5.8" r="1.6" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="18.6" cy="17.6" r="2" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="6.2" cy="18.4" r="1.7" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M7 7.2 9.9 9.9M17.4 6.7l-2.3 2.4M17 16.5l-2-1.4M6.8 17.2 9.4 14.7"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <Pixel x={10.4} y={10.4} />
    </svg>
  );
}

/* ── Design services ──────────────────────────────────────────────── */

/** UI/UX Design — a wireframe frame with a sidebar and content blocks. */
export function IconUiUx({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn("h-5 w-5", className)}
    >
      <rect
        x="3.4"
        y="4.8"
        width="17.2"
        height="14.4"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M3.4 8.8h17.2M9.2 8.8v10.4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="5.7" cy="6.8" r="0.7" fill="currentColor" opacity="0.5" />
      <circle cx="7.7" cy="6.8" r="0.7" fill="currentColor" opacity="0.5" />
      <path
        d="M11.4 11.4h6.2M11.4 14.2h4.2"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.5"
      />
      <Pixel x={11.3} y={16.4} />
    </svg>
  );
}

/** Brand Design — a cut gem with a sparkle. */
export function IconBrand({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn("h-5 w-5", className)}
    >
      <path
        d="M12 3.4 18.2 9.5 12 20.6 5.8 9.5 12 3.4Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M5.8 9.5h12.4M12 3.4 9.4 9.5 12 20.6l2.6-11.1L12 3.4Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
        opacity="0.45"
      />
      <path
        d="M19.6 3.1v3.4M17.9 4.8h3.4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <Pixel x={10.4} y={8.2} />
    </svg>
  );
}

/** Digital Product Design — layered product surfaces. */
export function IconProduct({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn("h-5 w-5", className)}
    >
      <rect
        x="3.2"
        y="8.6"
        width="12.4"
        height="9.2"
        rx="1.8"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <rect
        x="8.4"
        y="4"
        width="12.4"
        height="9.2"
        rx="1.8"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M11.2 6.7h6.6M11.2 9h3.4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.5"
      />
      <Pixel x={5.4} y={12} />
    </svg>
  );
}

/** Website Design — a browser window with a pointer. */
export function IconWeb({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn("h-5 w-5", className)}
    >
      <rect
        x="3.2"
        y="4.6"
        width="17.6"
        height="14.8"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M3.2 8.4h17.6"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="5.5" cy="6.5" r="0.7" fill="currentColor" opacity="0.5" />
      <circle cx="7.5" cy="6.5" r="0.7" fill="currentColor" opacity="0.5" />
      <path
        d="m12.6 11 4.5 4.5-2.1.6-.6 2.1-1.8-1.9-2-.5 2-4.8Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <Pixel x={7.5} y={13.5} />
    </svg>
  );
}

/** Mobile App UI UX Design — a handset with UI blocks. */
export function IconMobileUi({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn("h-5 w-5", className)}
    >
      <rect
        x="7"
        y="2.6"
        width="10"
        height="18.8"
        rx="2.6"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M10.4 4.9h3.2"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M9.4 7.6h5.2M9.4 10.4h5.2"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.5"
      />
      <Pixel x={10.4} y={15.8} />
    </svg>
  );
}

/** SaaS UI UX Design — a product window with a rising chart. */
export function IconSaas({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn("h-5 w-5", className)}
    >
      <rect
        x="3.2"
        y="4.6"
        width="17.6"
        height="14.8"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M3.2 8.4h17.6"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="5.5" cy="6.5" r="0.7" fill="currentColor" opacity="0.5" />
      <circle cx="7.5" cy="6.5" r="0.7" fill="currentColor" opacity="0.5" />
      <path
        d="M7.6 16.2v-2.4M11.3 16.2v-5M15 16.2v-7"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <Pixel x={17} y={12.2} />
    </svg>
  );
}

/** Creative Graphics Design — a pencil with color dots. */
export function IconGraphics({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn("h-5 w-5", className)}
    >
      <path
        d="m4.4 19.6 1-3.9L16.2 4.9a2.2 2.2 0 0 1 3.1 3.1L8.5 18.8l-4.1.8Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M14.8 6.5 17.7 9.4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.5"
      />
      <circle cx="5.2" cy="6.2" r="1" fill="currentColor" opacity="0.5" />
      <circle cx="8" cy="4.6" r="1" fill="currentColor" opacity="0.5" />
      <Pixel x={4.1} y={9.3} />
    </svg>
  );
}

/** Website Redesign — a refresh orbit around a page. */
export function IconRedesign({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn("h-5 w-5", className)}
    >
      <rect
        x="8.2"
        y="8.2"
        width="7.6"
        height="7.6"
        rx="1.6"
        stroke="currentColor"
        strokeWidth="1.6"
        opacity="0.45"
      />
      <path
        d="M18.9 8.4a7.3 7.3 0 0 0-12.6.9"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="m5.9 5.7.4 3.6 3.5-.4M5.1 15.6a7.3 7.3 0 0 0 12.6-.9"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="m18.1 18.3-.4-3.6-3.5.4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Pixel x={10.4} y={10.4} />
    </svg>
  );
}

/* ── Development services ─────────────────────────────────────────── */

/** Mobile App Development — a handset running code. */
export function IconMobileDev({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn("h-5 w-5", className)}
    >
      <rect
        x="7"
        y="2.6"
        width="10"
        height="18.8"
        rx="2.6"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M10.4 4.9h3.2"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="m10.6 10.2-1.4 1.7 1.4 1.7M13.4 10.2l1.4 1.7-1.4 1.7"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Pixel x={10.4} y={16.2} />
    </svg>
  );
}

/** Web Development — the globe wired with code. */
export function IconWebDev({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn("h-5 w-5", className)}
    >
      <circle cx="12" cy="12" r="8.4" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M12 3.6c-3.6 2.5-3.6 14.3 0 16.8 3.6-2.5 3.6-14.3 0-16.8Z"
        stroke="currentColor"
        strokeWidth="1.6"
        opacity="0.45"
      />
      <path
        d="M3.8 12h16.4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <Pixel x={10.4} y={10.4} />
    </svg>
  );
}

/** iOS App Development — a handset with the app grid. */
export function IconIosDev({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn("h-5 w-5", className)}
    >
      <rect
        x="7"
        y="2.6"
        width="10"
        height="18.8"
        rx="2.6"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M10.4 4.9h3.2"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <rect
        x="9.2"
        y="8.4"
        width="2.4"
        height="2.4"
        rx="0.7"
        stroke="currentColor"
        strokeWidth="1.3"
        opacity="0.5"
      />
      <rect
        x="12.8"
        y="8.4"
        width="2.4"
        height="2.4"
        rx="0.7"
        stroke="currentColor"
        strokeWidth="1.3"
        opacity="0.5"
      />
      <rect
        x="9.2"
        y="12"
        width="2.4"
        height="2.4"
        rx="0.7"
        stroke="currentColor"
        strokeWidth="1.3"
        opacity="0.5"
      />
      <Pixel x={12.8} y={12} />
    </svg>
  );
}

/** Flutter App Development — stacked panels in flow. */
export function IconFlutter({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn("h-5 w-5", className)}
    >
      <rect
        x="11.6"
        y="3.6"
        width="9"
        height="9"
        rx="1.8"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <rect
        x="3.4"
        y="11.4"
        width="9"
        height="9"
        rx="1.8"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M5.2 6.4c2.6-2 5.6-2.2 8.2-.6"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.45"
      />
      <Pixel x={6.9} y={13.9} />
    </svg>
  );
}

/** Software Development — the terminal. */
export function IconSoftware({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn("h-5 w-5", className)}
    >
      <rect
        x="3.2"
        y="4.6"
        width="17.6"
        height="15"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M3.2 8.4h17.6"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="5.5" cy="6.5" r="0.7" fill="currentColor" opacity="0.5" />
      <circle cx="7.5" cy="6.5" r="0.7" fill="currentColor" opacity="0.5" />
      <path
        d="m7.4 12.4 2.4 2.4-2.4 2.4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Pixel x={12.6} y={16.3} />
    </svg>
  );
}

/** Webflow Development — a flow of connected nodes. */
export function IconWebflow({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn("h-5 w-5", className)}
    >
      <circle cx="4.8" cy="12" r="2" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="19.2" cy="12" r="2" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="12" cy="5.4" r="2" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="12" cy="18.6" r="2" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M6.8 12h2.4M14.8 12h2.4M12 7.4v3.2M12 13.4v3.2"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <Pixel x={10.4} y={10.4} />
    </svg>
  );
}

/** Shopify Development — a storefront bag. */
export function IconShopify({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn("h-5 w-5", className)}
    >
      <path
        d="M6.4 8.6h11.2l1.1 11.2H5.3L6.4 8.6Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M9.2 8.6V6.6a2.8 2.8 0 0 1 5.6 0v2"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M9.2 12.4h5.6"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        opacity="0.45"
      />
      <Pixel x={10.4} y={15} />
    </svg>
  );
}

/** Ecommerce Development — a cart. */
export function IconEcommerce({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn("h-5 w-5", className)}
    >
      <path
        d="M3.8 4.8h2.4l2.6 10.8h9.6l2.2-7.6H6.6"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="9.4" cy="19.2" r="1.7" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="15.6" cy="19.2" r="1.7" stroke="currentColor" strokeWidth="1.6" />
      <Pixel x={10.4} y={10.4} />
    </svg>
  );
}

/* ── Artificial Intelligence services ─────────────────────────────── */

/** Artificial Intelligence — the sparkle with a neural trail. */
export function IconAi({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn("h-5 w-5", className)}
    >
      <path
        d="M12 3.2c.6 4.6 4.2 8.2 8.8 8.8-4.6.6-8.2 4.2-8.8 8.8-.6-4.6-4.2-8.2-8.8-8.8 4.6-.6 8.2-4.2 8.8-8.8Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <circle cx="4.6" cy="5.2" r="1.4" stroke="currentColor" strokeWidth="1.3" opacity="0.5" />
      <circle cx="19.4" cy="18.6" r="1.4" stroke="currentColor" strokeWidth="1.3" opacity="0.5" />
      <Pixel x={10.4} y={10.4} />
    </svg>
  );
}

/** AI Product Development — a launch with an ignition spark. */
export function IconAiProduct({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn("h-5 w-5", className)}
    >
      <path
        d="M12 3.4c-3.4 2.9-4.4 6.8-3.9 11h7.8c.5-4.2-.5-8.1-3.9-11Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="9.4" r="1.7" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M8.1 14.4 5.6 18.2M15.9 14.4l2.5 3.8M12 14.4v4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <Pixel x={10.4} y={19.4} />
    </svg>
  );
}

/** AI Strategy Consulting — a target with a satellite. */
export function IconAiStrategy({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn("h-5 w-5", className)}
    >
      <circle cx="11" cy="13" r="8" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="11" cy="13" r="4.2" stroke="currentColor" strokeWidth="1.6" opacity="0.45" />
      <circle cx="19.2" cy="4.8" r="1.7" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M17.8 6.2 15 9"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.45"
      />
      <Pixel x={9.6} y={11.6} />
    </svg>
  );
}

/** AI Workflow Automation — a routed pipeline. */
export function IconAiWorkflow({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn("h-5 w-5", className)}
    >
      <path
        d="M4 8.2h5.6a3 3 0 0 1 3 3v5.6"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M20 15.8h-5.6a3 3 0 0 1-3-3V7.2"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="m9.6 6 2.4 2.4L14.4 6M14.4 18l-2.4-2.4L9.6 18"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Pixel x={10.4} y={10.4} />
    </svg>
  );
}

/** AI Integration — a plug bridging two systems. */
export function IconAiIntegration({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn("h-5 w-5", className)}
    >
      <path
        d="M8.8 3.8v3.6M15.2 3.8v3.6"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M6.8 7.4h10.4v3.6a5.2 5.2 0 0 1-10.4 0V7.4Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M12 16.4v1.6c0 1.6 1.4 2.2 3 2.2h2.6"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <Pixel x={10.4} y={8.6} />
    </svg>
  );
}

/** Enterprise AI — the tower with a live circuit. */
export function IconEnterpriseAi({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn("h-5 w-5", className)}
    >
      <rect
        x="4.2"
        y="10.4"
        width="7.4"
        height="10.2"
        rx="1.4"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <rect
        x="13.2"
        y="4.4"
        width="6.6"
        height="16.2"
        rx="1.4"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M6.4 13.4h3M6.4 16.2h3M15.4 7.4h2.4M15.4 10.2h2.4"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        opacity="0.5"
      />
      <Pixel x={15.4} y={13.4} />
    </svg>
  );
}

/* ── The roll arrow (»→) — the reference's motion glyph, redrawn in the
     house stroke language; used by the active tab and the Learn-more
     pill. ─────────────────────────────────────────────────────────── */

export function RollArrow({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 23 12"
      fill="none"
      aria-hidden="true"
      className={cn("h-3 w-[23px]", className)}
    >
      <path
        d="M5.4 6h17.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M18.6 1.5 23 6l-4.4 4.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9.8 1.5 14.2 6l-4.4 4.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M1 1.5 5.4 6 1 10.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* ── Registries ───────────────────────────────────────────────────── */

export const TAB_ICONS = {
  design: IconServiceDesign,
  development: IconServiceDev,
  ai: IconServiceAI,
} as const;

export type TabKey = keyof typeof TAB_ICONS;
