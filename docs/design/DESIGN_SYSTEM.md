# Intactic — Emblem Design System (in-house vector icon language)

> The emblem layer for the home industries shelf (work log 99). The 24px
> pictogram language lives in `src/components/site/icons.tsx` +
> `industries/icons.tsx`; the emblems are its large-format sibling drawn on a
> 128 grid. Spec + decision record: `docs/design/sections/
> industries-emblem-spec.md`.

## The language (Icon Language Spec v1)

| Rule | Value |
|---|---|
| Canvas | `viewBox="0 0 128 128"`, `fill="none"`, `aria-hidden` |
| Live area | all geometry inside [16, 112]² |
| Grid | 4-unit module |
| Tiers | `.p` 2.25 @ 100% · `.s` 1.5 @ 50% · `.t` 1.25 @ 30% (currentColor) |
| Caps | round caps + joins; rect radii 2.6 (pixel) / 8 (containers) |
| Accent | exactly ONE filled pixel per emblem — 9×9, rx 2.6, `var(--orange-brand)` — at a semantic node |
| Fills | none except the pixel; no gradients/filters/blur/masks/raster |
| Balance | bbox centre within ±4 units of (64,64); bbox inside the live area |
| Budget | ≤14 elements, ≤3 KB raw |
| Colour | `currentColor` + tier classes → works on any surface (inversion: navy line + orange pixel on white) |
| Hover | per-emblem `--snap-x/--snap-y` (≤4px) on the pixel; secondary layers brighten — transform/opacity only |
| Scale | strokes = tier × `--emb-k` (`--emb-k` 1.5 under 80px renders) — NOT `vector-effect: non-scaling-stroke` |

## The set (metaphors = the 24px family, log 48)

| Key | Emblem | Accent node | Snap |
|---|---|---|---|
| `edtech` | mortarboard + open book | tassel tip | +2,+2 |
| `ecommerce` | bag + rising trend | trend endpoint | +3,−3 |
| `legaltech` | level-beam scales | fulcrum | −2,+3 |
| `pharma` | lab flask | dose node (neck) | −2,+3 |
| `telecom` | lattice mast + beacon | beacon (emitter centre) | 0,−3 |
| `retail` | scalloped-awning storefront | open-sign (door head) | +2,−2 |
| `software-ites` | code window + brackets | caret | +3,0 |
| `startups` | rocket + trajectory (pre-rotated 24°) | goal star | +2,−2 |
| `generic` | drafting corner brackets + ticks | sheet centre | 0,0 |

## Gates (automated, rerunnable)

`node scripts/build-emblem-lab.mjs` regenerates the contact sheet FROM
`emblems.tsx` + the globals.css contract; `node scripts/verify_emblems.mjs`
measures G1–G7 in headless Chromium (silhouette squint shot, tier classes,
getBBox balance, single 9×9 pixel, no banned elements + budgets, white-surface
inversion, hover snap + reduced-motion snap). Never hand-edit the lab HTML.

## Where the rules live

- Components: `src/components/site/industries/emblems.tsx`
- CSS contract: `src/app/globals.css` — block "Industries EMBLEM CONTRACT"
- Keys/labels/allow-list: `src/components/site/industries/emblem-keys.ts`
- Cell sizing/anatomy: `src/app/globals.css` — block "Industry cells — EMBLEM
  anatomy" + `industries.tsx`
