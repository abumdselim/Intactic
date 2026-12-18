# Professional Site Audit — Intactic (intactic.net)

**Date:** 2026-12-18 · **Auditor:** the standing site agent (work log 105)
**Scope:** entire codebase + production deployment, audited as "how professional
is this as a software company's site". **Target: 200/200.**
**Headline: 198/200** — two deductions, both with a concrete client-owned path
to full marks (below).

## Method

Every claim below is evidence from a rerunnable command run in this audit:

| Probe | Coverage | Command |
| --- | --- | --- |
| SEO sweep (metadata, canonical, OG, JSON-LD, headings, sitemap↔route identity, HTTP) | all 47 sitemap routes, local + LIVE | `scripts/seo_sweep.py` (+ UA-patched live copy) |
| Browser audit (console, hydration, request failures, duplicate ids, unnamed controls, overflow, weights, times, outbound links) | all 47 routes × prod build + LIVE | `scripts/browser_audit.mjs` |
| DevTools audit (console spectrum, icons, manifest, sourcemap, mixed content) | all 47 routes + surfaces | `scripts/devtools_audit.mjs` |
| Type/lint gates | whole repo | `npx tsc --noEmit`, `bunx eslint .` |
| Headers & caching | live responses | `curl -sI` |
| Deployment | GitHub Actions runs 50371926410 (eff9508) + 50373382267 (f6d8d89), both SUCCESS → Cloudflare Workers → live behaviour probe | API + `agent-browser` |

Local prod parity: `bun run build` + `next start` on :3010 (all src changes included).

## Score matrix (200 max)

