# Industries emblem redesign — integration report (Prompt 4)

> Deliverable of Prompt 4: data/admin integration, accessibility, performance,
> dead-code and SEO checks, and the asset-retirement list. **Nothing was
> deleted** — the deletion list below waits for the client's explicit approval
> (Series Definition of Done). Evidence collected 2026-12-18 on a production
> build (`next start`, local D1-equivalent SQLite).

## 1. Data / admin integration (D10)

- `<IndustryEmblem iconKey>` resolves DB-driven industries identically to code
  industries — `getIndustries()` merges admin rows and the emblem lookup only
  reads `Industry.icon`.
- Unknown/missing `icon` → `EmblemGeneric` (the drafting-sheet fallback). No
  broken raster, no empty alt — **F9 closed** (verified live: an industry doc
  planted with `icon: "bogus-key"` renders the generic emblem on the shelf).
- **Admin emblem picker (D10)** — `EmblemControl` in `doc-editor.tsx`: the
  `icon` field of any `industry:*` doc renders a small `<select>` with the
  nine emblem choices (eight sectors + Generic); a legacy non-emblem value
  stays selectable as "(custom — renders the generic emblem)" so nothing
  changes silently. Keys/labels/allow-list live in ONE plain-data module
  (`industries/emblem-keys.ts`) shared by the registry, the picker and the
  server.
- **Server-side validation** — `saveDocAction` rejects any `industry:*` doc
  whose top-level `icon` is not in `EMBLEM_ICON_ALLOW_LIST` (the nine emblem
  keys + the historical 24px pictogram keys). Verified end-to-end: a planted
  `bogus-key` save is rejected BEFORE reaching the site (server log shows the
  throw; the row is untouched). NOTE (platform behaviour, pre-existing): in a
  production build Next redacts server-action error messages — the admin sees
  a red error banner and the save is blocked, but the friendly wording is
  fully visible in dev. Same contract as every other editor validation.
- **Reset to code** verified after the rejection test: the row is deleted, the
  editor falls back to the code default (`icon: "edtech"`), the public shelf
  renders 8/8 emblems from the code data.

## 2. Accessibility (verified, not assumed)

| Check | Method | Result |
|---|---|---|
| Link accessible names | DOM (name + reserved "Explore more" label in the a11y tree) | PASS — "EdTech Explore more", … |
| Decorative emblems | `aria-hidden` on the emblem zone + the svg itself | PASS |
| Keyboard order / focus | Tab-walk to a cell; computed outline | PASS — 2px orange ring inside the cell, label reveals |
| Touch (`hover: none`) | `hasTouch` context | PASS — label always visible |
| Reduced motion | `reducedMotion: reduce` context | PASS — pixel/copy/label transitions snap |
| Forced-colors | `emulateMedia({ forcedColors: "active" })` | PASS — strokes render (currentColor contract); emblems visible |
| JS disabled (SSR) | `javaScriptEnabled: false` | PASS — 8 server-rendered emblems |
| Contrast | Series §1.4 constants + probe | orange `#ff7a29` on `--navy-deep` 7.4:1; white 19.3:1; ordinal white/50 ≥ 5:1 — AA ok |

## 3. Performance

| Metric | Before (live, raster) | After (emblems) |
|---|---|---|
| Card art requests in the section | 8 WebPs, **221 KB** (22–40 KB each, 1200×1500) | **0** (resource-timing probe: cardArtRequests = 0) |
| Emblem payload | — | ≈ **2.9 KB** raw inline SVG for all 8 (≤500 B each; registry incl. generic = 3.25 KB) |
| Net | | **−218 KB** on the home section |
| CLS | — | structurally 0 — no async media in the section (not CWV-measured; reported unmeasured) |
| JS added | — | none beyond the cells' existing framer usage (emblems are pure SVG, registry is plain data) |

## 4. Asset retirement list — ✅ EXECUTED 2026-12-18 (client OK, work log 106)

All three groups below were `git rm`'d in the work-log-106 commit, plus the
equally unreferenced `public/images/industries/<slug>-hero.svg` ×8 (same
zero-reference evidence, disclosed in the work log). CORRECTION to the row
below: the "fallback paths are GONE" claim was stale — `page-shell.tsx:167`
still carried a `/industries/<slug>-hero.jpg` fallback (a guaranteed broken
`<img>` for admin-created industries); that code path was removed in the same
commit, gated on `HERO_ART`. `scripts/verify_live_industries.py` (rewritten to
the emblem contract in the same commit) now asserts the retired paths answer
404. New zero-ref candidates found during the pass (NOT deleted, client's
call): `products/shamlai/dues-ledger.webp`, `dashboard-insights.webp`,
`shamlai-wordmark.png` (~230 KB).

Original list (evidence preserved):

| Asset | Size | References after redesign | Verdict |
|---|---|---|---|
| `public/images/industries/<slug>.webp` ×8 | 221 KB | **0** (was `industries.tsx:132` only) | DELETED 2026-12-18 |
| `public/images/industries/<slug>.svg` ×8 | ~64 KB | **0** (never referenced in code) | DELETED 2026-12-18 |
| `public/industries/<slug>.jpg` + `<slug>-hero.jpg` ×16 | **2,252 KB** | **0 real references** — page-shell's jpg fallback (stale claim: still present until work log 106) was only reachable for admin slugs that never matched | DELETED 2026-12-18 |
| `public/images/industries/<slug>-hero.webp` ×8 | 248 KB | `page-shell.tsx` (detail heroes) | KEEP |
| `public/images/industries/<slug>-hero-og.jpg` ×8 | 646 KB | `[slug]/page.tsx` (OG tags) | KEEP |

Total retired 2026-12-18: **≈ 2.6 MB** off the repo/edge (221 + 64 + 2,252 KB
+ the disclosed hero.svg ×8 ≈ 64 KB).

## 5. Dead code / SEO / security

- `CARD_ALTS` (long alt map) — removed with the raster `<img>` (was the only
  consumer). No other exports became unused: `INDUSTRY_ICONS` still serves the
  detail pages (eyebrow, challenges, related chips); the emblem registry is
  consumed by `IndustryEmblem` + the picker labels.
- SEO/OG/sitemap: zero references to the retired card art (OG uses
  `-hero-og.jpg`, sitemap lists routes) — untouched by this redesign.
- Security (F12): the emblem registry and keys module are plain data (no
  secrets, no dynamic evaluation); no console output added (probe captured no
  page errors); nothing sensitive shipped.
