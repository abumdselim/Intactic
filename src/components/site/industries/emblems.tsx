import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Industries EMBLEM SYSTEM (Prompt 2) — the eight sector emblems + a
 * generic fallback, drawn on the 128×128 drafting grid per the approved
 * Icon Language Spec v1 (docs/design/sections/industries-emblem-spec.md §4):
 *   • three line tiers — `.p` 2.25 @100% · `.s` 1.5 @50% · `.t` 1.25 @30%
 *     (stroke widths come from the CSS contract in globals.css, scaled by
 *     `--emb-k`; `.emb-sm` bumps the multiplier at ≤80px renders so
 *     hairlines never drop sub-pixel on phones)
 *   • exactly ONE filled accent pixel per emblem (`.a`, 9×9 rx 2.6,
 *     var(--orange-brand)) at a semantic node, with a per-emblem hover
 *     snap vector (--snap-x/--snap-y, ≤4px, transform-only)
 *   • colour = currentColor + tier classes (works on any surface; the
 *     pixel is the only literal token), no fills/gradients/filters
 *   • ≤14 elements, ≤3 KB raw per emblem; metaphors match the 24px
 *     INDUSTRY_ICONS family (log 48)
 *
 * `<IndustryEmblem iconKey …>` maps the Industry.icon / INDUSTRY_ICONS key
 * → emblem; unknown/missing keys (admin-created industries) fall back to
 * EmblemGeneric — no broken raster, no empty alt (F9 closed).
 * Rendered sizes come from the CELL (container-query clamp in
 * industries.tsx, Prompt 3) — the emblem is never object-fit, so it can
 * never crop (F1 closed).
 */

export type EmblemProps = {
  /** Rendered square size in px. ≤80px adds `emb-sm` (stroke bump). */
  size?: number;
  className?: string;
};

function EmblemSvg({
  size,
  className,
  snap = [3, -3],
  children,
}: EmblemProps & { snap?: [number, number]; children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 128 128"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={cn("emb", size !== undefined && size <= 80 && "emb-sm", className)}
      style={
        {
          ...(size !== undefined ? { width: size, height: size } : null),
          "--snap-x": `${snap[0]}px`,
          "--snap-y": `${snap[1]}px`,
        } as CSSProperties
      }
    >
      {children}
    </svg>
  );
}

/** EdTech — mortarboard over an open book; tassel-tip pixel. */
export function EmblemEdtech(props: EmblemProps) {
  return (
    <EmblemSvg {...props} snap={[2, 2]}>
      {/* mortarboard */}
      <path className="p" d="M62 22 104 42 62 62 20 42Z" />
      {/* cap band */}
      <path className="p" d="M40 52v10c0 9 9.5 15 22 15s22-6 22-15V52" />
      {/* tassel */}
      <path className="s" d="M104 42v22" />
      {/* open book — two page rows + spine */}
      <path className="s" d="M28 95c11-5 23-5 34 1 11-6 23-6 34-1" />
      <path className="t" d="M30 106c10.5-4.5 21.5-4.5 32 .8 10.5-5.3 21.5-5.3 32-.8" />
      <path className="t" d="M62 96v10" />
      {/* pixel — tassel tip */}
      <rect className="a" x="99.5" y="64" width="9" height="9" rx="2.6" />
    </EmblemSvg>
  );
}

/** E-Commerce — shopping bag with a rising trend; pixel on the trend's
    endpoint (the conversion point). */
export function EmblemEcommerce(props: EmblemProps) {
  return (
    <EmblemSvg {...props} snap={[3, -3]}>
      {/* bag */}
      <path
        className="p"
        d="M34 30h60l4 60a10.5 10.5 0 0 1-10.5 12H40.5A10.5 10.5 0 0 1 30 90Z"
      />
      {/* handle */}
      <path className="p" d="M48 30c0-6.5 7-11 16-11s16 4.5 16 11" />
      {/* rising trend */}
      <path className="s" d="M46 94l12-12 8 7 16-19" />
      {/* pixel — trend endpoint */}
      <rect className="a" x="77.5" y="65.5" width="9" height="9" rx="2.6" />
    </EmblemSvg>
  );
}

