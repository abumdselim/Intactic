# Industries section — "Personalized for every industry."

> Customisation and testing guide for the home industries shelf and its
> emblem system (work log 99). Next agent: everything here was verified in a
> real browser on a production build; the numbers are probe results, not
> estimates. Related docs: `industries-emblem-spec.md` (design decisions
> D1–D10 + Icon Language Spec), `industries-integration-report.md` (admin +
> a11y + retirement list), `industries-emblem-lab.html` (the visual proof page).

## Purpose & user goal

The home shelf shows the eight sectors Intactic serves and links each to its
`/industries/<slug>` page. It must read as one engineered drafting sheet: the
bright-white "+" lattice is the section's single signature element, each
sector is a specimen emblem drawn in the house icon language, and nothing
competes (F-11).

## Anatomy (one responsive component, `src/components/site/industries.tsx`)

```
section#industries [data-header-theme=dark, bg-navy-deep]
  .industries-shell (flex col; ≥1200w+≥700h: pinned to 100svh, cap 1200)
    header grid: h2 "Personalized for every industry." + intro (400)
    .industries-grid (2 cols phones / 4 cols ≥1200, gap 0)
      .industry-slot (reveal wrapper; carries the 4 .ind-plus corner marks
                      + ind-last-row-2/4 membership classes)
        a.industry-cell (container-type: size; NO box/radius/border/bg — F-1)
          .industry-ordinal  "01"… (11px/500/0.18em, white/50)   [D8]
          .industry-emblem   <IndustryEmblem/> (flex:1, centred; size =
                             clamp(56px, min(72cqh, 44cqw), 152px))
          .industry-copy     h3.industry-name (600, clamp(19px…30px)) [D5]
                             .explore-pill (orange TrailArrow always visible;
                             label hidden until hover/focus, always on touch) [D4]
```

Emblems: `src/components/site/industries/emblems.tsx` — 128×128 viewBox,
tier classes `.p/.s/.t` (2.25/1.5/1.25 stroke @ 100/50/30% currentColor) and
exactly one `.a` accent pixel (`var(--orange-brand)`, 9×9, rx 2.6) at a
semantic node. Keys: `emblem-keys.ts` (shared with the admin picker + server
allow-list). Unknown/missing key → `EmblemGeneric` (corner brackets framing a
pixel) — admin-created industries always render, never broken art (F9).

## States

- **Default** — white emblems on `--navy-deep`, ordinals dim, arrow only.
- **Hover/focus** — accent pixel snaps along the emblem's own `--snap-x/--snap-y`
  (≤4px, butter curve); secondary layers brighten to 0.8; copy lifts 4px;
  arrow slides 4px; the four surrounding "+" marks warm to orange (`:has()`
  bridge from `.industry-slot`). Geometry never moves.
- **Focus-visible** — 2px orange outline INSIDE the cell (offset −3px).
- **Touch (`hover:none`)** — the "Explore more" label is always visible.
- **Reduced motion** — every transition removed; states apply instantly.
- **Unknown icon / admin industries** — generic drafting emblem.
- **Long names** ("Software & ITES") — the copy block wraps within its zone;
  the emblem zone flexes, so nothing overlaps (asserted by the probes).

## Responsive behaviour (measured)

| Viewport | Layout | Cell shape | Emblem |
|---|---|---|---|
| <768 | 2 cols, 4/5 portrait cells (~150–350px wide) | portrait | 56–78px |
| 768–1199 | 2 cols, portrait cells | portrait | 80–120px |
| ≥1200w + ≥700h | **PIN**: 4×2 (or more equal rows) inside 100svh (cap 1200px) | landscape | 116–152px |
| ≥1200w + <700h | flows naturally, 4/5 portrait cells (D3 floor) | portrait | ~129px |

