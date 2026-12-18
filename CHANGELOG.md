# Changelog

## 2026-12-18 — Industries section: emblem system + recomposition (work log 99)

### Added
- In-house emblem system for the home industries shelf: 8 sector emblems +
  generic fallback on the 128 drafting grid (`industries/emblems.tsx`), CSS
  tier contract (`.p/.s/.t/.a`, `--emb-k`), per-emblem hover snap vectors.
- Drafting ordinals 01–08, container-fitted industry names (19–30px),
  arrow-always Explore CTA with hover/focus label reveal (always visible on
  touch).
- Admin emblem picker for `industry:*` docs with a server-side allow-list
  (unknown/missing icons render the generic emblem — never broken art).
- Emblem proof lab + three verification suites (emblem gates G1–G7, section
  recomposition matrix, hostile QA matrix) and full docs
  (`docs/design/sections/*`, `docs/agent/*`, DESIGN_SYSTEM.md).

### Changed
- Section canvas unified to `--navy-deep` (#070f20) — the hard-coded artwork
  navy `#070b1a` retired everywhere (incl. the header mega-veil token).
- The one-page PC pin gained the approved height floor (applies at
  ≥1200w AND ≥700h; shorter laptops flow naturally) and is count-agnostic
  (admin-created industries past 8 keep a correct shelf + lattice).
- The section's entrance reveals ride the work-log-81 reveal-line controller
  (Lenis fast-glide skip fixed on the heading).
- Intro paragraph weight fixed to the FONT_SYSTEM ladder (400; `font-light`
  retired).

### Removed
- The raster artwork layer from the home shelf (card WebPs/SVGs no longer
  referenced — ≈221 KB off the section; deletion list pending approval in
  `industries-integration-report.md`).