/** Legal Tech — level-beam scales; pixel at the fulcrum. */
export function EmblemLegaltech(props: EmblemProps) {
  return (
    <EmblemSvg {...props} snap={[-2, 3]}>
      {/* beam + column + base */}
      <path className="p" d="M28 40h72" />
      <path className="p" d="M64 40v52" />
      <path className="p" d="M46 92h36" />
      {/* hangers */}
      <path className="s" d="M28 40v20M100 40v20" />
      {/* pans */}
      <path className="p" d="M16 60h24c0 9.5-24 9.5-24 0Z" />
      <path className="p" d="M88 60h24c0 9.5-24 9.5-24 0Z" />
      {/* pixel — fulcrum */}
      <rect className="a" x="59.5" y="35.5" width="9" height="9" rx="2.6" />
    </EmblemSvg>
  );
}

/** Pharma — lab flask; pixel = dose node on the neck. */
export function EmblemPharma(props: EmblemProps) {
  return (
    <EmblemSvg {...props} snap={[-2, 3]}>
      {/* lip + flask body */}
      <path className="p" d="M52 22h24" />
      <path className="p" d="M58 22v26L34 94c-3.5 8 2 12 8 12h44c6 0 11.5-4 8-12L70 48V22" />
      {/* liquid wave + one bubble */}
      <path className="s" d="M44 84c7-4 13 4 20 0s13-4 20 0" />
      <circle className="s" cx="57" cy="97" r="3.5" />
      {/* pixel — dose node */}
      <rect className="a" x="59.5" y="28" width="9" height="9" rx="2.6" />
    </EmblemSvg>
  );
}

/** Telecom — lattice mast with a beacon; pixel centred in the emitter. */
export function EmblemTelecom(props: EmblemProps) {
  return (
    <EmblemSvg {...props} snap={[0, -3]}>
      {/* emitter */}
      <circle className="p" cx="64" cy="38" r="7" />
      {/* lattice legs + base */}
      <path className="p" d="M64 45 48 106M64 45l16 61" />
      <path className="p" d="M38 106h52" />
      {/* cross-braces */}
      <path className="s" d="M58.5 66h11M53.5 86h21M58.5 66l16.5 20M70 66 53.5 86" />
      {/* near + far signal arcs */}
      <path className="s" d="M76.4 25.6a17.5 17.5 0 0 1 0 24.8M51.6 25.6a17.5 17.5 0 0 0 0 24.8" />
      <path className="t" d="M85.2 16.8a30 30 0 0 1 0 42.4M42.8 16.8a30 30 0 0 0 0 42.4" />
      {/* pixel — beacon */}
      <rect className="a" x="59.5" y="33.5" width="9" height="9" rx="2.6" />
    </EmblemSvg>
  );
}

/** Retail — scalloped-awning storefront; pixel = open-sign node in the
    door head. */
export function EmblemRetail(props: EmblemProps) {
  return (
    <EmblemSvg {...props} snap={[2, -2]}>
      {/* awning ridge + slants */}
      <path className="p" d="M22 30h84l4 24" />
      {/* scalloped valance */}
      <path
        className="p"
        d="M110 54a9 9 0 0 1-18 0 9 9 0 0 1-18 0 9 9 0 0 1-18 0 9 9 0 0 1-18 0 9 9 0 0 1-18 0"
      />
      {/* shop body */}
      <path className="p" d="M26 63v39h76V63" />
      {/* door */}
      <path className="s" d="M52 102V78h24v24" />
      {/* display windows */}
      <path className="t" d="M34 74h10v12H34Z" />
      <path className="t" d="M84 74h10v12H84Z" />
      {/* pixel — open sign */}
      <rect className="a" x="59.5" y="82" width="9" height="9" rx="2.6" />
    </EmblemSvg>
  );
}

/** Software & ITES — code window; pixel = the caret between the
    brackets ("we write the code"). */
