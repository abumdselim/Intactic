import { cn } from "@/lib/utils";
import { PixelGrid } from "../icons";

/**
 * Product icon family — extends the Intactic house icon style
 * (icons.tsx): 24px grid, 1.6 stroke, round caps, one filled "pixel"
 * accent per icon echoing the brand mark. Used on the /products page
 * for the four portfolio slots (2026-12-03).
 *
 * PRODUCT_ICONS maps the `icon` keys in products/data.ts to components;
 * a missing key falls back to the pixel grid (a typo can never crash a
 * page — the same contract as INDUSTRY_ICONS / MENU_ICONS).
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

/** Platform — a product window with an active row and a status pixel. */
export function IconProductPlatform(props: IconProps) {
  return (
    <Svg {...props}>
      <rect x="3.5" y="4.5" width="17" height="15" rx="2.6" stroke="currentColor" strokeWidth="1.6" />
      <path d="M3.5 9h17" stroke="currentColor" strokeWidth="1.6" />
      <path d="M7 13h6.4M7 16h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.55" />
      <rect x="15.9" y="13.9" width="2.2" height="2.2" rx="0.7" fill="currentColor" />
    </Svg>
  );
}

/** App — a phone with a live screen and a pixel button. */
export function IconProductApp(props: IconProps) {
  return (
    <Svg {...props}>
      <rect x="7" y="3.5" width="10" height="17" rx="2.6" stroke="currentColor" strokeWidth="1.6" />
      <path d="M10.2 6h3.6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.55" />
      <path d="M10 12.4h4M10 15h2.6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.55" />
      <rect x="12.6" y="17.1" width="2" height="2" rx="0.65" fill="currentColor" />
    </Svg>
  );
}

/** Web — a browser globe with a meridian and a pixel node. */
export function IconProductWeb(props: IconProps) {
  return (
    <Svg {...props}>
      <circle cx="12" cy="12" r="8.2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M3.8 12h16.4M12 3.8c2.3 2.2 3.4 5 3.4 8.2s-1.1 6-3.4 8.2c-2.3-2.2-3.4-5-3.4-8.2s1.1-6 3.4-8.2Z" stroke="currentColor" strokeWidth="1.4" opacity="0.6" />
      <rect x="16.2" y="6.2" width="2" height="2" rx="0.65" fill="currentColor" />
    </Svg>
  );
}

/** Intelligence — an AI spark over a circuit hairline. */
export function IconProductIntelligence(props: IconProps) {
  return (
    <Svg {...props}>
      <path
        d="M12 4.6l1.7 4.1 4.1 1.7-4.1 1.7L12 16.2l-1.7-4.1L6.2 10.4l4.1-1.7L12 4.6Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M5.4 18.6h5M15.2 20.2h3.4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
      <rect x="16.6" y="16.8" width="2" height="2" rx="0.65" fill="currentColor" />
    </Svg>
  );
}

export const PRODUCT_ICONS: Record<string, (props: IconProps) => React.ReactElement> = {
  platform: IconProductPlatform,
  app: IconProductApp,
  web: IconProductWeb,
  intelligence: IconProductIntelligence,
  PixelGrid,
};
