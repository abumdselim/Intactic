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

/** Stat: live products — vertical rocket with window and exhaust trail. */
export function IconLiveProduct({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={cn("h-5 w-5", className)}>
      <path
        d="M12 2.6c2.6 2 3.9 4.7 3.9 8v2.5c0 1-.4 1.9-1.2 2.5l-1.4 1.2h-2.6l-1.4-1.2a3.3 3.3 0 0 1-1.2-2.5v-2.5c0-3.3 1.3-6 3.9-8Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M9.1 15.4 6.9 18c-.4.5-.1 1.3.6 1.3h1.9"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14.9 15.4 17.1 18c.4.5.1 1.3-.6 1.3h-1.9"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="10.6" y="7.5" width="2.8" height="2.8" rx="1.5" fill="currentColor" />
      <path
        d="M12 18.6v2.8"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Stat: client retention — repeat cycle arrows around a pixel core. */
export function IconRetention({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={cn("h-5 w-5", className)}>
      <path
        d="M5.6 8.3a7.5 7.5 0 0 1 12.9 0"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M15.9 5.7l2.6 2.6-2.6 2.6"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M18.4 15.7a7.5 7.5 0 0 1-12.9 0"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M8.1 18.3l-2.6-2.6 2.6-2.6"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="10.8" y="10.8" width="2.4" height="2.4" rx="0.7" fill="currentColor" />
    </svg>
  );
}

/** Stat: industries — corporate briefcase with pixel clasp. */
export function IconIndustries({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={cn("h-5 w-5", className)}>
      <rect x="3.8" y="7.8" width="16.4" height="12" rx="2.6" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M9.2 7.8V6.4c0-1.1.9-2 2-2h1.6c1.1 0 2 .9 2 2v1.4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path d="M3.8 12.6h6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M14.2 12.6h6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <rect x="10.9" y="11.3" width="2.2" height="2.6" rx="0.7" fill="currentColor" />
    </svg>
  );
}

/** Stat: in-house team — two-person group, partner head is the pixel accent. */
export function IconTeam({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={cn("h-5 w-5", className)}>
      <circle cx="9" cy="7.8" r="3.3" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M3.7 19.6a5.6 5.6 0 0 1 11.2 0"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="16.9" cy="8.9" r="2.3" fill="currentColor" />
      <path
        d="M16 19.6c.3-2.6 2.3-4.6 4.9-4.9"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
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
