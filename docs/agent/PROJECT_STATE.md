# PROJECT STATE — Intactic (intactic.net)

> Living snapshot for a fresh agent (work log 99, 2026-12-18). The full memory
> lives in `AGENT_INSTRUCTIONS.md` (§0–§8 + work logs 1–99) and
> `FONT_SYSTEM.md` — read both before touching anything; the binding charter
> is `docs/agent/MASTER_PROMPT.md`.

## Done

- Full site (Next.js 16 + OpenNext/Workers + D1/Prisma SiteControl admin):
  home (9 sections), 8 industry pages, 22 service pages, products, case
  studies, official pages, /selim, 404, admin, CI.
- **Main OG + site-wide title contract (work log 100)**: the brand lockup is
  the site's main OG image (1200×630, 18 KB palette PNG, rebuilt from the
  traced vectors via `scripts/build-og-image.mjs`); main title
  "Intactic | Intelligence for the Next Move" + "%s | Intactic" template;
  off-spec dedicated OGs (product dashboards, case-study logos) retired to
  the main-OG fallback; Bangladesh/global keyword pass + JSON-LD slogan.
  Verified live on intactic.net (25-route probe: `scripts/verify_seo_head.mjs`).
- **Industries emblem redesign (work log 99, prompts 0–6)**: the home shelf's
  raster layer replaced by the in-house 128-grid emblem system (8 sectors +
  generic fallback); cells recomposed as container-query zones (ordinal ·
  emblem · copy); canvas unified to `--navy-deep`; D3 height floor on the
  one-page PC pin; D10 admin emblem picker + server allow-list; a11y verified
  (keyboard/touch/reduced-motion/forced-colors/JS-off); section payload
  −218 KB; hostile QA matrix ALL PASS incl. 12-cell admin sets and
  pixel-identical neighbours. Docs: `docs/design/sections/*`, this file,
  CHANGELOG.md.

## In progress

- Nothing mid-flight; the working tree is clean after the Prompt 6 push.

## Next (client's call)

1. **D9 phase 2** — detail-page heroes (`-hero.webp`) + OG art restyle to the
   emblem language.
2. **Approve the asset-retirement list** (≈2.47 MB unreferenced art —
   `industries-integration-report.md` §4) — deletions wait for explicit OK.
3. Override any D1–D10 decision (cheap: each is one class/token).
4. `/admin` CRUD editor for `service:<slug>` docs (reader wired since log 95).
5. Update `scripts/verify_live_industries.py` to the emblem contract before
   the next post-deploy audit (it still describes the retired raster design).

## Blockers

- None in the sandbox. Production deploys ride GitHub Actions on push to
  `main` (Cloudflare Workers); the sandbox has no Cloudflare token — deploy
  verification happens on the live site after CI lands.

## Warnings (facts only — from the Prompt 0 audit, nothing touched)

- `db/custom.db` (local dev SQLite) is committed by convention; probe rows are
  cleaned after every test run.
- `public/ainangon-live/` is a deliberate same-origin static export (embed),
  not stray build output.
- Work logs 44–58-era lines still mention `intactic.tech` / Cloudflare Pages
  in places — current truth is **intactic.net / Workers + OpenNext**
  (wrangler.jsonc, README).
- `examples/websocket/` has pre-existing tsc noise (excluded from tsconfig).
- Local `.env` (gitignored) is a TEST-only credential set created for the
  Prompt 4 admin verification — rotate before treating the panel as live;
  production secrets live as Cloudflare Worker secrets, never in git.
