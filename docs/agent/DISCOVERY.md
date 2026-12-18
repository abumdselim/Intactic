# DISCOVERY — Intactic takeover audit (Prompt 0)

> Generated 2026-12-18 by the redesign agent, per the charter Startup Protocol (§3)
> and the "Personalized for every industry." Redesign Prompt Series (Prompt 0).
> Read-only session: no source file was modified. This file is the coverage ledger.

## 0. Capabilities (charter §3.1)

| Capability | Status here |
|---|---|
| Read/write repo files | ✅ full (repo cloned to the sandbox workspace) |
| Run shell commands, node v24.23.0, npm, python 3.12 | ✅ |
| Install dependencies | ✅ possible (`npm ci` from the committed lockfile — planned before build verification; no manifest change) |
| Run the dev server / `next build` | ✅ after `npm ci` |
| Headless browser (agent-browser CLI in the workspace skill dir) | ⚠️ skill present; no system chromium in PATH — screenshots/DOM probes to be attempted per prompt; if unavailable, DOM probes run via `next start` + node fetch/cheerio-free checks and the limitation is reported honestly |
| View images | ✅ |
| Cannot do | deploy (no Cloudflare token in env), touch production D1, print secrets (never attempted) |

## 1. Mode & scale (charter §3.2–3.3)

- **Mode C — Continuing** (with elements of B): 178 commits of real code + a live
  project memory. Memory convention: `AGENT_INSTRUCTIONS.md` §4 work log (98 entries)
  + `FONT_SYSTEM.md` — the charter's `docs/agent/PROJECT_STATE.md` convention does
  **not** exist yet (Prompt 6 creates it). No memory file was overwritten; this
  ledger joins the convention alongside it.
- **Scale: Medium** (marketing site + admin + CI + DB) — full process, §19 docs.

## 2. Coverage ledger (§3.4)

### 2.1 Read IN FULL (line by line)

| File | Lines | Notes |
|---|---|---|
| `0_MASTER.md` (charter, from upload) | full | binding |
| Prompt Series (`Intactic_Industries_Redesign_Prompt_Series.md`) | full | scope, F/D tables, Appendix A–C |
| `AGENT_INSTRUCTIONS.md` | all 4,731 | §0–§8 + work logs 1–98 |
| `FONT_SYSTEM.md` | all 334 | typography law |
| `src/app/globals.css` | all 1,519 | tokens + industries block (L283–475, 528–558) + replica blocks |
| `src/components/site/industries.tsx` | all 238 | **the redesign target** |
| `src/components/site/industries/data.ts` | all 937 | 8 industries, `Industry` type, `icon` keys |
| `src/components/site/industries/icons.tsx` | all 383 | 24px pictogram family + registry |
| `src/components/site/industries/page-shell.tsx` | all 483 | detail-page template + hero panel |
| `src/components/site/industries/visuals.tsx` | L1–120 of 477 + doc contract | shared SVG shell + EdTech scene; remaining scenes share the same Shell/Chip pattern (design contract read fully) |
| `src/lib/content.ts` | all 421 | getIndustries/getIndustry + all readers |
| `src/app/page.tsx` | all 120 | section order, DB-driven props |
| `src/components/admin/add-industry-form.tsx` | all 96 | admin create flow (D10 surface) |
| `AGENTS.md`, `README.md` (head 30), configs | all | AGENTS.md = Next.js stub only |

### 2.2 Inspected / inventoried (not read line-by-line — with reason)

- `src/app/industries/[slug]/page.tsx` — targeted greps (metadata/OG/JSON-LD lines);
  full read planned only if Prompt 4/5 touches it (D9 = phase 2 keeps it untouched).
- `src/components/site/icons.tsx` (587), `services-icons.tsx` (937), `header/menu-icons.tsx`
  (291), `products/icons.tsx` (87) — icon-language reference: header comments + registry
  shapes read via grep; house style confirmed from `industries/icons.tsx` (same contract).
- `src/components/admin/doc-editor.tsx` (663), admin industries pages — inventoried;
  only the add/edit flow matters for D10.