export function EmblemSoftwareItes(props: EmblemProps) {
  return (
    <EmblemSvg {...props} snap={[3, 0]}>
      {/* window + toolbar rule */}
      <rect className="p" x="20" y="24" width="88" height="72" rx="8" />
      <path className="s" d="M20 46h88" />
      {/* brackets */}
      <path className="p" d="M46 54 36 62l10 8M82 54l10 8-10 8" />
      {/* deploy baseline */}
      <path className="s" d="M28 106h72" />
      {/* pixel — the caret */}
      <rect className="a" x="59.5" y="57.5" width="9" height="9" rx="2.6" />
    </EmblemSvg>
  );
}

/** Startups — rocket on a dashed ascent trajectory; pixel = the goal
    star (top-right, the 24px family's own node).
    Geometry note: the rocket is drawn PRE-ROTATED 24° about (64,60) —
    every coordinate is the exact affine transform of a vertical draft —
    so getBBox() stays exact (a live <g transform> would make Chromium
    report the rotated bbox RECT, over-inflating G3). */
export function EmblemStartups(props: EmblemProps) {
  return (
    <EmblemSvg {...props} snap={[2, -2]}>
      {/* body */}
      <path
        className="p"
        d="M81.89 19.81c6.08 15.84-1.04 36.75-13.74 52.99L51.71 65.47c3.57-20.3 14.34-39.59 30.18-45.67Z"
      />
      {/* porthole */}
      <circle className="p" cx="72.95" cy="39.9" r="6" />
      {/* swept fins */}
      <path className="p" d="M54.97 58.17 29.38 66.48l11.78 3.05M71.41 65.49l3.54 19.09-10.15-6.71" />
      {/* plume */}
      <path className="s" d="M52.83 70.35q-1.03 17.06 10.96 4.88" />
      {/* ascent trajectory */}
      <path className="t" d="M20 108c6-16 16-28 30-36" strokeDasharray="3 7" />
      {/* pixel — goal star */}
      <rect className="a" x="101.5" y="22" width="9" height="9" rx="2.6" />
    </EmblemSvg>
  );
}

/** Generic — the drafting sheet itself: corner brackets framing a
    centred pixel. The fallback for admin-created industries with an
    unknown/missing icon key (F9): a proper emblem, never broken art. */
export function EmblemGeneric(props: EmblemProps) {
  return (
    <EmblemSvg {...props} snap={[0, 0]}>
      {/* drafting corner brackets */}
      <path className="p" d="M36 24H24v12M92 24h12v12M104 92v12H92M36 104H24V92" />
      {/* centre ticks */}
      <path className="t" d="M52 64h8M68 64h8M64 52v8M64 68v8" />
      {/* pixel — the specimen node */}
      <rect className="a" x="59.5" y="59.5" width="9" height="9" rx="2.6" />
    </EmblemSvg>
  );
}

/** Registry — keys mirror the Industry.icon / INDUSTRY_ICONS keys
    (industries/data.ts owns them). `generic` is the explicit fallback. */
export const EMBLEMS: Record<
  string,
  (props: EmblemProps) => ReactNode
> = {
  edtech: EmblemEdtech,
  ecommerce: EmblemEcommerce,
  legaltech: EmblemLegaltech,
  pharma: EmblemPharma,
  telecom: EmblemTelecom,
  retail: EmblemRetail,
  "software-ites": EmblemSoftwareItes,
  startups: EmblemStartups,
  generic: EmblemGeneric,
};

export type EmblemKey = keyof typeof EMBLEMS;

/** The one way a surface renders an industry emblem: resolve the icon
    key (unknown/missing → EmblemGeneric) and size it explicitly. */
export function IndustryEmblem({
  iconKey,
  size,
  className,
}: {
  iconKey?: string | null;
  size?: number;
  className?: string;
}) {
  const Emblem = (iconKey && EMBLEMS[iconKey]) || EmblemGeneric;
  return <Emblem size={size} className={className} />;
}