"+" marks: exactly one per grid point — `tl` always, `tr` on last-column cells
(nth-child), `bl` on last-row cells (per-breakpoint slot classes), `br` on the
final cell. 8 cells = 15 marks at every width; any admin count follows the
formula `N + ⌊N/cols⌋ + lastRowSize + 1` (probed at 12 cells: 20 marks PC,
21 mobile).

## Tokens

- Canvas: `--navy-deep` (#070f20) — decision D7 unified the old hard-coded
  `#070b1a` (also swapped the header mega-veil).
- Accent: `--orange-brand` (#ff7a29) — the ONLY accent (F-5): pixels, arrows,
  focus ring, warm marks.
- Emblem stroke scale: `--emb-k` (1; `.emb-sm` = 1.5 at ≤80px renders).
- Type: FONT_SYSTEM ladder only (names 600 fitted, ordinals the eyebrow step).

## Paths

| What | Path |
|---|---|
| Home shelf | `src/components/site/industries.tsx` |
| Emblems | `src/components/site/industries/emblems.tsx` |
| Emblem keys/labels/allow-list | `src/components/site/industries/emblem-keys.ts` |
| Emblem CSS contract + cell anatomy + lattice | `src/app/globals.css` (blocks "Industries EMBLEM CONTRACT", "Industry cells — EMBLEM anatomy", ".industries-grid / .ind-plus") |
| Admin picker | `src/components/admin/doc-editor.tsx` (`EmblemControl`), validation in `src/app/admin/actions.ts` |
| Proof lab | `docs/design/sections/industries-emblem-lab.html` (static, generated) |
| Verifiers | `scripts/verify_emblems.mjs`, `scripts/verify_industries_recompose.mjs`, `scripts/verify_industries_qa.mjs` |

## Step-by-step customisation guide

1. **Change an emblem's drawing** — edit its component in `emblems.tsx`
   (keep: viewBox 128, tier classes, ONE `.a`, ≤14 elements, ≤3 KB, live area
   16–112, centre ±4). Re-run `node scripts/build-emblem-lab.mjs && node
   scripts/verify_emblems.mjs` (gates re-measured) and view the lab.
2. **Change the accent colour** — one token: `--orange-brand` in globals.css.
   The emblems, arrows, focus ring and mark warm-up all read it.
3. **Add an industry from admin** — /admin/industries → Add industry → edit →
   pick an emblem in the icon select → publish. Unknown keys fall back to the
   generic emblem; the server rejects unknown `icon` values (D10). The shelf,
   lattice and pin adapt to any count (QA-probed at 12).
4. **Adjust the PC floor (D3)** — the pin media condition on
   `.industries-shell` in globals.css: `(min-width:1200px) and
   (min-height:700px)`.
5. **Change the lattice strength** — `.ind-plus::before/::after`
   `background-color` (D6: 100% white; the 70% variant is in the lab).
6. **Change a name size** — `.industry-name` clamp in globals.css (ladder
   step stays 600; new sizes need a FONT_SYSTEM §6 note + client approval).

## How to test

```
npm ci && npx prisma generate && npm run build && npx next start -p 3000
NODE_PATH="$(npm root -g)" node scripts/verify_industries_recompose.mjs   # 11-viewport DOM matrix + states
NODE_PATH="$(npm root -g)" node scripts/verify_industries_qa.mjs          # hostile matrix (needs BASE_URL + LIVE_URL)
node scripts/build-emblem-lab.mjs && node scripts/verify_emblems.mjs      # emblem gates
```

## Limitations

- `cqw/cqh` and `:has()` need Safari 16+/Firefox 110+/Chrome 105+; older
  browsers take the fixed fallbacks (84px emblems, 19px names) — graceful.
- WebKit was not run in the sandbox (no binary) — real-iPhone check remains.
- `scripts/verify_live_industries.py` (35 checks) still describes the
  RETIRED raster design — update it to the emblem contract before the next
  production deploy audit, or use the recompose/qa verifiers above.
- The detail pages still use the raster `-hero`/`-hero-og` art (phase 2, D9).