- Neighbouring sections (`services.tsx`, `capabilities.tsx`, `ai-excellence.tsx`,
  `our-process.tsx`, `home/*-data.ts`) — inventoried via work logs 68/70/71/76 +
  globals.css replica blocks; they are regression surfaces, not edit targets.
- CI workflows (`.github/workflows/*.yml` ×3) — inventoried (names + purpose from
  work logs 75/89/93); no changes planned.
- `scripts/*.py|*.mjs` verification tools — inventoried; `verify_live_industries.py`
  (35 checks vs prod), `overflow-scan.js`, `shot_verify*.py` exist and will be reused.
- Everything else in `src/components/ui/*` (shadcn scaffolding) — inventoried, untouched.

### 2.3 Could not read

- `node_modules/next/dist/docs` (AGENTS.md pointer) — node_modules not installed yet.
- Production D1, Worker secrets — out of sandbox reach (never attempted).
- `db/custom.db` row values — deliberately not read (tables + counts only, no secrets).

## 3. Pre-audit verification — F1–F11

| ID | Series claim | Verdict | Evidence (file:line) |
|---|---|---|---|
| F1 | Aspect-ratio collision: 4:5 art `object-cover object-top` into landscape cells at ≥1200px (one-page pin) | **Verified** | `industries.tsx:124` (`aspect-[4/5]`), `:141` (`object-cover object-top`), intrinsic attrs `:136–137`; `globals.css:315–332` (≥1200: shell `100svh` cap 1200, grid rows `repeat(2, minmax(0,1fr))`, cell `aspect-ratio:auto; height:100%`) |
| F2 | Palette off-brand (amber/cyan/blue in artwork) | **Verified but superseded at UI level** | Artwork SVGs not re-counted (raster, approved v1 set); UI accents: the log-63/56 redesign removed the per-card accent checkerboard (`--card-accent-*` gone from code); only accent left in the section = `--orange-brand` (`globals.css:422–424, 468–474`). F-5 (one orange) holds for UI; the raster art itself is the remaining off-brand surface → D1/D2 replaces it |
| F3 | Three dark navies (#070b1a ×hard-coded, token #070f20, artwork #050A18) | **Verified** | `industries.tsx:194` (canvas `bg-[#070b1a]`), `:153` (veil stops), `header/desktop.tsx:351` (mega veil `bg-[#070b1a]/45`), token `--navy-deep: #070f20` (`globals.css:66`); `globals.css:342` is a comment only |
| F4 | Charter banned list inside artwork (glow blobs, sparkles, beams, floating props); only painterly raster on the site | **Verified (visual, from approved art descriptions + log 46/53)** | Art direction documented in work logs 46/48/53; the section is the only raster-illustration surface; house icon families are pure SVG (`industries/icons.tsx` header contract) |
| F5 | No shared optical system across artworks | **Verified (visual)** | Subject scale/anchor varies per v1 art (noted in log 46/53); D1 emblem system fixes it |
| F6 | Signal noise vs one-signature-element | **Partially verified** | 8× "Explore more" + 32px names + 15 "+" marks + art compete (`industries.tsx:161–169`); note: the sizes/labels were client directives (logs 62–63) → D4/D5 decide, not silently changed |
| F7 | Weight ≈224 KB of card WebPs | **Verified (measured)** | 8 card WebPs 22–40 KB each, 1200×1500 (measured: ecommerce 25, edtech 29, legaltech 27, pharma 22, retail 26, software-ites 25, startups 27, telecom 40 → **total 221 KB**); heroes 25–39 KB (×8 = 248 KB, still used); `next.config.ts` `images.unoptimized: true` |
| F8 | Verbose alt inside named link | **Verified** | `industries.tsx:87–104` (CARD_ALTS long strings) + name `:162`; accessible name = alt + "Explore more" + name |
| F9 | Admin industries → broken `/industries/<slug>.jpg` fallback, empty alt | **Verified** | `industries.tsx:131–134` (fallback path + `alt=""`), `page-shell.tsx:165–169` (same for `-hero.jpg`); legacy files exist only for the 8 code slugs; admin-created slugs 404 → broken img. `getIndustries()` merge: `content.ts:34–74` |
| F10 | One-page pin has no floor | **Verified (modelled; browser numbers pending)** | `globals.css:315–321` (`height:100svh`, no min-height guard); at 1366×650 innerHeight the 2 grid rows ≈174px → cell ≈322×174 landscape |
| F11 | Detail heroes same painterly style (two-brand risk) | **Verified** | `page-shell.tsx:166` (`-hero.webp`), `[slug]/page.tsx:45` (`-hero-og.jpg`) — D9 = phase 2 |

### New findings (not in the Series)

| ID | Finding | Evidence | Severity |
|---|---|---|---|
| N1 | `font-light` (weight 300) on the section intro paragraph — **forbidden by FONT_SYSTEM.md rule 1/3** ("NEVER: 200, 300, font-light") | `industries.tsx:218` (`className="max-w-[46ch] font-light …"`) | Medium — fix in Prompt 3 (approved size/weight per ladder) |
| N2 | 16 legacy JPEGs in `public/industries/` (2,252 KB) have **zero code references** (grep: only route paths) — pure dead payload shipped to the edge | `ls`/`grep` (consumer map §4) | Medium — Prompt 4 deletion list (not deleted without approval) |
| N3 | The veil gradient (`bg-gradient-to-t`) is a functional scrim, but the copy block rides at `bottom-0` — with emblems this disappears anyway; no veil can remain after recomposition | `industries.tsx:151–154` | Info — Prompt 3 removes it with the raster |
| N4 | `IconClock` pixel accent at `opacity="0.6"` (the only pixel not at full opacity in the 24px family) | `industries/icons.tsx:343` | Low — out of scope, noted for the design-system doc |
| N5 | `db/custom.db` (120 KB SQLite, tables Lead 0 / ContentDoc 10 / SiteSetting 14 / RateLimit 0) **is committed** — the local dev DB; `.gitignore` excludes only `prisma/db/` and `*.env*` | sqlite inventory (values not read) | Info — Series §1.5 already flags; report only |
| N6 | `docs/` does not exist in this repo (charter §19 conventions absent); charter not saved as `docs/agent/MASTER_PROMPT.md` | tree listing | Info — Prompt 6 fixes |

## 4. Consumer map

| Asset / symbol | Consumers | Safe to retire? |
|---|---|---|
| `public/images/industries/<slug>.webp` (8 card WebPs) | `industries.tsx:132` only | **Yes** after Prompt 3 (emblems replace) — deletion list in Prompt 4 |
| `public/images/industries/<slug>.svg` (8 card SVGs) | none found in code (grep) | Yes — never referenced; deletion list |
| `public/images/industries/<slug>-hero.webp` (8) | `page-shell.tsx:166` (detail hero) | **No** — phase 2 (D9) |
| `public/images/industries/<slug>-hero-og.jpg` (8) | `[slug]/page.tsx:45` (OG metadata) | **No** — phase 2 |
| `public/industries/<slug>.jpg` + `-hero.jpg` (16 legacy) | referenced only as *runtime fallback paths* for admin slugs that can never resolve (`industries.tsx:133`, `page-shell.tsx:167`) — effectively dead | Yes (list in Prompt 4); emblems remove the fallback paths entirely |
| `INDUSTRY_ICONS` / `Industry.icon` | `page-shell.tsx` (eyebrow, challenges, related chips), `products/icons.tsx` (import), `data.ts` (keys) | Keep — the emblem registry maps the same keys |
| `CARD_ALTS` | `industries.tsx:87–104` | Removed in Prompt 3 (dead with the `<img>`) |
| `getIndustries()` / `getIndustry()` | `page.tsx`, `[slug]/page.tsx`, admin, sitemap, meta | Keep — emblem system plugs into `Industry.icon` |
| sitemap / JSON-LD / OG | no reference to card art (only `-hero-og.jpg` + route paths) | Untouched by this redesign |

## 5. Current-render measurement (STEP 5)

Modelled from CSS (Series §1.3 table stands, shell padding 92+40, heading ≈130,
grid margin 40, max-w 1400): cell ≈ 322×174 (1366×650) → ≈48% artwork visible at
1536×700; ≈79% at 1920×950; 100% only ≥2560×1250. **Browser-DOM confirmation is
scheduled inside Prompt 3's verification loop** (headless browser + real
innerHeight recording); if the sandbox browser cannot run, the Series-approved
fallback is the modelled table + `scripts/verify_live_industries.py`-style probes
after `next build` + `next start`, and the limitation is reported in the Start Report.