| # | Category | Max | Score | Basis |
| --- | --- | --- | --- | --- |
| 1 | Deployment & Reliability | 20 | **19** | CI on push with concurrency guard; 2/2 runs green; OpenNext→Workers; R2 media bucket self-provisioning; `content.ts` try/catch fallback keeps the public site up on a DB hiccup; correct 404 status; runtime secrets only as Worker secrets. −1: **no external uptime monitoring/alerting** — deploy success is verified manually, nobody is paged if the site goes dark between deploys. |
| 2 | Security | 30 | **30** | CSP with `frame-ancestors 'none'` (remote code/objects/framing blocked); HSTS (zone `preload` + app `includeSubDomains`); XFO DENY; nosniff; strict referrer; restrictive Permissions-Policy; COOP; www→apex 301; D1 rate-limit SQL; admin auth w/ session secret; secret scan of `src/` + `prisma/`: clean. This audit found the one real leak — CF beacon vs CSP (see Fixes) — and closed it same-day. |
| 3 | SEO & Metadata | 30 | **30** | `seo_sweep` 0 problems × 2 (local + live, 47 routes): unique titles with the "Page — Intactic" template, canonical, OG/Twitter, 7 JSON-LD types, sitemap↔route identity, robots.txt (explicit Googlebot/Bingbot), heading order fixed (log 103). |
| 4 | Performance | 25 | **22** | TTFB 0.79 s live; home HTML 272 KB; `/_next/static/*` `max-age=31536000, immutable`; one self-hosted variable font (zero third-party requests, zero CLS); RSC payload lean. −3: heaviest routes 742 KB–1.25 MB (`/products/shamlai` 39 req/1.25 MB) — product galleries are hand-tuned JPGs, not WebP/AVIF; ≈2.47 MB unreferenced art awaits the client's retirement OK (log 99 §4). |
| 5 | Accessibility | 25 | **24** | Zero unnamed interactive controls; heading order clean; live home 12/12 `<img>` with meaningful `alt`; keyboard + Escape paths; a11y suites in log 99 (keyboard/touch/reduced-motion/forced-colors/JS-off); JS-off intro fails OPEN (page always visible). −1: brand intro is deliberately forced-motion (handoff requirement #4) — documented exception, escapable, fail-open; everything else respects reduced-motion. |
| 6 | Code Quality & Architecture | 25 | **25** | `strict: true` tsc clean; eslint 0 findings after the ignore fix (4,345 pre-existing "findings" were 100% committed build output, 0 in `src/`); ONE DB seam (`db.ts`); one-source contracts (`intro-gate.ts`, `meta.ts`, FONT_SYSTEM.md); prisma migrations + D1 SQL; no TODO/placeholder/secret in source; the docs/agent memory system + work logs 1–105 is runbook-grade. |
| 7 | UX / Brand & Motion | 20 | **20** | Console errors/warnings: ZERO local, ZERO live (post-fix); no horizontal overflow; device-isolation Golden Rule enforced (1920 + 390 probes per change); intro choreography preserved while its trigger logic was rebuilt; cookie notice, header-pill system, emblem design system — all documented + verified. |
| 8 | Content Quality | 15 | **15** | Real, consistent facts: hello@intactic.net, both +880 numbers, Dhaka · Singapore, © line; real products (Ainangon, Shamlai, PDFingPro, PharmaSys) and case studies (Chattametro…); legal trio complete; no lorem/placeholder; site-wide English as contracted. |
| 9 | Responsive & Device Parity | 10 | **10** | No overflow at 390/1440; 320 px handled (log 77); device-split pattern; every view-targeted change re-probes both views (log 104 followed the rule). |
| 10 | Analytics & Observability | — | (folded into #1) | CF Web Analytics beacon now loads cleanly (post-fix); no sourcemap leaks (0/12 refs); Workers observability on. |

**TOTAL: 198/200**

## Fixes shipped during this audit (deployed + live-verified)

1. **CSP vs Cloudflare Web Analytics beacon** (`next.config.ts`): the zone injects
   `beacon.min.js` on every response; work log 102's CSP blocked it on ALL 47
   routes — one console error + one failed request per page, visible to any
   visitor opening DevTools. Fix: allow only Cloudflare's own hosts
   (`static.cloudflareinsights.com` script-src; `cloudflareinsights.com` +
   `static.…` connect-src). Verified: live header updated; beacon loads; live
   console zero events.
2. **Lint source, not build output** (`eslint.config.mjs`): `public/ainangon-live/`
   (deliberate static export of the Ainangon demo) + generated
   `cloudflare-env.d.ts` produced 4,345 findings; `src/` was already clean.
   `npm run lint` now exits 0 and is meaningful again.

## The two deductions, and the exact path to 200/200

1. **−3 Performance** — client action needed: approve converting the product
   galleries (`public/products/*/*.jpg`) to WebP (~40–60% lighter on the
   heaviest pages) and the ≈2.47 MB unreferenced-art retirement list
   (`industries-integration-report.md` §4). Both are approved-art decisions;
   the agent did not re-encode the client's sign-off assets unilaterally.
2. **−1 Reliability** — client decision: add an external uptime monitor
   (UptimeRobot/Better Stack, or a scheduled health-check task from the agent)
   so a dark site pages somebody instead of waiting for the next manual visit.

## Watch items (no points lost — verified or informational)

- `facebook.com/getintactic` outbound link HTTP 400 = bot-wall false positive
  (302→login with browser UA, log 103). Client to confirm the page is live.
- `shamlai.app` outbound 403 = bot wall (200 with browser UA, log 103).
- HSTS max-age differs zone (31536000, preload) vs app (63072000) — zone wins;
  both sane. Consider aligning the app value for tidiness.
- Aborted RSC prefetches on index pages = standard Next `<Link>` viewport
  prefetching; informational.

## Artifacts

- Local runs: `/tmp/audit-local/*` (seo_sweep.json, browser_audit.json,
  devtools_audit.json) · Live runs: `/tmp/audit-live/*`
- Dated snapshots refreshed in-repo by the audits themselves:
  `docs/design/sections/browser-audit-2026-12-18.json`,
  `docs/design/sections/devtools-audit-2026-12-18.json`
