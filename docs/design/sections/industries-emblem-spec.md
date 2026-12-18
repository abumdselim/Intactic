# Industries section — Emblem redesign spec (Prompt 1 output)

> Design direction, icon language spec v1, emblem briefs, layout plan and the
> D1–D10 decision record for the "Personalized for every industry." recomposition.
> Prepared by the takeover agent, 2026-12-18. Docs-only step — no source file touched.
> Decisions D1–D10 record the Series' recommended (R) answers, adopted under the
> client's standing stepwise-execution directive; the client can override any of
> them and Prompt 2/3 work is structured so a swap is cheap.
>
> **UPDATE 2026-12-18 (client screenshot pass — shipped in work log 106):**
> the client exercised exactly that override right, three moves:
> 1. **D8 REVOKED** — the drafting ordinals ("01"…) are REMOVED (client:
>    "1,2,3,4, count should be removed"). `.industry-ordinal` CSS + span gone.
> 2. **F-2 REVOKED** — the "+" shelf-lattice mark layer is REMOVED (client:
>    "+ mark should be removed"): corner spans, `.ind-plus` CSS, per-breakpoint
>    wiring, the `:has()` orange warm-up and the `ind-last-row-*` classes.
>    The backgroundless cells (F-1) and column floors (F-4) are unchanged.
> 3. **BOLD PASS + LEFT-COLUMN ALIGNMENT** — tiers widened/raised
>    (.p 3.25 @100% · .s 2.5 @75% · .t 1.75 @55%, `--emb-k` scaling and the
>    one-orange-pixel contract unchanged) and the emblem moved INTO the copy
>    column (`.industry-emblem` justify-content: flex-start + the copy's
>    padding classes): each cell now stacks icon → name → explore link on one
>    left edge, per the client's annotated screenshot. Sections below still
>    describe the original approved design; where this update contradicts
>    them, THIS update wins.

## 1. Request brief (charter §2)

- **Understanding:** the home industries section reads "bekhappa" because a
  portrait raster artwork set is forced into landscape cells (F1), carries
  off-brand colours and banned decoration (F2/F4), has no shared optical system
  (F5) and breaks for admin-created industries (F9). The client approved the
  section's structure (backgroundless cells, "+" lattice, one-page PC pin,
  name-only cards) — the *artwork layer* is what gets replaced.
- **Deliverable:** (a) this spec; (b) Prompt 2 — a 9-emblem in-house vector set
  (8 industries + generic) + CSS contract + static proof page; (c) Prompt 3 — the
  recomposed `industries.tsx` + industries CSS block; (d) Prompt 4 — admin picker,
  a11y, retirement list; (e) Prompt 5/6 — QA + docs.
- **Locations:** `src/components/site/industries.tsx`, the industries block of
  `src/app/globals.css`, new `src/components/site/industries/emblems.tsx`,
  `docs/design/sections/industries-emblem-lab.html` (proof page, not a route).
- **Acceptance criteria:** Appendix C of the Series (no crop/overlap at any
  probed size; one accent; one canvas token; G1–G7 pass; F-1…F-11 still true;
  a11y verified; ≈221 KB section payload removed; neighbours unchanged; deletions
  list-only until approval; docs complete).
- **Assumptions:** D9 keeps detail pages out of scope this phase; the existing
  copy (heading, intro, 8 names, "Explore more") is unchanged except the
  FONT_SYSTEM weight fix (N1); the 24px pictogram family keeps serving detail
  pages (eyebrow/challenges/chips) untouched.

## 2. Design concept

**"Eight engineered emblems on a drafting sheet."** The "+" lattice is the
sheet's registration marks; each industry is a specimen drawn with the same
precision as the logo's pixel. Concretely: the approved backgroundless shelf
stays; the raster illustrations leave; each cell gets ONE scaled-up emblem drawn
in the house icon language (primary stroke + 50% secondary + exactly one filled
pixel), an optional drafting ordinal ("01"…), and the copy block. The emblem is
geometry, not illustration: no glow, no scene, no props — it reads at 48px and
survives inversion on white.

**Swap test (honest):** remove the names and the emblems still say "Intactic" —
the pixel accent, the drafting ordinals and the white "+" sheet are brand-owned
devices; nothing else on the marketing web draws this way. The concept reuses
only approved elements (backgroundless float, "+" lattice, single orange, PJS
type) and scales up an existing family rather than importing a style.