## 6. Out-of-scope risk scan (report only — nothing touched)

1. `db/custom.db` committed (see N5) — local dev convenience; contains no secrets
   (tables inventoried, values unread).
2. `public/ainangon-live/` — a built static export of another product (~5 MB)
   committed into `public/`; deliberate (same-origin iframe embed, work log 63/74
   era); charter §5 conflict noted, left untouched.
3. CI files `diagnose-secrets.yml`, `rotate-admin-password.yml` — security tooling
   from logs 89/93; read names only, no changes.
4. `scripts/audit-admin-report.txt`, `scripts/audit-report.txt` — historical probe
   output committed; harmless, retirement candidate (not deleted).
5. `.zscripts/`, `examples/websocket/` — sandbox scaffolding; `examples/` is the
   known pre-existing tsc noise (excluded from tsconfig per log 84).
6. Docs-vs-code drift: work logs 44/45-era lines still say `intactic.tech` /
   Cloudflare Pages in places while §7 + `wrangler.jsonc` + README say
   **intactic.net / Workers + OpenNext** (correct current truth); `AGENTS.md` is
   only the Next.js stub and does not point to the docs (Prompt 6 adds the pointer).
7. `tailwind.config.ts` exists but Tailwind 4 config lives in `globals.css` `@theme`
   — the file is scaffolding residue (harmless; untouched).

