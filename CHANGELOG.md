# Changelog

## 2026-12-18 — Client pass: bold left-aligned emblems + WebP galleries + art retirement + daily health-check (work log 106)

### Changed (client screenshot pass — industries section)
- Emblems read BOLDER: stroke tiers widened and opacities raised in the
  `.emb` contract (.p 3.25 @100% · .s 2.5 @75% · .t 1.75 @55%); the
  one-orange-pixel contract is unchanged.
- The emblem now sits IN the copy column (same padding as the name/CTA,
  left-aligned): each cell stacks icon → name → explore link on one left
  edge, exactly as the client's annotated screenshot.
- The "+" shelf-lattice marks (frozen directive F-2) and the drafting
  ordinals "01"–"08" (decision D8) are REMOVED per client instruction —
  corner spans, `.ind-plus`/`.industry-ordinal` CSS, per-breakpoint
  wiring and the `:has()` warm-up all retired; backgroundless cells and
  column floors unchanged.

### Performance (closes the audit's −3)
- All 27 product-gallery captures re-encoded JPG → WebP (sharp, q82):
  2,253.7 KB → 1,280.6 KB (−43.2%); references updated across
  shamlai-data/shamlai-page/home-case-studies.
- The ≈2.6 MB unreferenced-art retirement list (industries-integration
  report §4, client-approved) executed: images/industries `<slug>.webp` ×8,
  `<slug>.svg` ×8, `<slug>-hero.svg` ×8, `public/industries/*.jpg` ×16.
- page-shell.tsx no longer references the deleted jpg fallback (was a
  guaranteed broken `<img>` for admin-created industries).
- scripts/verify_live_industries.py rewritten to the current emblem
  contract (bold tier, no marks/ordinals, retired paths 404).

### Added (closes the audit's −1)
- scripts/healthcheck.py — credential-free production probe (6 routes +
  markers, 404 contract, retired-asset 404s, CSP/HSTS/nosniff, home-HTML
  weight ceiling; exit 1 on failure) + `.github/workflows/healthcheck.yml`
  — a daily 03:00 UTC (09:00 Asia/Dhaka) GitHub Actions schedule that
  runs it and emails the repo owner on failure (also fireable on demand
  from the Actions tab).

## 2026-12-18 — Deployment watch + full professional audit 198/200 (work log 105)

### Fixed
- CSP blocked the client's own Cloudflare Web Analytics beacon on every route
  (one console error + one failed request per page, visible in DevTools) →
  allowed only Cloudflare's beacon hosts in `next.config.ts`; live header +
  zero console events verified after deploy.
- `npm run lint` exited 1 with 4,345 findings — 100% from
  `public/ainangon-live/` (deliberate static export) + generated
  `cloudflare-env.d.ts`; `src/` clean → both ignored, lint exits 0.

### Added
- `docs/audits/PROFESSIONAL_AUDIT_2026-12-18.md` — 10-category 200-point
  audit matrix with rerunnable evidence: SEO sweep 0 problems ×2 (local +
  live, 47 routes), browser/devtools audits clean on both, tsc/eslint green,
  security headers, cache contract, deployment CI runs verified. Score
  198/200; the two deductions are client decisions (WebP conversion of
  approved art + external uptime monitor).

## 2026-12-18 — Intro plays once per browser + page-flash fix (work log 104)

### Changed
- The blueprint draw-in brand intro now plays EXACTLY ONCE per browser — the
  client's first entry into the public site, on the first screen — per client
  request 2026-12-18 ("শুধু প্রথমবার, একবার"). Never again on refresh, on any
  navigation (the header nav is real `<a>` navigation) or on return visits.
  Exempt surfaces: /admin, /privacy, /terms, /cookies (+ /api, /media).
  Choreography, timings and the handoff geometry are untouched.

### Fixed
- Page flash under the intro veil ("এনিমেশন লোড হওয়ার সময় মূল পেইজের একটুখানি
  এক ঝলকে দেখা"): the veil sat at the END of the streamed body (~58% into the
  325 KB home HTML), so streamed page chunks painted before the veil arrived.
  A pre-paint gate script (`src/lib/intro-gate.ts`, first inline `<script>` of
  `<body>`) stamps `html[data-intro]` before anything parses; globals.css
  hides page content from the first frame during play and keeps the SSR'd veil
  `display:none` from the first frame on every skip. Fail-open for blocked
  storage; 9s CSS fail-safe if hydration never lands.