**Category conventions:** keep the sector's anchor object (cap, bag, scales,
flask, mast, storefront, code window, rocket) — recognition lives there;
differentiate through *composition* (one primary object + one supporting context
layer), never through decoration. Metaphors match the existing 24px
`INDUSTRY_ICONS` set 1:1 (client-approved language, log 48).

**Alternatives considered (not recommended):** (a) regenerate unified raster art
— keeps the 221 KB payload, cannot pass G-gates deterministically, slower to
iterate; (b) plain 24px pictograms scaled up — too sparse at 128px, reads empty
in a 330px cell. The vector emblem system wins on payload, consistency, a11y and
admin-extensibility.

## 3. Seed critique (Appendix A v0 → what Prompt 2 fixes)

| Seed | Defects found | Fix carried into Prompt 2 |
|---|---|---|
| EdTech | "Book" is two free curves — reads as waves, not a book (Series-flagged); tassel pixel hangs mid-air off a 50% line | Proper open book (two page panels + spine line, secondary tier); pixel stays the tassel tip at the board's corner node |
| E-Commerce | Trend line's end (81,68) and pixel centre (85,67) do not coincide — pixel floats; bag foot asymmetric (q-curve) | Pixel centred exactly on the trend endpoint (the "conversion point"); bag path rebuilt symmetric |
| Legal Tech | Beam tilted → two pans at different heights = busy at 48px; 24px family uses a level beam | Level beam, symmetric pans, pixel at the fulcrum node; fewer elements, calmer authority |
| Pharma | Two micro-bubbles (r3/r2 ≈ sub-pixel at 48px) = noise (G5); otherwise strong | One bubble max (or none), liquid wave kept; pixel = dose node on the neck |
| Telecom | No emitter: arcs orbit empty space; pixel floats between arcs | Emitter circle (primary) added; pixel centred INSIDE it (the beacon); lattice mast rebuilt from the emitter |
| Retail | Pixel floats above the awning (Series-flagged); awning rib ticks add noise | Pixel moves to a meaningful node (door "open-sign" position); ribs reduced to tertiary ticks that touch the valance |
| Software | Generic code-window feel (Series-flagged); pixel in toolbar is arbitrary | Pixel becomes the caret between the brackets ("we write the code"); toolbar dot removed; one text line kept |
| Startups | Fins read as arrowheads, flame weak (Series-flagged); trajectory pixel arbitrary | Fins reshaped as swept deltas hugging the body; two-step plume; pixel = the star/goal node top-right (24px metaphor), trajectory dashed tertiary |
| (none) | No fallback exists at all | **EmblemGeneric**: four corner brackets framing a centred pixel — "your sector, drafted here"; ≤7 elements |

## 4. Icon Language Spec v1 (approvable table)

| Rule | Value |
|---|---|
| Canvas | `viewBox="0 0 128 128"`, `fill="none"`, `aria-hidden` by default |
| Live area | all geometry inside [16, 112] × [16, 112]; G3 bounding-box gate |
| Module | 4-unit grid; coordinates snap to 2-unit halves where needed |
| Line tiers | `.p` primary 2.25 @ 100% · `.s` secondary 1.5 @ 50% · `.t` tertiary 1.25 @ 30% — `currentColor`, round caps + joins |
| Caps/corners | round caps/joins everywhere; rect radii = 2.6 (pixel) / 8 (containers); never mix |
| Accent | exactly ONE `.a` pixel: 9×9, rx 2.6, `fill: var(--orange-brand)`, placed at a semantic node (tassel tip, conversion point, fulcrum, dose node, beacon, open-sign, caret, goal star, sheet centre) |
| Fills | none except the pixel; no gradients, filters, blur, masks, raster, `<image>`, `<foreignObject>` |
| Balance | visual centroid within ±4 units of (64,64) — computed via getBBox in the proof loop |
| Budget | ≤ 14 SVG elements, ≤ 3 KB raw per emblem (print sizes in the lab) |
| Stroke scaling | **per-size CSS multiplier** (recommended over `vector-effect: non-scaling-stroke`): `.emb` reads `--emb-k` (default 1); tiers render `calc(<tier> * var(--emb-k))`; the ≤80px bracket sets `--emb-k: 1.5` so hairlines never drop sub-pixel at phone sizes; non-scaling-stroke rejected — it would invert the weight hierarchy across sizes and blur at 200% zoom/DPR2 |
| Colour | `currentColor` + tier classes only; pixel is the sole literal token; inversion on white = navy line + orange pixel (G6) |
| Hover vectors | per-emblem `--snap-x/--snap-y` custom properties on the `<svg>` root; pixel translate ≤ 4px, secondary drift ≤ 2px — transform/opacity only |