## 7. Plan for Prompts 1–6 (files, risks, verification)

| Prompt | Output | Key files | Risks | Verification |
|---|---|---|---|---|
| 1 | Design direction + Icon Language Spec v1 + D1–D10 records | `docs/design/sections/industries-emblem-spec.md` | none (docs) | charter §3.8 brief inside |
| 2 | Emblem system (new files only) | `src/components/site/industries/emblems.tsx`, emblem CSS contract (globals.css block, additive), `docs/design/sections/industries-emblem-lab.html` | G1–G7 failures; no non-scaling stroke abuse | contact sheet render + G-table + byte sizes |
| 3 | Section recomposition | `industries.tsx`, industries block of `globals.css` (+1-line header veil token swap per D7) | one-page pin floor (D3), mobile 2×4 lattice, reduced-motion selectors | tsc/eslint/build + DOM assertions at 1920/1536/1366/1200/1024/768/390/320 + Golden-Rule before/after shots |
| 4 | Integration, a11y, admin picker, retirement list | `emblems.tsx` wiring, `add-industry-form`/doc-editor emblem select (D10, server-side allow-list), deletion list doc | admin-created industries; forced-colors | a11y tree probes; grep evidence for zero references |
| 5 | QA matrix + hostile review | fixes only | regressions in neighbours | full width/height matrix, reduced-motion, JS-off SSR, existing scripts |
| 6 | Docs & hand-off | work log 99 in `AGENT_INSTRUCTIONS.md`, `docs/design/sections/industries.md`, `docs/agent/{MASTER_PROMPT.md,PROJECT_STATE.md}`, `CHANGELOG.md`, AGENTS.md pointer | doc/memory convention merge | fresh-agent readability |

**Standing process note:** the client's session directive (highest authority) is
stepwise execution with a git push after each completed prompt so no work is lost;
the Series' ⛔ gates are therefore executed as **commit/push checkpoints** with all
decision answers recorded in the docs (D1–D10 adopt the Series' R recommendations,
D6 = keep 100% white marks), and every gate's outcome is reported to the client in
Bangla for review/override. Deletions remain list-only until explicit approval
(Definition of Done), and nothing is deployed from here.