- Dev-only hydration attribute-mismatch diff on `<html>` →
  `suppressHydrationWarning` (same pattern as next-themes).

### Files
- NEW `src/lib/intro-gate.ts`; `src/app/layout.tsx`; `src/app/globals.css`
  (INTRO GATE block); `src/components/site/logo-mark-animated.tsx`.

## 2026-12-18 — DevTools-grade polish + SEO 100% sweep (work log 103)

### Fixed
- /industries: sitemap advertised a route that never existed (real 404) →
  professional index page built (hero + DB-driven sector shelf + CTA),
  title/copy correct (8 sectors, single brand suffix), footer link added.
- /selim meta description 198 → 155 chars.
- /case-studies heading order (h1→h3 skip) → card titles now h2.

### Added
- scripts/devtools_audit.mjs — full console spectrum + icon/manifest/
  sourcemap/mixed-content surfaces per route.
- scripts/seo_sweep.py — deterministic per-route SEO check (47 sitemap
  routes): metadata, uniqueness, canonical, OG/Twitter, JSON-LD, headings,
  alts, sitemap↔route identity, HTTP status (dead-route guard).

## 2026-12-18 — Corporate-grade browser/security/HTML audit (work log 102)

### Fixed
- ainangon live-demo embed: dead same-origin mount 404'd on every visit
  (cross-origin framing also blocked by ainangon.com's CSP) → real-capture
  device frames + link-out to the running demo; honest section copy.
- Security headers (none before): CSP with frame-ancestors 'none',
  XCTO, X-Frame-Options DENY, Referrer-Policy, Permissions-Policy,
  HSTS 2y, COOP — via next.config headers(); PDF hardened in _headers.
- HTML5 validity: decorative spine <span> as direct <ol> child in four
  page shells → positioning wrapper; <ol> now a pure list. 0 violations.
- a11y: aria-label removed from a decorative icon span (label already
  visible next to it).

### Added
- scripts/browser_audit.mjs — headless Chromium audit: console/hydration
  errors, failed requests, overflow, accessible names, outbound links,
  per-route perf, screenshots (desktop + mobile).
## 2026-12-18 — Whole-site SEO audit + cache contract (work log 101)

### Added
- `scripts/seo_audit.mjs` — whole-site SEO crawler (SERP-length limits, h1s,
  alts, JSON-LD, dead links, sitemap completeness, duplicates).
- `scripts/fix_db_meta.py` — patches meta strings in local SQLite AND
  production D1 (the served source for industry routes).
- `public/_headers` — cache contract: hashed assets immutable (1y), brand
  assets 30d, imagery 1d; HTML stays no-store → stale never served.

### Changed
- 12 meta descriptions + 3 titles trimmed inside Google's SERP limits
  (facts kept; industry routes also patched live in production D1).
- www.intactic.net now 308s to the apex (duplicate-content collapse).
- manifest.webmanifest refreshed to the current brand identity.
- apple-icon.png generated (was declared in metadata but missing → head 404).
## 2026-12-18 — Main OG image + site-wide title/metadata contract (work log 100)

### Added
- The brand lockup as THE main OG image — rebuilt from the traced brand
  vectors at 1200×630, HD-crisp, **18 KB** palette PNG (−94% vs the old
  299 KB banner); builder `scripts/build-og-image.mjs` regenerates it from
  source.
- Main-title contract: "Intactic | Intelligence for the Next Move" on the
  home page, og:title, twitter:title and every route without its own title;
  inner pages render "<Page> | Intactic".
- "slogan" + Bangladesh-bearing description in the Organization JSON-LD;
  expanded Bangladesh/global keyword set in the site metadata.
- `scripts/verify_seo_head.mjs` — 25-route metadata contract probe.

### Changed
- OG fallback: product and case-study routes retired their off-spec
  dashboard/logo "OGs" (1280×800 screenshots, square logos) and inherit the
  main branded card; industry pages without shipped hero art also fall back
  (admin-created industries no longer reference non-existent hero JPEGs);
  industry og:titles aligned to the pipe template.
- About/Products metadata keywordized; OG alt text updated site-wide.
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