## 5. Emblem briefs (8 + generic)

1. **EdTech** — mortarboard over an open book. Primary: board diamond + cap band; secondary: open book (two page panels, spine); accent: tassel tip node at the board's corner. Snap: +2,+2 (tassel swings down-right). Avoid: graduation-scene clutter, diploma scrolls.
2. **E-Commerce** — shopping bag with rising trend. Primary: bag + handle; secondary: trend polyline; accent: trend endpoint (conversion point). Snap: +3,−3 (trend continues up-right). Avoid: carts, price tags, coin stacks.
3. **Legal Tech** — scales of justice, level beam. Primary: column, beam, two pans; secondary: pan hangers; accent: fulcrum node. Snap: −2,+3 (judgment settles). Avoid: gavels, courthouses, paragraph glyphs.
4. **Pharma** — lab flask. Primary: flask body + neck + lip bar; secondary: liquid wave; accent: dose node on the neck. Snap: −2,+3 (drop falls). Avoid: capsules, DNA helixes, molecule constellations.
5. **Telecom** — lattice mast with beacon. Primary: emitter circle + mast legs + base; secondary: cross-braces + near arcs; tertiary: far arcs; accent: beacon centred in the emitter. Snap: 0,−3 (signal lifts). Avoid: phones, satellites, 5G text.
6. **Retail** — storefront with scalloped awning. Primary: awning band + scallops + shop body; secondary: door; tertiary: window ticks; accent: open-sign node in the door head. Snap: +2,−2 (door opens). Avoid: shopping bags (E-Com owns it), trolleys, sale bursts.
7. **Software & ITES** — code window with caret. Primary: window + brackets; secondary: toolbar rule + one base line; accent: caret between the brackets. Snap: +3,0 (line written). Avoid: terminal `$`, gears, branch graphs.
8. **Startups** — rocket on its pad trajectory. Primary: rotated rocket body + porthole + swept fins; secondary: plume; tertiary: dashed trajectory; accent: goal star top-right. Snap: +2,−2 (ascent). Avoid: moon/planet props, dollar rockets, paper planes.
9. **Generic (EmblemGeneric)** — drafting corner brackets framing a centred pixel. Primary: four L-brackets; tertiary: centre crosshair ticks; accent: sheet-centre pixel. Snap: 0,0 (registered). Used for any unknown/missing `icon` key — admin industries never render broken art again (F9).

## 6. Layout wireframes (cell anatomy — nothing overlaps)

```
≥1200 landscape cell (~330×170–330×330)      768–1199 + <768 portrait cell (~195×244)
┌────────────────────────────────┐           ┌──────────────┐
│ 01  ── ordinal, top-left       │           │ 01           │
│                                │           │   ◇ emblem   │
│         ◇ EMBLEM               │           │   (≈34cqw)   │
│      (container-fitted,        │           │              │
│       centred in free space)   │           │ EdTech       │
│                                │           │ Explore more→│
│ EdTech            Explore →    │           └──────────────┘
└────────────────────────────────┘           copy pinned bottom-left;
copy pinned bottom-left; emblem              emblem centred between ordinal
centred between ordinal and copy             top edge and copy top edge
```

- Cell becomes a size container (`container-type: size` on `.industry-cell`).
- Emblem size: `clamp(56px, min(46cqh, 40cqw), 152px)` — it can never crop
  because it is sized FROM the cell, never object-fit into it (F1 killed).
  **Measured adjustment (Prompt 3 probes):** sizing from the whole CELL let
  short pinned cells graze the copy block (the ordinal+copy footprint eats
  ~120px of cell height). The shipped formula sizes from the EMBLEM ZONE
  (the zone itself is the size container):
  `clamp(56px, min(72cqh, 44cqw), 152px)` — same clamps, correct reference
  frame; verified at 1366×768 and 1200×700 pinned cells (the two probe
  widths that caught the difference).
- Ordinal (D8): `01…08` top-left, 11px/500, tracking 0.18em, white/50 — order
  comes from array index, not data.
- Copy zone: name (D5) + CTA (D4) pinned bottom-left as today; copy is a
  flow block so long names ("Software & ITES") wrap without touching the emblem
  (emblem zone = cell minus copy/ordinal reserves; assertion (b) in Prompt 3).
- No veil, no `<img>`, no object-cover, no zoom/brightness filters — those die
  with the raster (F-1 backgroundless preserved: still no box/border/radius/bg).

## 7. Typography + tokens plan

