# Ainangon Brand Assets

Official logo set — the REAL transparent logos (Cloudinary sources, 2026-11).
Brand anchor color: **#0040A8** (`hsl(217 100% 33%)`).

## App assets (from the real logos)

| File | Usage |
| --- | --- |
| `logo-tile.png` | #0040A8 rounded square + white mark (desktop rail) |
| `logo-mark-blue.png` | Real mark, #0040A8 on transparent, trimmed to ink (768 × 1029) |
| `logo-mark-white.png` | Same mark recolored white on transparent |
| `logo-lockup-blue.png` | Real blue lockup, transparent (1940 × 503) — light surfaces, drawer |
| `logo-lockup-white.png` | Real white lockup, transparent (1940 × 501) — brand header, splash |

Regenerate with: `python3 /home/z/my-project/scripts/gen_real_brand_assets.py`
(sources: `public/ainangon-logo`, `public/ainangon-icon`,
`masters/icon-blue-transparent.png`; also rebuilds `public/og.png` 1200 × 630).

## Masters (source of truth)

- `icon-blue-transparent.png` — real pillar mark, blue on transparent (2447 × 3253)
- `icon-white-on-blue.png`, `icon-blue-on-white.png` — square app-icon masters
- `lockup-blue-on-black.png`, `lockup-white-on-black.png` — legacy generated lockups
- Full-res originals also live at repo root: `ainangon-logo` (blue lockup),
  `ainangon-icon` (white lockup), `icicon.png` (square icon)

## Brand color ramp (hue 214°, S=100%)

| Token | Hex | Role |
| --- | --- | --- |
| `--brand` | `#0040A8` | Actions, active states, links |
| `--brand-deep` | `#004299` | Hover, emphasis, active text |
| `--brand-navy` | `#001A3D` | Splash, premium dark surfaces |
| `--brand-soft` | `#E8F1FD` | Chips, active nav background, tints |

Mark geometry (normalized): 3 bars 2128→1840→1552 units wide + 5 shafts
(144w, 286 pitch); shaft tops cascade up-right, bottoms arc centered on the
middle shaft.
