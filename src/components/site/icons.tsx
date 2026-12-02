import { cn } from "@/lib/utils";

/**
 * Intactic custom icon set.
 * Style rules: 24px grid (TrailArrow: 26×12), 1.6 stroke, round caps,
 * one filled "pixel" accent per icon echoing the brand mark.
 * All icons are original — not derived from any external icon library.
 */

type IconProps = { className?: string };

/** Motion-trail arrow: two fading dashes flowing into a solid arrow. */
export function TrailArrow({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 26 12"
      fill="none"
      aria-hidden="true"
      className={cn("h-3 w-[26px]", className)}
    >
      <path
        d="M1.5 6h3.5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        opacity="0.4"
      />
      <path
        d="M8.5 6h3.5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path
        d="M15 6h6.5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path
        d="M18.75 2.75 22 6l-3.25 3.25"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Diagonal arrow with a pixel origin — replaces the generic up-right arrow. */
export function ArrowDiag({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn("h-5 w-5", className)}
    >
      <rect
        x="4.75"
        y="15.25"
        width="4"
        height="4"
        rx="1.2"
        fill="currentColor"
        opacity="0.9"
      />
      <path
        d="M12 12 18.5 5.5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path
        d="M11 5.5h7.5V13"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** 2×2 pixel grid — compact brand glyph. */
export function PixelGrid({ className }: IconProps) {
  return (
    <svg viewBox="0 0 12 12" fill="none" aria-hidden="true" className={cn("h-3 w-3", className)}>
      <rect x="1" y="1" width="4.2" height="4.2" rx="1.1" fill="currentColor" />
      <rect x="6.8" y="1" width="4.2" height="4.2" rx="1.1" fill="currentColor" opacity="0.65" />
      <rect x="1" y="6.8" width="4.2" height="4.2" rx="1.1" fill="currentColor" opacity="0.65" />
      <rect x="6.8" y="6.8" width="4.2" height="4.2" rx="1.1" fill="currentColor" />
    </svg>
  );
}

/** Discovery — crosshair targeting with a pixel core. */
export function IconDiscover({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={cn("h-5 w-5", className)}>
      <circle cx="12" cy="12" r="7" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M12 2v3M12 19v3M2 12h3M19 12h3"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <rect x="10.4" y="10.4" width="3.2" height="3.2" rx="0.9" fill="currentColor" />
    </svg>
  );
}

/** Design — bezier curve flowing from a round node to a pixel node. */
export function IconDesign({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={cn("h-5 w-5", className)}>
      <path
        d="M5 19C5 11.3 11.3 5 19 5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="4.6" cy="19.4" r="2.1" stroke="currentColor" strokeWidth="1.6" />
      <rect x="17" y="3" width="4" height="4" rx="1.2" fill="currentColor" />
    </svg>
  );
}

/** Engineering — code brackets around a rising pixel slash. */
export function IconEngineer({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={cn("h-5 w-5", className)}>
      <path
        d="M8.5 4.5H5a1 1 0 0 0-1 1v13a1 1 0 0 0 1 1h3.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M15.5 4.5H19a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-3.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <rect x="10.9" y="8" width="2.2" height="2.2" rx="0.6" fill="currentColor" />
      <rect x="10.9" y="13.8" width="2.2" height="2.2" rx="0.6" fill="currentColor" opacity="0.55" />
    </svg>
  );
}

/** Scale — ascending staircase ending in an up-right arrow. */
export function IconScale({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={cn("h-5 w-5", className)}>
      <path
        d="M3 20.5h5.5V15h5.5V9.5h5.5V4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16.5 4H21v4.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Facebook — circled "f" glyph, stroke-and-fill house style. */
export function IconFacebook({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={cn("h-4 w-4", className)}>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M14.6 7.2h-1.7c-1.8 0-2.9 1.1-2.9 2.9v1.6H8.6v2.3H10v5.4h2.4v-5.4h1.9l.4-2.3h-2.3v-1.4c0-.7.4-1.1 1.1-1.1h1.1V7.2Z"
        fill="currentColor"
      />
    </svg>
  );
}

/** LinkedIn — rounded square with "in", house stroke style. */
export function IconLinkedIn({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={cn("h-4 w-4", className)}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="8.3" cy="8.5" r="1.3" fill="currentColor" />
      <path d="M7.4 11.2h1.8V17H7.4v-5.8Z" fill="currentColor" />
      <path
        d="M12 17v-3.3c0-1.4.9-2.6 2.4-2.6 1.5 0 2.2 1 2.2 2.6V17"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Chevron down — thin, modern dropdown glyph. */
export function ChevronDown({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={cn("h-4 w-4", className)}>
      <path
        d="m6 9.5 6 5.5 6-5.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Phone — handset device with a pixel home key. */
export function IconPhone({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={cn("h-4 w-4", className)}>
      <rect x="7" y="3" width="10" height="18" rx="2.6" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M10.6 5.6h2.8"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <rect x="10.8" y="16.4" width="2.4" height="2.4" rx="0.7" fill="currentColor" />
    </svg>
  );
}

/** Globe — meridian sphere with a pixel ping on the rim. */
export function IconGlobe({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={cn("h-4 w-4", className)}>
      <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M3.5 12h17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path
        d="M12 3.5c2.5 2.3 3.9 5.3 3.9 8.5s-1.4 6.2-3.9 8.5c-2.5-2.3-3.9-5.3-3.9-8.5s1.4-6.2 3.9-8.5Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <rect x="16.7" y="3.7" width="2.3" height="2.3" rx="0.7" fill="currentColor" />
    </svg>
  );
}

/** Email — envelope with soft flap. */
export function IconMail({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={cn("h-4 w-4", className)}>
      <rect x="3" y="5" width="18" height="14" rx="3.2" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="m4.6 7.6 6.1 5c.7.6 1.9.6 2.6 0l6.1-5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