- **Names (D5):** `clamp(19px, min(10.5cqw, 18cqh), 30px)`, weight 600,
  `font-heading`, tracking-tight — ladder step 3, replaces the 19/25/32 ramp
  with a container-fitted one. Phones keep the approved ≥19px floor.
- **CTA (D4):** 13px/600 `--orange-brand` + TrailArrow; label hidden at rest on
  hover-capable devices, revealed on hover/focus; always rendered under
  `(hover: none)`. Arrow always visible. Weight/size unchanged from approved.
- **Intro paragraph:** `font-light` → `font-normal` (N1, FONT_SYSTEM law);
  wording untouched.
- **Ordinal:** 11px/500 uppercase tracking-[0.18em] — eyebrow range, no new
  weight; documented as the section's one new micro role.
- **Tokens:** canvas = existing `--navy-deep` (D7 — new token NOT created);
  emblem tiers/snap live in the `.emb` CSS contract (`--emb-k`, `--snap-x/y`);
  emblem/copy sizes are inline `clamp()`/cq values in the industries block.
- **No other size or weight** is introduced; FONT_SYSTEM.md gets a §6 note in
  the Prompt 3 commit.

## 8. Motion spec (F-8)

- **Hover/focus:** pixel snaps along `--snap-x/--snap-y` (≤4px, butter curve
  0.6s); secondary layers drift ≤2px and rise to 0.8 opacity (0.45s); name block
  lifts 4px (existing); TrailArrow slides 4px (existing); the four surrounding
  "+" marks warm to orange (existing `:has()` bridge). Geometry never moves.
- **Entrance:** unchanged — per-cell 16px rise + 70ms stagger, once, on view.
- **Reduced motion:** every transition `none`, every hover transform/opacity
  change instant; selectors updated to the LIVE classes only (dead raster rules
  `.industry-cell img` removed).
- **Forbidden:** stroke-draw/dasharray animation, blur reveals, any non
  transform/opacity property (F-8, F-11 quiet-emblem rule).

## 9. Decisions D1–D10 (record)

| ID | Decision | Answer adopted | If overridden later |
|---|---|---|---|
| D1 | Visual system | **In-house vector emblems** (R) | raster regeneration = new Prompt 2 pass |
| D2 | Emblem palette | **White line + 50% secondary + ONE orange pixel** (R) | swap tier colours in `.emb` contract only |
| D3 | One-page PC pin | **Keep pin, add floor:** pin applies only at `(min-width:1200px) and (min-height:700px)`; below, section flows naturally with a ≥320px cell floor (R) | drop floor = delete one media condition |
| D4 | Per-cell CTA | **Arrow always visible; label on hover/focus; always visible on `(hover:none)`** (R) | restore 8 labels = one class change |
| D5 | Name size | **Container-fitted clamp(19px, min(10.5cqw, 18cqh), 30px)** (R) | restore 19/25/32 ramp = one class change |
| D6 | "+" mark strength | **Keep 100% white** (current client-approved state); 70% variant rendered in the lab for the record — **SUPERSEDED 2026-12-18: the whole "+" layer is removed (client request, work log 106)** | one CSS value |
| D7 | Section canvas | **Unify to `--navy-deep`**; every hard-coded `#070b1a` replaced (incl. the 1-line header mega-veil diff, behaviour untouched) (R) | revert = one value per site |
| D8 | Ordinal micro-index | **Yes — "01–08", ordinal only, not data** (R) — **REVOKED 2026-12-18: client asked for the counts to be removed; ordinals deleted (work log 106)** | remove one element |
| D9 | Detail-page heroes | **Phase 2 — untouched now** (R) | follow-up prompt series |
| D10 | Admin emblem picker | **Small select (8 emblems + generic) in the add/edit flow with server-side allow-list validation** (R) | fallback-only = skip the select |

## 10. Risks + what will NOT be touched

- **Not touched:** neighbouring sections (AI Excellence above, Our Process
  below), header behaviour (only the veil's colour literal → token), detail
  pages and their hero/OG art (D9), the 24px pictogram family, all copy except
  the N1 weight fix, data files beyond what D10 requires.
- **Risks:** (1) cq-unit support — Safari 16+ fine; older browsers fall back to
  the clamp's fixed ends (documented, probed in Prompt 5). (2) `:has()` already
  ships for the lattice — unchanged. (3) One-page pin floor (D3) changes
  behaviour only below 700px viewport height ≥1200w — Golden-Rule probes cover
  1920×600/650 too. (4) Long names: copy block wraps; assertion (b) guards the
  emblem intersection. (5) Admin DB industries may lack `icon` → EmblemGeneric
  (F9 closed).
