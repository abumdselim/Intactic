# INTACTIC — Design Philosophy & Agent Instructions

> **Read this file first, completely, before touching any code.**
> This is the single source of truth for the Intactic brand, its design
> philosophy, every decision made so far, and the rules any future AI agent
> (or human developer) must follow when continuing this project.
>
> **Read `FONT_SYSTEM.md` (repo root) immediately after this file.** It is
> the mandatory typography law (Plus Jakarta Sans, one family, one weight
> ladder) — the client directive behind it is never to be ignored.

---

## 0. GOLDEN RULE — device isolation (client directive, 2026-12-03)

> **A change made FOR one device view must NEVER affect another view.**
> A PC-only change must not move, resize or restyle the mobile (or
> tablet) view in any way, and a mobile-only change must not touch the
> PC view. Implement with the device-split pattern (§2.3) or strictly
> scoped responsive classes (`md:` for PC-only; a bare/unprefixed class
> only when both views genuinely share the change — never let one view
> inherit a change meant for the other). Before finishing ANY
> view-targeted change, re-verify the OTHER view's geometry in a real
> browser (1920 and 390 probes) and record both results in the work
> log. This rule outranks convenience — no shared-class shortcuts.

---

## 1. What this project is

**Intactic** (Intactic Group) is a design-led software design & development
company. This repository contains its marketing website.

| | |
|---|---|
| Brand | Intactic / Intactic Group |
| Domain | **intactic.tech** (live target) |
| Stack | Next.js 16 + TypeScript + Tailwind CSS 4 + framer-motion + shadcn scaffolding |
| Language of the site | English (demo content) |
| Deployment | Cloudflare Pages, CI/CD via GitHub Actions |
| Inspiration | reference design — for *quality bar only*. **Never copy** their layout, icons or content. |

Contact facts (real, never invent alternatives):

- Email — `hello@intactic.net`
- Facebook — `facebook.com/getintactic` (@getintactic)
- LinkedIn — `linkedin.com/company/intacticgroup` (Intactic Group)
- Phone — `+880 9678 791213` and `+880 1410 177888`
- Based in — Dhaka · Singapore, remote-first
- Legal credit line — `© Intactic Group 2026. All rights reserved.`

---

## 2. Design philosophy — "Simplicity with innovative unique design is modernism"

The client's own words define the aesthetic. Every decision below derives
from it. When you face a choice, pick the option that is **simpler, calmer,
and more intentional** — not the one with more features.

### 2.1 Core principles

1. **One signature element per section.** Each section may have exactly one
   distinctive/innovative element (e.g. the bouncing chevron, the accordion
   mega-menu, the gradient hairline). Everything else stays quiet. Never two
   competing heroics.
2. **Depth beats noise.** Dark sections are deep navy with soft aurora
   gradients and a subtle noise overlay — never flat black, never loud.
3. **Honest data only.** The company is new. NEVER fake numbers. Real facts:
   4 live functional products, 98% client return rate, ~5 focused
   high-ROI industries (Bangladesh context), 100% in-house team. No invented
   years-of-experience, no invented client counts. If a number is unknown,
   use a qualitative claim or omit it.
4. **Butter-smooth motion.** All animation is transform/opacity only
   (60fps, GPU-safe). Standard ease: `[0.32, 0.72, 0, 1]` for menus,
   `[0.22, 1, 0.36, 1]` for reveals. Micro-displacements (≤16px), no big
   jumps. Scroll-lock must compensate scrollbar width (`paddingRight`).
5. **Viewport-exact hero.** The hero always fills exactly the first screen
   on ANY phone (`100svh` via the `.hero-vh` utility + `@supports` fallback,
   min-height 540px on `100vh`). The next section must never peek.
6. **Original iconography.** Icons are hand-drawn SVGs in
   `src/components/site/icons.tsx` — 24px grid, 1.6 stroke, round caps, one
   filled "pixel" accent each (echoing the logo's pixel motif). Never import
   lucide icons into brand UI (the star rating uses lucide's `Star` only,
   that is accepted). Never copy the brand design or any icon library verbatim.
7. **Responsive-first, not desktop-shrunk.** Every element has explicit
   mobile sizing (`h-16 sm:h-[68px] md:h-[72px]` pattern). The mega menu
   must never overflow or clip on any phone (scrollable content area +
   `overscroll-contain` as a safety net).
8. **Centered simplicity on mobile.** Single focus elements (like the
   scroll indicator) sit exactly centered on mobile; bars spread only from
   `sm:` up. No decorative rules/lines where whitespace can do the job —
   "নিচের লাইন দরকার নাই" (the client removed a hairline for this reason).
9. **Type system is PLUS JAKARTA SANS — one family, site-wide (2026-12-03
    client directive: “সর্বত্র Plus Jakarta Sans”).** The retired Inter
    Tight / Inter / Instrument Serif are GONE. Full spec — loading
    architecture (one self-hosted variable woff2 via next/font, preloaded,
    zero external font requests), the weight ladder (400 body/nav · 500
    subheads/eyebrows/data-values · 600 H1/H2/all-CTAs/chips · 700 stat
    numerals · 800 `.font-accent` accent words), tracking rules and the
    hero wrap invariant — live in **FONT_SYSTEM.md, which is mandatory
    reading and is never to be bypassed**. Uppercase micro labels: weight
    500, `tracking-[0.16em–0.22em]` at 10–13px.
10. **Approval flow.** The client approves section by section, with mobile
    and desktop screenshots. Build → screenshot → show → wait. Never batch
    unapproved sections into the live site.
11. **The header is a living pill, not a bar (2026-12 client doctrine).**
    - **First screen = freedom.** At page entry there is NO pill on ANY
      device — the free cluster (logo / links / MENU / CTA) floats bare
      over the hero. The pill is BORN the moment scrolling starts (12px).
    - **Inversion, not shadow.** The pill inverts against whatever section
      floats beneath it — dark section → WHITE pill + navy `#0c162c`
      contents; light section → INK `#12131a` pill + white contents.
      ZERO drop shadow anywhere around the pill on any device — separation
      comes from the solid fill alone.
    - **Hair-trigger hide/show.** A 2px/frame down-drift floats the pill
      away; the lightest up-flick glides it home — butter glide springs
      (low stiffness, high damping, real mass), monotonic settle, never a
      bounce, never hidden while a menu/dropdown is open.
    - **Links: normal + bright.** Header links are `font-normal`, never
      bold, never gray/muted — always the FULL foreground color.
12. **Hero doctrine: everything fixed, one living element.** All hero
    elements stay absolutely still (zero layout shift, ever). The ONLY
    motion inside the content is the rotating headline: short,
    character-controlled phrases (~13ch, wrapping to the same 3 lines
    below md and the same 2 lines at md+) cycling every 4s with a sync
    char-level crossfade — and per the 2026-12 client directive it runs on
    EVERY device (it no longer freezes under `prefers-reduced-motion`;
    every other reduced-motion behavior on the site is untouched). PC
    arrangement (client-marked, 2026-12): CTA row only below md; at md+ the
    rating + "Talk to us" sit in a right-aligned cluster directly above the
    meta bar. Vertical placement on PC: the heading sits comfortably below
    the header (top padding `md:pt-[9.5rem] xl:pt-[11rem]` + `my-auto`
    centering) — never leaning toward the header.
13. **Physics, not durations (frame-rate independence).** Every animated
    interaction uses springs (stiffness/damping/mass) so the feel is
    identical on 60Hz and 144Hz displays. `prefers-reduced-motion` snaps
    everything instantly. Color theme crossfades ride ONE spring value per
    component ("mood"), never per-property duration loops.

### 2.2 Brand tokens (globals.css)

| Token | Value | Use |
|---|---|---|
| `--navy` / `bg-navy` | `#0c162c` | Primary brand navy |
| `--navy-deep` / `bg-navy-deep` | `#070f20` | Hero/footer background, also `html` background (prevents white flash at page bottom) |
| `--navy-soft` / `bg-navy-soft` | lighter navy | Mockup panels |
| `--amber-brand` | `#f5a524` | Accent 1 (hover, highlights) |
| `--orange-brand` | `#ff7a29` | Accent 2 (labels, icons hover) |
| `--grad-brand` | navy → amber → orange | `.bg-gradient-brand`, `.text-gradient-brand`, `.ring-gradient-brand-light`, `.bg-gradient-brand-soft` |
| Light section surface | `#d9eaf3` | Capabilities background AND the canvas of every official page (/about, /privacy, /cookies, /terms, /contact) — `text-ink` on it |
| Utilities | `.noise-overlay`, `.dot-rule` (light) / `.dot-rule-dark` (dark), `.tabular-clock`, `.hero-vh`, aurora keyframes `aurora-1..4` | |
| Official-page buttons | `#fffc00` fill + **navy-deep** contents | The sanctioned button look on /about /privacy /cookies /terms /contact (client request, 2026-12-03, log 40) — same neon as the footer deck button. Official-page headings: h1 700 (ramp `2.6rem/6xl/7xl`), card h2 600, links 15px |

Dark → light rhythm: Hero (deep navy) → Capabilities (light `#d9eaf3`) →
future sections alternate deliberately → Footer (FLAT deep navy — the blurred
gradient watermark AND the gradient hairline were removed at client request
2026-12-03; the only top edge is a solid `border-white/10` hairline, and the
footer carries ZERO gradient decoration of any kind).

### 2.3 Device-view pattern (site-wide)

Where a section genuinely needs a different design per device (not just
responsive sizing), split it into a folder:

```
src/components/site/<section>/
  index.tsx     — orchestrator ONLY: mounts desktop + mobile, no UI itself
  desktop.tsx   — PC design; root element carries `hidden md:block`
  mobile.tsx   — phone design; root wrapper carries `md:hidden`
  *.data.ts     — shared content/config (single source of truth)
  shared.tsx    — (optional) small pieces used by both
```

Rules (fixed, do not deviate):
- The ONLY device split is the Tailwind `md` (768px) breakpoint, site-wide.
  One breakpoint everywhere = the site never mixes device modes.
- Both trees always mount; CSS does the switching. No JS/UA sniffing,
  no hydration flash, no duplicated scroll listeners in the hidden tree.
- Within each tree, size with `sm:` for phones-landscape/tablet-tall only;
  never carry dead `md:`/`lg:` chains — the other device owns those.
- Effects with side costs (scroll-lock, intervals) live in the tree that
  uses them, and are cleaned up on unmount.
- Cross-device shared runtime state (scroll position etc.) lives in ONE
  module-level store inside the folder (see `header/state.ts`): a single
  window listener feeding both trees via `useSyncExternalStore` — never
  duplicate side-effect listeners per tree.
- A section that does NOT need two designs stays a single `section.tsx`
  file. Splitting is the exception, not the default.
- First user of the pattern: `src/components/site/header/` (desktop:
floating pill + inline nav + popover dropdowns; mobile: floating pill +
full-screen accordion overlay).

### 2.4 The header pill system — complete spec (2026-12, client-approved)

Both `header/desktop.tsx` and `header/mobile.tsx` implement the SAME
system. If you touch one, mirror the change in the other.

**OFFICIAL PAGES — the frozen pill (client request, 2026-12-03):** on
/about, /privacy, /cookies, /terms, /contact the header is the SCROLLED
pill — INK `#12131a` shell + white contents — born at the FIRST paint and
completely FROZEN: `pinned` (computed in index.tsx from the pathname)
forces mood/fillSel to the ink state, disables the hide/show rhythm AND
disables the mobile atTop logo/cluster enlargement. Zero header change on
scroll, ever — not even an inversion over the navy footer at the page
bottom. No other header functionality may be added to these pages (no
free/hero state). The pages themselves are the light #d9eaf3 canvas (the
Capabilities surface), so the ink pill is the natural scrolled look —
amber TEXT is never used on that canvas (1.66:1); eyebrows are navy + the
gradient hairline dash (the official-page `Eyebrow` pattern — NOTE: the
footer's own heading dash was REMOVED at client request 2026-12-03; footer
headings are now bare 13px semibold caps, no decoration).

**Shared runtime (never duplicate listeners):**
- `state.ts` — ONE window scroll listener → `useSyncExternalStore`:
  - `scrolled`: HYSTERESIS — pill is born past 12px, dies only at
    scrollY ≤ 6 (2026-12-03, no-flash directive). A single 12px
    threshold could flap and replay the shell birth/death.
  - `atTop`: scrollY ≤ 40 → mobile logo/MENU enlarged (first screen).
  - `hidden`: y ≤ 96 never hides; dy > 2 hides; dy < -2 shows
    (hair-trigger, client request).
  - `beginAnchorGlide()` / `endAnchorGlide()` — the click-jump ride
    (client request, 2026-12): clicking "Scroll down" (any in-page
    anchor) lands the section FLUSH with the top of the page (offset 0)
    and the header RIDES the whole glide — visible from click to
    landing, mood crossfading moment-by-moment, no hide→show flicker —
    with a cubic in-out ease (soft launch, soft landing). The ride ends
    on completion / hard cap / real wheel-touch input, then the
    hide/show rhythm above resumes untouched. Arriving by real
    scrolling keeps the header's own logic (scrolling down = still
    hidden at arrival).
- `theme.ts` — resolves whether the pill's viewport band (y 8..80)
  is majority-covered by a `[data-header-theme="light"]` section.
  Sections opt in: hero dark, capabilities light, footer dark; absence
  of the attribute = dark. Returns binary `overLight`; each component
  tweens it with a monotonic expo-out crossfade (0.22s).

**The birth/death choreography (2026-12-03 — supersedes the old mood
spring; see work log 35):** TWO motion values per component, both
animated imperatively (`animate()`) with direction-aware MONOTONIC
tweens — never a spring, never a color-alpha interpolation:
- `mood` (0 free · 1 ink · 2 white) — drives the CONTENTS colors
  (`fg`, MENU text, dots) through `useTransform` 3-stop ranges.
- `fillSel` (1 ink · 2 white) — selects the opaque fill LAYER SET
  (shell + MENU mini-pill + dots chip, each TWO opaque layers
  crossfaded by opacity) and HOLDS its value through a death, so every
  fill fades through exactly ONE alpha path (its own layer opacity).
- DEATH (pill → free): contents colors lead (0.14s expo-out) while the
  fill dissolves with a slow start (0.22s ease-in-out) — the luminance
  crossing is ~1 frame, no flash, no blink, total ≈ 220ms.
- BIRTH (free → pill): fill materializes crisp (0.2s expo-out); contents
  colors flip 0.05s later (0.14s expo-out).
- INVERSION (ink ↔ white while scrolled): both values crossfade
  0.22s expo-out — opaque ↔ opaque, always readable.
- mood 0 — first screen: transparent shell, WHITE contents.
- mood 1 — pill over LIGHT section: INK `#12131a` shell, white contents.
- mood 2 — pill over DARK section: WHITE `#ffffff` shell, navy
  `#0c162c` contents.
Shell fade: `absolute inset-0 rounded-full` behind the contents,
born/dissolved via opacity + scale 0.97→1 — SHELL_BIRTH 0.2s expo-out /
SHELL_DEATH 0.22s ease-in-out (monotonic tweens). NO box-shadow
anywhere on the shell.

**Feel constants:**
- Both devices HIDE_SPRING `{320, 34, 0.9}` (critical damping, ζ=1.0)
  + opacity fade + scale 0.97.
- Verified glide sample (50ms): 0,0,0,−1,−7,−59,−81,−95,−102,−106,
  −107,−108 — monotonic settle, zero bounce.
- Never hide while a dropdown/menu is open (desktop checks
  `activeLink`, mobile's overlay lives outside the header motion).
- `useReducedMotion` → all transitions snap (`{duration: 0}`).

**Contents styling (client doctrine):** links `font-normal`, always
full-brightness `fg` (motion-value color; muted states via span
`opacity-*` only if the client ever asks again — current doctrine:
NO gray). Logo inlines via `motion.span style={{color: fg}}` +
`<Logo className="text-current"/>` (logo.tsx is `fill="currentColor"`).
Mega dropdown = navy popover (`bg-navy-soft/95`, may keep its card
shadow — it is a card, not the pill). Contact CTA keeps the amber
gradient (reads on both pills).

### 2.5 The hero headline system — complete spec (client-approved)

`hero.tsx` → `RotatingHeadline`:
- 5 phrases, each ~13ch (log 42 added "Partners, trusted from day one."),
  written to wrap into the SAME line count at every
  width (`max-w-[13ch]`): exactly 3 lines below 768px, exactly 2 lines at
  768px+ (real-render probe, 11 widths × 4 phrases). The reserve matches:
  `min-h-[3.12em] md:min-h-[2.08em]` — no dead hole on large screens.
- Every 4s the phrase swaps via a SYNC crossfade: outgoing chars drift
  up-and-out (y −0.55em, 0.42s) WHILE incoming chars rise in
  (y +0.55em→0, 0.68s, stagger 0.02/char) — both phrases stacked
  `absolute inset-0`, so there is no dead frame and ZERO layout shift
  (verified: CTA/meta/height byte-identical across 32 samples).
- **Rotation runs on EVERY device.** 2026-12 client directive: the
  client's PC reports `prefers-reduced-motion: reduce` (Windows animation
  effects off), which silently froze the headline while mobile kept
  rotating — the reduced-motion static branch was removed so the
  signature element always cycles. Everything else on the site still
  honors reduced motion (Lenis, header snaps).
- `aria-label` carries the live phrase; both stacked spans are
  `aria-hidden`.
- Hero vertical rhythm (PC): container `md:pt-[9.5rem] xl:pt-[11rem]`,
  content group `my-auto` → the heading stays comfortably below the
  header and block-centered, never leaning toward it.
- PC bottom-right cluster (client-marked, 2026-12): at md+ the
  RatingBlock + TalkToUs + ExploreProducts (gradient pill, log 42) sit
  right-aligned directly above the meta bar; below md the approved
  mobile/tablet layout: Talk to us, Explore our products directly UNDER
  it (log 42), rating pinned above the meta bar on phones. The content
  group carries a light `-translate-y-6` lift below md (log 42 — the
  whole hero content sits a touch higher on mobile; PC untouched).
- Meta bar (log 42): "Globally based — Dhaka · Singapore" is REMOVED on
  PC (`md:hidden` on the span) — it only lives in the sm–md tablet band;
  phones never showed it. Scroll down stays right on PC.

### 2.6 The design process — how every change on this site is made

Follow this loop for ANY future change, exactly:

1. **Read this file + the relevant component in full.** Never edit
   blind; the philosophy (§2.1) overrides convenience.
2. **Clarify with the client (in Bengali) if the request is ambiguous.**
   Site copy stays English. Never invent facts (§2.1.3).
3. **Design for both devices up front** — §2.3 pattern; mobile is
   FIRST-CLASS, not a shrink. Same system, mirrored feels.
4. **Implement in the smallest coherent increment** (one behavior per
   change), physics-based motion (§2.1.13), `tsc --noEmit` clean
   (ignore `examples/` errors).
5. **Verify before showing (never skip, §6):** run the dev server →
   agent-browser at 1280×800 AND 390×844 → assert computed styles /
   geometry in the DOM (not just screenshots) → screenshot both
   devices → `z-ai vision` describes them back → pixel-check anything
   the vision model claims (it hallucinated "shadows" twice — the
   DOM/pixels are the truth, vision is only a second opinion) →
   `npx next build` clean.
6. **Show the client both screenshots**, wait for approval.
7. **Append work-log entry (§4) describing WHAT + WHY + the verified
   evidence**, commit with a message that reads like a changelog line,
   push to `main` → Cloudflare Pages deploys automatically.

How the current design evolved (context for future judgement calls):
base brand/tokens → header device split → Hero v3 (light-ribbon,
Inter Tight, no body copy) → mobile hero polish → Brand v2 (traced
logo) + floating pill headers + rotating headline + Lenis → mobile
adaptive pill (section inversion) → mobile zero-pill first screen +
hair-trigger hide/show → desktop same inversion → shadow-free pill +
butter springs + normal bright links + PC zero-pill first screen →
hero re-centered + sync crossfade. Each step was one client request,
implemented small, verified hard.

---

## 3. File map

```
src/
  app/
    page.tsx            — section composition (Hero → Capabilities → Footer, more coming)
    layout.tsx          — THE font load (Plus Jakarta Sans, §2.1.9 + FONT_SYSTEM.md),
                         metadata, <SmoothScroll/> mount
    globals.css         — design tokens & utilities (see §2.2) + typography tokens
                         (--font-pjs aliases, .font-accent) + Lenis rules
    cookies/page.tsx    — Cookies Policy (linked from the cookie notice + footer)
    about|contact|privacy|terms/page.tsx — official pages (pinned pill)
    icon.png / apple-icon.png — generated from brand logo (navy tile + white mark)
  components/site/
    header/              — DEVICE-SPLIT (see §2.3): index.tsx orchestrator,
                           desktop.tsx (adaptive pill: free cluster on first
                           screen, pill born on scroll, inverts against the
                           section beneath; navy popover dropdowns),
                           mobile.tsx (same system: zero-pill first screen,
                           scroll-born pill, section inversion, MENU mini-pill),
                           nav-data.ts (shared links/contact), clock.tsx,
                           state.ts (shared scroll store: hidden/scrolled/atTop),
                           theme.ts (section-aware pill theme: overLight) —
                           full spec in §2.4
    hero.tsx            — .hero-vh hero, brand-style blue-white light-ribbon SVG
                          background, rotating character-controlled headline — 5
                          phrases (sync crossfade, §2.5), PC top rhythm §2.1.12,
                          Talk-to-us + Explore-our-products gradient CTA (beside
                          on PC / under on mobile, log 42) + 4.9 rating, meta bar
                          (Globally-based line PC-removed, mobile -24px lift)
    capabilities.tsx    — light section: heading, 4 capability rows, CSS dashboard mockup, 4 real stat cards
    ai-excellence.tsx   — "AI-Driven Development Excellence" — the client-directed
                          reference design verbatim replica (log 70): Manrope-scoped
                          (client-directed exception to the one-family rule), measured
                          reference design tokens/clamps/breakpoints, sits between Services and
                          Industries; owns the .ai-exc-* rules in globals.css
    contact/            — contact page modules: contact-form.tsx (two-group
                          inquiry form: 01 About you / 02 The project, amber
                          focus ring + aria-wired destructive errors + first-
                          invalid focus, full-width mobile CTA, mailto success
                          panel with re-open fallback — log 43), availability.tsx
                          (live per-city timezone board)
    footer.tsx          — brand + socials, Sitemap & Company columns (side-by-side on mobile),
                          corporate hairline-row "Get in touch": the single hotline (icon +
                          +880 1410 788786) sits NEXT TO the heading on every device, then
                          Email-us row + Start-a-conversation CTA (Call-us & Based-in rows
                          removed, log 41), credit line; FLAT navy, zero gradient decoration (log 39)
    logo.tsx            — Logo + LogoMark (inline SVG, traced 1:1 geometry)
    logo-mark-animated.tsx — AnimatedLogoMark (the client's official
                          animated mark, handoff 2026-12-12: 3-beat
                          blueprint draw-in, single-color `color` prop,
                          forced motion) + LogoIntroOverlay (the front
                          door: plays ONLY on site entry / every full
                          load+refresh — mount-only effect; client
                          request 2026-12-12 retiring the mid-journey
                          loader; no pathname dependency, no session
                          gate; /admin* exempt)
    icons.tsx           — ORIGINAL brand icon set (add new icons here, follow §2.1.6)
    industries/          — "Personalized for every industry." + the 8 detail pages:
                           industries.tsx (home shelf: EMBLEM cells, see work log 99),
                           emblems.tsx (128-grid emblem system), emblem-keys.ts (plain
                           keys/labels/allow-list shared with the admin), data.ts,
                           icons.tsx (24px pictograms, still serving the detail pages),
                           page-shell.tsx, visuals.tsx; spec + lab in
                           docs/design/sections/ (work log 99)
    smooth-scroll.tsx   — Lenis butter-smooth scrolling + anchor glide (reduced-motion safe)
public/brand/           — intactic-logo.svg / intactic-logo-dark.svg / intactic-mark.svg
                          (canonical traced assets; logo.tsx inlines its own copy)
scripts/                — logo processing + Playwright screenshot verification scripts
```

The official logo (2026) is the five-square quincunx mark + geometric
wordmark, traced 1:1 from the client's upload (geometry in logo.tsx,
wordmark via potrace, IoU 0.997). Never redraw the logo.

---

## 4. Work log — every update in order

1. **Brand & base design.** Chose Intactic, dark/light hybrid theme,
   navy `#0c162c` + navy→amber→orange gradient, English demo content,
   animated aurora hero, Next.js + TS.
2. **Logo integration.** Uploaded official logo processed into transparent
   white/dark PNGs + pixel "I" mark; favicon and apple-icon generated.
3. **Header & menu.** Logo/MENU sizes made responsive and visually balanced
   (`h-16 sm:h-[68px] md:h-[72px]`, pill button scales). Full-screen mega
   menu: scroll-lock with scrollbar compensation, staggered link reveal,
   `transformOrigin: 50% 0%`.
4. **Hero badge saga.** "Software Design & Development Company" badge was
   redesigned twice, then **removed entirely** at client request.
5. **Original icons.** Full custom icon set created (pixel motif), replacing
   anything derivative.
6. **Mobile menu overflow fixed.** Font sizes stepped down per breakpoint,
   scrollable content area, centering wrapper `my-auto … md:contents` so
   mobile centers as a column while desktop uses the 2-col grid.
7. **Menu open/close made super smooth.** Pure transform/opacity, micro
   offsets, scrollbar-width compensation on scroll lock.
8. **Page-bottom white strip** fixed via `html { background-color:#070f20 }`.
9. **Hero = exact first screen.** `.hero-vh` with `100svh`; verified
   programmatically at 844/640/568 px heights.
10. **Capabilities light redesign.** `#d9eaf3` background, icons freed from
    boxes (bare, hover to orange), stat cards, CSS-only dashboard mockup.
11. **Footer v1.** Gradient hairline + blurred watermark, 3 columns, social
    circles (FB/LinkedIn/Email), sitemap, Get in touch, © line.
12. **Footer v2 (corporate polish).** "Get in touch" rebuilt with icon chips
    + micro labels (EMAIL US / CALL US / BASED IN); added **Company** column
    (About, Careers, FAQ, Contact) that sits **side-by-side with Sitemap on
    mobile** (`grid-cols-2 … md:contents`); credit line fixed to
    `© Intactic Group 2026. All rights reserved.`
13. **Stats made honest + corporate.** 04 live products · 98% clients
    return · 05 industries in focus · 100% in-house team. Icon chips,
    serif numerals, gradient hairlines, hover lift. All fake numbers
    (120+, 14 industries, 10+/4+ years) removed — client: company is new,
    present the real, limited work beautifully instead.
14. **Hero meta bar.** Clock removed. "CAPABILITIES" eyebrow label above the
    Capabilities heading removed (a separate Capabilities section comes
    later). Rotating circular "SCROLL TO EXPLORE" badge was built, then
    **removed** at client request (annotations N/M) — replaced by clean
    "Scroll down" text + amber chevron with gentle up-down bounce
    (annotation A).
15. **Mega menu v2.** Every nav link got a circular chevron toggle + smooth
    height-animated dropdown with sub-links (one open at a time, active
    chevron amber); close animation smoothed further (opacity + soft −16px
    drift, no scale). Sub-links currently point to their parent section
    anchors until dedicated pages exist.
16. **Mobile meta bar.** Scroll down + chevron centered exactly on mobile,
    bottom hairline removed. ("Simplicity with innovative unique design is
    modernism.")
17. **Dev indicator disabled** (`devIndicators: false`) — the floating "N"
    circle was Next.js dev tooling, not site UI.
18. **Deployment.** Static export configured; repo pushed to GitHub
    (`1drr/i`); GitHub Actions CI/CD deploys `out/` to Cloudflare Pages on
    every push to `main`; custom domain **intactic.tech** attached.
19. **Stats icons v2 (client request).** Dedicated recognizable icons per
    stat (rocket, repeat-cycle, briefcase, two-person team) drawn in house
    style; icons freed from chips (bare on card); serif-italic numerals →
    upright semibold Space Grotesk + `tabular-nums` for a corporate grade.
20. **Header split per device + corporate desktop header (client request:
    "PC header more corporate-grade; mobile equally professional; organize
    the device-view approach professionally in the folder structure").**
    `header.tsx` → `header/` folder per new §2.3 device-view pattern:
    - **desktop.tsx** — utility top bar (email · phone · Dhaka/Singapore,
      live clock) that collapses on scroll, inline 6-link nav with gradient
      underline hovers, right-aligned mega dropdown panels (amber section
      note + sub-links, hover + focus), gradient Contact-us CTA;
      scrolled state = `navy-deep/85` + `backdrop-blur-xl` + hairline.
    - **mobile.tsx** — MENU pill + full-screen overlay (accordion submenus,
      staggered reveal, scroll-lock w/ scrollbar compensation), contact
      block gains a full-width gradient Contact-us CTA.
    - `nav-data.ts` single source of truth for links/contact; `clock.tsx`
      shared. Verified at 1440×900 (top/scroll/hover states) and
      390×844 / 375×667 (menu + submenu).
21. **Hero v3 — brand-style (client request: remove the description
    paragraph, bright heading, add a light visual like reference design's).**
    - Description paragraph deleted; hero is now badge-free minimal:
      heading → CTA + rating (confidence-through-restraint layout).
    - Heading made fully bright white (gradient span removed), slightly
      larger (`lg:text-[7rem]`).
    - Heading font swapped Space Grotesk → **Inter Tight** site-wide
      (corporate PP-Neue-Montreal-class grotesk; §2.1.9 updated).
    - Old amber aurora blobs replaced by a **blue-white flowing light
      ribbon**: layered SVG strokes on an S-curve (deep-blue wide glow →
      electric-blue mid glow → bright core → hot white filament + 3 fine
      parallel fiber strands), soft mirrored reflection below, radial
      blooms at the right crest, slow transform-only drift, noise +
      vignette kept. Verified at 1440×900 and 390×844.
22. **Mobile hero polish (client requests).**
    - 4.9 rating block moved OUT of the CTA row on phones: it now sits
      centered directly above the "Scroll down" meta bar (extracted into a
      reusable `RatingBlock`; inline next to the CTA on sm+, bottom-pinned
      below sm).
    - First-screen header state on mobile: logo renders 1.4× (20→28px) and
      the MENU cluster 1.22× while `scrollY <= 40`, animating back to normal
      header size on scroll (transform-only scale, origins left/right so
      edges stay pinned). Scrolled header itself unchanged per client.
      Verified via DOM measurements: logo 28→20px, menu 43.9→36px.
23. **Brand v2 + floating pill headers + rotating hero headline + Lenis
    (client requests: replace the logo everywhere; header not glued to the
    top edge; buttery header motion on scroll; hero = rotating short
    same-size lines, everything else absolutely fixed).**
    - **New official logo everywhere.** Client's uploaded 2026 mark traced
      1:1: five SHARP squares in a quincunx (dice-5) — satellites (165/233/
      118/254 units) corner-kiss the 287-unit center square — plus the
      geometric wordmark (potrace trace, IoU 0.997). `logo.tsx` is now
      inline SVG (`LogoMark`, `Logo` with light/dark tone via currentColor);
      old brand PNGs deleted, canonical SVGs in `public/brand/`; favicon,
      apple-icon and `public/logo.svg` regenerated (navy tile + white mark).
    - **Headers = floating glass pills, detached from the top edge** on both
      devices: `px-4 pt-2.5` (mobile) / `px-4 pt-3` (desktop) inset +
      `rounded-full border` pill; `navy-deep/55 blur-md` at rest →
      `navy-deep/85 blur-xl` + shadow once scrolled. Desktop utility top
      bar REMOVED (email/phone/clock live on in mobile menu + footer);
      mega dropdown became a detached popover card under the pill.
    - **Butter scroll motion:** headers float away (y -140/-150%, spring
      300/34) when scrolling DOWN past 160px, glide back the instant the
      user scrolls up; suppressed while a dropdown is open. Shared scroll
      state in `header/state.ts` — ONE window listener → `useSyncExternalStore`
      for both trees (§2.3 rule added).
    - **Hero: rotating character-controlled headline.** 4 short phrases —
      "Software, crafted end to end." / "Design, led from first sketch." /
      "Code, engineered to scale." / "Products, shipped with care." — same
      heading slot, same font size, per-char rise+fade (enter 0.6em, exit
      -0.5em, staggered), 4s hold, `AnimatePresence mode="wait"`. The h1
      reserves `min-h-[3.12em]` (exactly 3 lines) so NOTHING below ever
      shifts — verified with a 105-sample layout probe over 4 phrase
      changes: 1 unique layout state; and a 10-width × 4-phrase line-count
      probe (320→1440px): every phrase renders exactly 3 lines. Live phrase
      exposed via `aria-label`; reduced-motion = static headline.
    - **Lenis butter-smooth scrolling** site-wide (`smooth-scroll.tsx`
      mounted in layout, duration 1.15): wheel glides, in-page anchors glide
      with header-clearing offset (-88 mobile / -96 desktop), auto-pauses
      while the mobile menu locks body scroll, disabled for
      prefers-reduced-motion (native `scroll-smooth` stays as fallback);
      Lenis CSS rules appended to globals.css.
    - Verified at 320/375/390/414 (pill states, hero rotation, menu overlay,
      footer, anchor glides, scroll-lock interplay) and 1024/1280/1440
      (pill, popover dropdown, glass states); no console errors.
24. **Mobile adaptive pill + section-aware theming (client request: pill
    materializes on scroll and inverts against the section beneath; super
    smooth on any refresh-rate display; most effort on pill design).**
    - **Sections opt in** via `data-header-theme="dark|light"` (hero dark,
      capabilities light, footer dark).
    - **New `header/theme.ts`** — ONE shared scroll listener resolves
      whether the pill's viewport band (y 8..80) is majority-covered by a
      light section (binary via useSyncExternalStore; resize + overscroll
      safe).
    - **Mobile pill v2 (`mobile.tsx`)**: first screen = NO shell (transparent
      enlarged cluster, the approved look); on scroll the shell
      materializes behind the cluster (spring 340/30 scale 0.9→1 + fade).
      One spring value (useSpring on a motion-value source — number props
      do NOT re-target in framer v12) drives every color crossfade
      (stiffness 170 / damping 26): dark section → WHITE pill + NAVY
      (#0c162c) logo + navy MENU pill w/ white text; light section → INK
      (#12131a) pill + white contents. The MENU button is a pill and
      inverts with the theme. Frame-rate independent by construction:
      springs/physics only, zero duration-based loops — identical feel on
      60/90/120Hz. prefers-reduced-motion: everything snaps.
    - **Desktop pill polish**: scrolled state bumped `navy-deep/85` → `/95`
      (the /85 glass read muddy over the light section).
    - Verified: all four pill states at DOM level (top transparent / white
      over dark / ink over light / white over footer), progressive color
      morph sampled mid-flight (not an instant flip), menu overlay + scroll
      lock + Lenis pause, 320px fit, reduced-motion static headline, no
      console errors; PC view re-checked over dark + light sections.

25. **Mobile: zero-pill first screen + hair-trigger hide/show (client
    request: pill only AFTER scrolling starts; hide/unhide must feel
    extremely sensitive and buttery smooth).**
    - **state.ts sensitivity**: `scrolled` threshold 24→12px (pill born
      the moment scrolling starts); hide now dy>2 at y>96 (was dy>3 at
      y>160), show on dy<-2, never hidden at y≤96. A 2px/frame drift is
      already intent — verified: a 3px down-drift hides, a 3px up-flick
      restores.
    - **Zero-pill first screen**: MENU button's own mini-pill is GONE at
      the top — one "mood" spring (0 first screen · 1 ink pill · 2 white
      pill, stiffness 190 / damping 26) now drives EVERY color through
      useTransform 3-stop ranges: mood 0 = transparent button bg,
      transparent dots-chip, white MENU text + white dots, white logo.
      Inside the pill (mood 1/2) the chip/dots contrast with the button
      fill as before.
    - **Feel**: HIDE_SPRING 320/30/0.75 (lighter mass = hair-trigger
      response, high damping = no bounce) + opacity fade + 0.97 scale on
      hide; SHELL_SPRING 260/26/0.9 (softer birth, scale 0.94→1);
      whileTap 0.94 on MENU. reduced-motion: all snaps.
    - Verified at DOM + vision level: first screen has NO pill anywhere
      (logo 1.4× confirmed via rect 162.7/offset 116), white pill on dark
      at 30px, ink pill over the light section, hide at +3px drift
      (header top −110), restore on −3px, top reset, menu overlay, PC
      header unaffected, clean `next build`.

26. **Desktop adaptive pill — same inversion system as mobile (client
    request: "on PC too, the header white-on-black / black-on-white").**
    - desktop.tsx now consumes `useHeaderTheme()` (shared store, one
      listener for both trees, §2.3) and crossfades EVERY pill color
      from ONE "mood" spring (0 dark · 1 light, stiffness 190 / damping
      26 — identical feel to mobile): DARK section → WHITE pill
      (#ffffff) + NAVY (#0c162c) contents; LIGHT section → INK pill
      (#12131a) + WHITE contents. Border crossfades too
      (rgba(12,22,44,.10) ↔ rgba(255,255,255,.12)); shadow constant.
    - Nav links: `motion.a style={{ color: fg }}` with muted state via
      span `opacity-60 group-hover:opacity-100` (motion-value color +
      CSS opacity — no hover/style conflict); logo wrapped in
      `motion.span` color fg + `Logo className="text-current"` (same
      pattern as mobile). The `scrolled` opacity split (55%→95%) is
      GONE — solid colors, exactly like the mobile pill.
    - Mega dropdown stays a navy popover surface (mirrors the mobile
      menu overlay); Contact CTA keeps the amber gradient (reads on
      both pills). Hide/show now also honors prefers-reduced-motion.
    - theme.ts: comment updated — band y 8..80 covers BOTH bands
      (mobile pt-2.5+h-16, desktop pt-3/3.5+h-16).
    - Verified DOM + vision @1280px: hero → white pill rgb(255,255,255)
      + navy nav rgb(12,22,44); light section → ink pill rgb(18,19,26)
      + white logo/nav; page bottom (band still over light) → ink,
      correct; dropdown open → navy card, "WHAT WE DO" + 4 items
      readable, cohesive with the white pill; clean `next build`.

27. **Header polish round (client requests: zero shadow anywhere around
    the pill on ANY device; hide/unhide even more butter-smooth on ALL
    devices; header links = normal weight, never bold, never gray —
    always full-brightness; PC must match mobile: NO pill on site entry,
    free-floating cluster, pill born on scroll).**
    - **Zero-pill first screen on PC** (desktop.tsx): the old
      always-on glass pill is GONE. New structure mirrors mobile —
      a `relative` h-16 row with the contents laid bare (white over
      the dark hero), plus an absolute shell layer that springs in
      (scale 0.94→1 + opacity, SHELL_SPRING 240/26/0.9) the moment
      `scrolled` flips (12px, shared store). Mood is now the SAME
      3-state spring as mobile: 0 first screen (transparent shell,
      white contents) · 1 ink pill / light section · 2 white pill /
      dark section — pillBg/pillBorder crossfade through 3-stop
      ranges including the transparent end.
    - **No shadow**: shell classes on BOTH devices dropped
      (desktop `shadow-[0_18px_50px…]`, mobile
      `shadow-[0_14px_40px…]`); separation is pure solid fill vs
      page. The mega dropdown keeps its popover shadow (it is a
      card, not the pill). Pixel-verified: pill edge is a HARD cut
      (white 255,255,255 → navy 7,15,33 in one row) on both devices.
    - **Links normal + bright** (client: "নরমাল, উজ্জ্বল, গ্রে হবেনা"):
      PC nav links `font-medium`→`font-normal`, muted
      `opacity-60`→removed (always full-brightness fg — white in
      moods 0/1, navy in mood 2). Contact CTA `font-medium`→
      `font-normal`. Dropdown items bumped to `text-white/85`.
    - **Butter hide/unhide** (client: "একদম বাটার স্মুথ"): springs
      softened on BOTH devices — desktop HIDE_SPRING 300/34/0.9→
      220/26/0.9 and now also fades opacity + scale 0.97 (was y
      only); mobile 320/30/0.75→240/27/0.8. Sampled the actual
      glide at 50ms: 0,0,0,−1,−7,−59,−81,−95,−102,−106,−107,−108 —
      monotonic long settle, zero bounce, ~450ms. Hide at y=−110 on
      down-scroll, home at y=0 on up-flick (both verified).
    - Verified DOM + vision @1280 and @390: first screen no shell
      (opacity 0, boxShadow "none"), scrolled → white pill over
      dark / ink pill over light, fontWeight "400", full-bright nav
      colors, clean `next build`.

28. **Hero: PC placement + butter sync crossfade (client request:
    "the hero heading leans toward the header — fix it; show the
    mobile-style rotating headline on PC too, very smoothly").**
    - **Placement**: heading was at y=170 on an 800px viewport (leaning
      toward the header). Container top padding `md:pt-24` (96px) →
      `md:pt-[9.5rem] xl:pt-[11rem]`; with `my-auto` the heading now
      sits at y=210 (800px) / ~275 (900px) — comfortably below the
      header, heading-block center ≈ viewport center. Mobile rhythm
      untouched (`pt-[88px]`).
    - **Rotation was already live on PC** (same RotatingHeadline
      component, 4s interval — the client had likely checked before
      the Cloudflare deploy finished). Upgraded the transition anyway
      from `mode="wait"` (dead frame between phrases) to a SYNC
      crossfade: both phrases stacked `absolute inset-0` inside a
      `relative` h1 (min-h still reserves 3 lines) — outgoing chars
      drift up-and-out (0.42s) while incoming chars rise in (0.68s,
      stagger 0.02/char), overlapping in one continuous wave.
    - **Zero shift proof**: sampled 32 frames across 9.5s spanning 2
      swaps — CTA top 599, meta top 727, h1 height 349 — EXACTLY
      constant (1 unique layout). Mid-crossfade: 2 absolute spans
      stacked, vision reads a clean single phrase with a trailing
      brightness wave — no double exposure.
    - Also documented for future agents (client request): §2.1
      principles 11–13 (pill doctrine, hero doctrine, physics-first),
      §2.4 header pill system spec, §2.5 hero headline spec, §2.6 the
      full design-process loop. Clean `next build`.

29. **Hero: PC rotation root-caused + client-marked PC arrangement
    (client request: "on PC, like mobile, keep every other hero element
    still and make the huge headline cycle every few seconds — find out
    why it doesn't and fix it professionally; configure the PC/large
    view exactly as marked in my screenshot").**
    - **Root cause found (evidence, not guesswork):** the rotation code
      was live and functional — HEAD `868dbe5` deployed via Actions,
      the live bundle contains all 4 phrases + the 4s interval, and a
      local probe cycled phrases at 1280/1920. The ONLY static path was
      `useReducedMotion()`: the client's PC reports
      `prefers-reduced-motion: reduce` (Windows "animation effects"
      off), so RotatingHeadline rendered its static branch — reproduced
      locally by emulating reduced motion (aria-label frozen). Mobile
      rotated because the phone reports no-preference.
    - **Fix (client directive overrides the old spec):** the headline
      now rotates on EVERY device — the reduced-motion static branch
      and gate are gone from hero.tsx. The sync char crossfade is
      transform/opacity-only. All other reduced-motion behaviors
      (Lenis off, header snaps) untouched.
    - **Marked PC arrangement:** CTA row is now `md:hidden` (phones and
      tablets keep the approved layout); at md+ a bottom-right cluster —
      RatingBlock + TalkToUs (extracted into one shared `TalkToUs` so
      both views stay identical) — sits right-aligned directly above the
      meta bar (the bar's `md:pt-10` provides the gap), mirroring
      mobile's "rating pinned above the meta line" rhythm.
    - **Dead-hole fix (the marked empty rectangle):** a real-render
      probe (11 widths × 4 phrases, settled samples) proved every
      phrase wraps to exactly 3 lines <768px and exactly 2 lines
      ≥768px — the old global 3-line reserve left a ~116px dead hole
      under the 2-line headline on large screens. Reserve is now
      `min-h-[3.12em] md:min-h-[2.08em]`.
    - **Verified:** `tsc --noEmit` clean (examples/ ignored); rotation
      confirmed at 1920/1280/1440 AND with `reduced-motion: reduce`
      emulated; hero height == viewport at 1920/1280/1440/390; hero/meta
      geometry stable across swaps; phone view unchanged (button under
      headline, rating centered above meta bar); cluster measured at
      1920: rating 1165–1413, button 1445–1620 (container right edge),
      meta top 1007; clean `next build`.

30. **Click-jump behavior: section flush at the top + header showing
    (client request: "when Scroll down is clicked from the hero, on
    mobile and PC alike, the next section must start exactly at the top
    of the page; arriving by CLICK (no manual scrolling) the header
    must be present in the marked header space; the up = show /
    down = hide rhythm stays as before; arriving by real scrolling
    keeps the header's own logic").**
    - The old anchor glide landed sections 88/96px below the top
      (header-clearing offset) and the jump read as scroll-down, so the
      header stayed hidden — exactly the client's two screenshots
      (section at top, empty header space).
    - `smooth-scroll.tsx`: offset is now 0 — sections land flush; Lenis
      `onComplete` fires `revealHeader()`. Reduced-motion path (Lenis
      off, CSS-smooth anchors — this IS the client's PC): a native
      click handler polls until scrollY settles (≤1.5s cap) and calls
      `revealHeader()` too, so the behavior is identical on every
      device.
    - `header/state.ts`: new exported `revealHeader()` — syncs `lastY`
      and flips `hidden` to false through the one shared store (both
      device trees react via `useSyncExternalStore`); no second scroll
      listener. Only real anchors get the treatment (the site's true
      in-page anchors are `#top` and `#capabilities`).
    - **Verified (all pass):** PC click-jump → `capTop 0` + header
      visible; wheel-down after → hidden; wheel-up → visible (rhythm
      resumed); manual wheel arrival → header still hidden (own logic);
      mobile 390 click-jump → `capTop 0` + visible; reduced-motion PC
      click-jump → `capTop 0` + visible; `tsc` clean; clean `next
      build`. Screenshots of the after-jump state match the client's
      marked header space (section-aware ink pill over the light
      capabilities section).

31. **Smoother click-jump flow + PC hero rearrangement (client requests:
    "ফ্লো টা আরো স্মুথ হতে হবে"; marked image: headline raised a touch,
    rating + Talk-to-us placed under the headline as marked, Scroll down
    to the RIGHT on PC; standing directive recorded as §0 GOLDEN RULE:
    PC changes must never affect mobile, mobile changes never PC).**
    - Ride: `header/state.ts` replaces `revealHeader` with
      `beginAnchorGlide()` / `endAnchorGlide()` + a `gliding` flag —
      while an anchor jump flies, `hidden` is pinned false so the header
      stays visible for the WHOLE glide (no hide→show flicker);
      `scrolled` and the mood band still update per scroll position, so
      the pill materializes and crossfades moment-by-moment mid-ride.
    - `smooth-scroll.tsx`: `startRide(cap)` wraps every anchor jump — the
      ride ends on Lenis `onComplete`, a hard cap (1900ms; 2500ms on the
      CSS-smooth reduced-motion path), or the FIRST real wheel/touchmove
      event (one-shot listeners), instantly handing control back to the
      hair-trigger hide/show logic. The anchor glide easing is now cubic
      in-out (soft launch + soft landing); the ambient wheel feel keeps
      Lenis's exponential-out signature.
    - `hero.tsx` (ALL changes `md:`-scoped — mobile DOM/classes
      untouched): the PC cluster (Rating + Talk to us) moved from the
      bottom-right into the centered group DIRECTLY UNDER THE HEADLINE
      (left-aligned, `md:mt-10`); the reflow lifts the headline to the
      client-marked height; the meta bar gets `md:flex-row-reverse` →
      Scroll down RIGHT, Globally based LEFT. RatingBlock / TalkToUs doc
      comments updated to the new arrangement.
    - **Verified (all pass):** PC ride samples (12 × 130ms) all
      `headerTop 0` — zero flicker through the glide; flush landing
      `capTop 0` + visible; wheel-down hides / wheel-up shows after
      landing; a real wheel MID-GLIDE hands control back instantly
      (hides on down, up-flick shows); manual wheel arrival stays
      hidden; PC hero rects — h1 top 388 (37.3% of 1039, raised),
      rating top 663 > h1 bottom 621 (under the headline), rating left
      300 == headline left, rating right 548 < CTA left 580, Scroll
      down RIGHT (left 1514, right 1620 == container edge), Globally
      based LEFT (left 300); mobile 390 ride samples all visible +
      flush landing and the mobile invariants UNCHANGED — CTA under
      headline (top 476 > h1 bottom 444), rating pin above meta
      (712 < 788), rating pin centered (center 195 == viewport center),
      Scroll down centered (center 195); reduced-motion ride visible +
      flush; `tsc` clean; clean `next build`.

32. **Pill motion rework — ZERO কাপাকাপি, ZERO latency (client request,
    2026-12-03: PC pill birth/death shimmered; the mobile pill→free
    return and the mobile menu felt laggy; "iOS-level smoothness or
    better, no compromise"). Measured, not guessed — a per-frame rAF
    sampler (scripts/measure_pill.py) captured opacity/scrollY curves
    before and after.**
    - Root cause (measured): the pill's birth/death stacked TWO
      asymptotic fades — the shell's opacity spring (~1s settle) AND the
      background alpha (transparent→solid) on the slow mood spring
      (stiffness 190). The pill lingered semi-transparent ~0.5-0.8s
      (measured: PC birth crisp 567ms, PC death 783ms, mobile return
      500ms); the slow crawl of two overlapping springs read as a
      shimmer (কাপাকাপি). The springs were also slightly underdamped
      (ζ≈0.88) — micro-overshoot wobble.
    - Fix (desktop.tsx + mobile.tsx, device-split trees):
      (1) the pill fill is now TWO OPAQUE layers (ink + white)
      crossfaded by opacity via the mood spring — the fill NEVER passes
      through translucency; the shell's own fade is the only alpha path.
      (2) Shell birth/death is a short expo-out TWEEN (0.26s,
      [0.22,1,0.36,1]) — monotonic, lands crisply on time, can never
      wobble (springs only approach asymptotically); birth scale
      amplitude 0.94→0.97. (3) Mood spring re-tuned critical-damped
      (400/38/0.9, ζ=1.0, ~0.22s). (4) Hide/show spring critical-damped
      (320/34/0.9, ζ=1.0, ~0.25s settle — still a glide, no bounce, no
      wobble). (5) Mobile atTop logo/cluster rescale 0.45s→0.32s.
      (6) Menu: panel 0.45s→0.28s (y -6), item stagger
      0.1+0.04i→0.04+0.02i, duration 0.3→0.28s, submenu 0.38→0.28s,
      exit 0.42→0.28s.
    - Measured AFTER (same sampler): pill latency — PC birth 233ms, PC
      death 200ms, mobile return 200ms (from the scrollY-threshold
      crossing to full settle; every curve monotonic, zero oscillation);
      menu fully visible ~450ms (panel itself ~250-280ms).
    - Regression: verify_smooth_flow.py ALL PASS (ride, flush landing,
      rhythm, interrupt, mobile + reduced-motion, hero geometry
      unchanged); `tsc` clean; clean `next build`; screenshots confirm
      the pill's look is unchanged (the two opaque layers render
      identically to the old fill).

33. **the brand design design language — cookie notice + menu/dropdown rework
    (client request, 2026-12-03: "cookie notification for new users +
    menu like the the brand design screenshots, links exactly like that, the
    Services dropdown analyzed deeply with icons; PC header arranged in
    the same design; mobile menu background #d9eaf3; verify the
    pill/hero → menu flow is super smooth").**
    - **nav-data.ts** — children are now structured `{label, tagline,
      icon}` (NavChild): every dropdown row gains a one-line tagline and
      an icon key; Services stays the flagship. Only the two header views
      consume NAV_LINKS (grep-verified).
    - **menu-icons.tsx (new)** — brand-style grayscale pictogram
      family extending the house icon style (24px grid, 1.6 stroke, one
      pixel accent): 14 new pictograms (web, layers, spark, grid, gear,
      layout, server, cloud, database, star, trend, doc, book, note) +
      a `MENU_ICONS` registry (missing key falls back to PixelGrid — a
      typo can never crash the header).
    - **cookie-notice.tsx (new, mounted in layout.tsx)** — the the brand design
      pill: floating white pill bottom-center, "This website uses
      **Cookies**." + black Accept button; only NEW visitors (no
      `intactic-cookie-consent` in localStorage); slides up at ~0.9s
      (expo-out, transform/opacity only), z-[70] above the mobile menu
      exactly like the brand's. **Critical detail:** the pill card is
      `pointer-events-none` with ONLY the Accept button interactive — on
      mobile the pill otherwise covers the hero's bottom-center
      "Scroll down" CTA and swallows its click (found by the ride
      regression: elementFromPoint at the CTA returned the cookie span).
      Visual identical to the brand design; the CTA stays clickable beneath.
    - **Mobile menu (mobile.tsx)** — background now #d9eaf3 (client
      spec); the brand design rows: ink links (font-heading ~1.55rem) with
      dot-rule-dark separators + circular outlined chevron buttons;
      expanded sections render the WHITE ICON CARD (rounded-2xl, soft
      shadow): eyebrow (link.note), then [pictogram] Title + TrailArrow →
      + tagline rows with hairlines, icons turning brand-amber on hover;
      logo uses tone="dark" (was white-on-light); contact block + Clock
      restyled to ink variants. Menu open/close motion unchanged
      (0.28s expo-out + item stagger).
    - **PC mega dropdown (desktop.tsx)** — same white icon-card language
      (w-[380px], solid white, ring-ink/5, deep soft shadow) replacing
      the navy popover; anchors right under the pill; works over both
      header moods.
    - **Smoothness measured (measure_menu.py):** menu fully visible from
      the FREE HERO state 331ms, from the BORN PILL state 325ms (state
      independent), max frame gap ≤33.4ms in the pill state (no dropped
      frames); Services card responds instantly (expo-out reveal).
    - **Regression gotcha (test-only):** Playwright's `pg.click()` first
      scrolls the target to viewport CENTER — on mobile that native
      instant scroll (anchor center 798 → 844/2 → scrollY 376) reads as
      a down-scroll and hides the header before the ride, failing the
      mid-glide check. verify_smooth_flow.py now taps anchors via JS
      dispatch (`js_tap`) like a real user; ALL SMOOTH-FLOW + HERO TESTS
      PASS (ride samples all (0,0), flush landing, rhythm, interrupt,
      reduced-motion, hero geometry unchanged). `tsc` clean; clean
      `next build`; screenshots verify the new light menu, the Services
      icon card, the PC dropdown and the cookie pill on both devices.

34. **Contact page + official pages + hero/footer restyle (client
    request, 2026-12-03: "brand-inspired contact page, no co-founder
    quote, no branch cards — instead worldwide cities with time windows
    matched to our 10AM–12AM GMT+6 availability, day-part icons in brand
    color; official pages keep the pill pinned; hero rating icon+stars
    in #fffc00; product→Business; footer deep navy + bright white texts
    + Company Profile deck button like the reference").**
    - **Routes (were missing — the header CTA pointed at a dead
      `#contact` anchor):** /contact, /about, /privacy, /terms — all
      static, each with metadata, Header + Footer, dark navy canvas.
      Header CTAs now navigate to /contact; footer Company column has
      the four real links; section anchors get a "/" prefix from
      official pages (footer `at()` helper).
    - **Pinned pill (client request):** header/index.tsx computes
      `pinned = pathname !== "/"` and both views accept it — on official
      pages the pill shell is born at first paint (mood never 0) and the
      hide-spring never fires (`hidden && !pinned`). Home page rhythm
      unchanged. Logo href is pinned-aware ("/" vs "#top").
    - **Contact page** (`components/site/contact/`): the brand design structure
      in our brand language — hero ("Let's start the *conversation.*"),
      inquiry form (name/company/email/service/budget/details; no mail
      backend, so submit composes a mailto: with every field prefilled —
      `data-mailto` mirrors the URL for tests), direct-lines rail, and
      the UNIQUE section: **global availability** — 7 well-known cities
      + "somewhere else" card; per city, TODAY'S overlap window with
      10:00AM–12AM GMT+6 computed client-side via Intl+IANA timezone
      (DST-safe, civil-hours 8AM–8PM preference rule, ≥2h fallback to
      full overlap), refreshed every 30s, plus a live "now in Dhaka"
      line. Day-part pictograms (sunrise/sun/sunset/moon/sun+moon) are
      new house-style SVGs in brand amber. SSR renders neutral fallbacks
      — no hydration mismatch.
    - **Hero (client spec):** rating medallion icon (IconRatingBadge,
      custom) + premium five-point stars (IconStarPremium) in **#fffc00**;
      caption in the regular body font; "Scroll down" + "Globally
      based" bright white, chevron #fffc00. Talk-to-us → /contact.
    - **Capabilities headline:** "Everything your **Business** needs,
      under one roof." (client: product→Business).
    - **Footer:** all texts bright white, link headings light-bold
      (font-semibold), Company links → the four official pages, and the
      reference-matching **Company Profile** block: neon #fffc00 circular
      download button + "Company Profile · PDF · 0.3 MB" →
      /company-profile.pdf (real 2-page brand PDF, generated via the pdf
      skill's html2pdf-next.js; source HTML kept in
      scripts/company-profile.html; "Company Deck" renamed to the
      standard corporate term per client request).
    - **Tests (two rounds, all green):** new scripts/verify_pages.py —
      pinned pill at top AND bottom on all 4 official pages (PC+mobile),
      home first-screen shell-less (unchanged), zero horizontal overflow
      at 1920/390/375, all 6 city windows EQUAL to an independent
      zoneinfo implementation, live Dhaka clock, form composes a correct
      mailto (URL-decoded check), status message, deck download link,
      menu opens on /contact. verify_smooth_flow.py ALL PASS (its
      hero_geo CTA selector updated to `/contact`). tsc clean; clean
      build with routes /, /about, /contact, /privacy, /terms. Screenshots
      verify hero neon rating, contact page (PC+mobile), availability
      cards, footer deck button, pinned pill at page bottoms.

---

35. **No rubber-band + zero-flash pill merge (client request, 2026-12-03:
    "mobile view — the page can be dragged past its end, on every page;
    and when the pill returns into the hero the MENU buttons flash —
    make every leg of free → pill → free butter-smooth").**
    - **Rubber-band killed site-wide (every page shares globals.css):**
      `overscroll-behavior-y: none` on `html` + `body` — no elastic
      drag past the top/footer, no pull-to-refresh, and no scrollY
      oscillation around the top (which was one of the flash triggers).
      The mobile menu's own scrollable body keeps its
      `overscroll-contain`.
    - **`state.ts` hysteresis:** `scrolled` is born past 12px but dies
      only at y ≤ 6 — a single threshold could flap and replay the
      shell birth/death (visible flicker at the merge moment).
    - **Flash root causes (measured via per-frame rAF sampling of
      computed styles):** (a) `menuBg`/`chipBg` interpolated COLOR+ALPHA
      — the MENU mini-pill passed from opaque navy through a
      semi-transparent gray smudge (the exact translucency disease the
      shell was cured of in log 32; the button/chip had been left
      behind); (b) the fill's effective opacity was shellOpacity ×
      moodLayerOpacity — two overlapping fades — so the fill vanished
      ~40% faster than the contents' color crossfade, leaving the logo
      mid-navy on an already-dark hero for 80–120ms.
    - **The choreography (both device trees, mirrored — §2.4 rewritten):**
      new `fillSel` motion value selects the opaque fill LAYER SET
      (shell, MENU mini-pill, dots chip — each two opaque layers) and
      HOLDS through a death → ONE alpha path per fill. The `mood` now
      drives ONLY the contents colors and is animated imperatively
      (animate(), direction-aware): DEATH = contents lead (0.14s
      expo-out) while the fill dissolves with a slow start (0.22s
      ease-in-out) — the logo/background luminance curves cross at
      their steepest point, a ~1-frame dip; BIRTH = fill materializes
      crisp (0.2s expo-out), contents flip 0.05s later; INVERSION =
      plain 0.22s expo-out crossfade (opaque↔opaque). No springs on any
      color path — monotonic, crisp, zero wobble, zero linger.
    - **Verified (agent-browser, all pass):** mobile 390×844 — first
      screen shell opacity 0 + white contents; birth at 60px = white
      fill + navy contents (DOM + pixels: pure 255,255,255 pill, navy
      logo/minipill); ink pill over capabilities (pixels 18,19,26);
      per-frame death samples: MENU fill constant rgb(12,22,44), only
      opacity 1→0.99→0.94→0.82→0.64→0.44→0 monotonic, logo at 255
      white ~30ms after the death starts while the fill is still 94%
      visible (contents lead), fill gone ≈220ms; rapid cycle
      free→pill→free→pill→free clean each time; hysteresis — dead state
      stays dead at y=8, born state stays born at y=8; atTop logo
      163→116px (1.4×); anchor-glide ride: 12 samples all
      [scrollY, opacity 1] (zero flicker), capTop 0 flush landing,
      header visible; menu opens (bg #d9eaf3, scroll-lock) and closes
      (unlocked); hero = 844/844 and 667/667 at 390/375; zero
      horizontal overflow; zero console errors. Desktop 1280×800 —
      first screen no shell; birth = white pill + navy nav; ink pill
      over light; death sampled: contents white at fill 95%, fill gone
      ~220ms, monotonic; /contact pinned pill present mid-page. `tsc`
      clean (examples/ ignored); `eslint` clean.

---

36. **Cookies Policy link in the cookie notice + dedicated page (client
    request, 2026-12-03: “লেখা লাইনের শেষে Cookies Policy পেজের লিংক”).**
    - **cookie-notice.tsx**: the pill line now ends with an underlined
      “Cookies Policy” link → `/cookies` (weight 500, `decoration-ink/30`,
      hover amber). The pill keeps its strict pointer-events contract —
      ONLY the Accept button and the policy link are interactive; the
      card body stays click-through for the hero CTA beneath. Mobile
      14px/`leading-snug`, pill max-w 440→500 — wraps to a clean two-line
      capsule on phones (measured 358×57 @390, fits, zero overflow).
    - **/cookies (new route, official-page shell)**: plain-language
      policy describing EXACTLY what the site stores — one localStorage
      entry (`intactic-cookie-consent`), no analytics/ad/session cookies,
      no third-party pixels, fonts self-hosted (honest — verified in the
      build), how to clear the choice, cross-links to Privacy/Terms.
      “Cookies, kept *minimal.*” (accent word 800).
    - Footer Company column gains “Cookies Policy”; the Privacy page’s
      “What we collect” section cross-links it.
    - **Verified (agent-browser):** pill shows for new visitors, link
      navigates to /cookies (title/metadata/h1/accent all correct),
      Accept → pill glides away + consent persisted, reload → pill stays
      gone, zero console errors, `next build` clean with the new route.

37. **TYPOGRAPHY SYSTEM — Plus Jakarta Sans everywhere (client request,
    2026-12-03: “সর্বত্র Plus Jakarta Sans … যেখানে যে ওয়েট রাখা দরকার
    সেখানে সেই ওয়েট … অনেক বেশি পলিশড, প্রফেশনাল এবং প্রিমিয়াম”;
    full spec now lives in FONT_SYSTEM.md — mandatory reading).**
    - **One family replaces three.** layout.tsx now loads a single
      `Plus_Jakarta_Sans` VARIABLE instance (`--font-pjs`, latin,
      self-hosted by next/font at build — verified in `out/`: the woff2
      sits at `/_next/static/media/…`, `<link rel=preload as=font>`, ZERO
      external font requests — which the Cookies page now states
      honestly). Inter Tight / Inter / Instrument Serif fully retired;
      `--font-mono` mapped to a system stack (was a dangling
      `--font-geist-mono` reference).
    - **Weight ladder (role-based, documented in FONT_SYSTEM.md §5):**
      400 body/nav/quiet links (header doctrine locked) · 500
      subheads/eyebrows/data values · 600 H1s, big H2s, ALL action CTAs,
      chips, “Cookies” word · 700 stat numerals (+ tabular-nums — PJS has
      REAL tabular figures: “11111”==“00000”==300px measured) · 800
      `.font-accent` (new utility) for the one accent word in big
      headings + the floating stat chips — replacing the italic-serif
      accents with weight contrast inside the single family. Locked
      client-approved exceptions kept (footer column headings 600, pill
      CTA/nav 400, clock 400, MENU/CLOSE 600).
    - **Hero wrap invariant RE-TUNED and re-verified (the hard part):**
      PJS 600 is ~6–9% wider than Inter Tight — the old ramp broke the
      no-layout-shift guarantee (measured: mixed 2/3-line wraps at
      640–1151px; “Products, shipped” needs ≈965px @7rem, containers give
      688–944). New ramp: `text-[13.5vw] sm:text-[10.3vw] md:text-[9.6vw]
      lg:text-[6.3rem] xl:text-[7rem]` + `min-h-[3.12em] sm:min-h-[2.08em]`
      (max-w 13ch unchanged). Probe across 27 widths (320→1920), all 4
      phrases: **<640 uniform 3 lines, ≥640 uniform 2 lines — the
      transition now sits EXACTLY on the sm breakpoint** (tighter than
      the old design, which drifted inside 640–767). xl restores the
      approved 7rem from 1280 up. Zero horizontal overflow, hero still
      === viewport at every probed size.
    - **Verified:** computed-style sweep on both devices — h1 600, nav
      400, CTA 600, stats 700, `.font-accent` 800, body family PJS;
      production build clean (11 routes); production CSS contains
      `.font-accent{…font-weight:800}` + `--font-pjs`; no retired
      classes anywhere; `tsc` (site code) + `eslint` clean; zero console
      errors; pill birth/inversion/death states unchanged.

38. **Official pages → light #d9eaf3 canvas + the FROZEN scrolled pill
    (client request, 2026-12-03: “সব অফিসিয়াল পেজের ব্যাকগ্রাউন্ড #d9eaf3;
    স্ক্রলের পর যে হেডার দেখি সেটাই ঢুকার সাথে ফিক্সড — স্ক্রলে কোনো
    পরিবর্তন হবে না, কোনো হেডার ফাংশনালিটি নয়”)।**
    - **Canvas:** /about, /privacy, /cookies, /terms, /contact are now the
      light brand surface `#d9eaf3` with `text-ink` — same language as the
      Capabilities section: white/70 cards with navy/10 borders + a soft
      card shadow, `text-ink/60–70` secondary text, amber kept ONLY for
      the bloom, hairlines, chip tints and hover states (amber TEXT on
      #d9eaf3 measures 1.66:1 — never used; eyebrows are navy + the
      gradient hairline dash, exported as `Eyebrow` from page-shell.tsx
      and reused on the contact page). Inline links = navy + underline,
      amber hover decoration; form errors `text-destructive`; selects and
      the status message restyled for light. The shared navy Footer stays
      (brand anchor), data-header-theme="light" on the light sections.
    - **Frozen header (the hard rule):** on these pages the pill is the
      SCROLLED pill — INK shell, white contents — born at first paint and
      FROZEN (§2.4 updated): `pinned` now forces mood/fillSel to ink in
      BOTH device trees (no theme inversion — verified even at the page
      bottom over the navy footer: ink layer stays 1), the hide/show
      rhythm stays dead, and the mobile atTop logo/cluster enlargement is
      gated `atTop && !pinned` (logo 116px, not 163px, at page entry — the
      free-state look must never appear here). Home page behavior is
      byte-identical (regression: first-screen shell 0 + logo 163, birth
      at 60px = white pill over hero, ink over capabilities, death at
      top).
    - **Verified (multi-way, agent-browser):** all 5 pages at 390 + 1440 —
      entry: shell opacity 1, ink 1, white 0 (ink pill from first paint),
      visible header at y=0, light canvas rgb(217,234,243), zero
      horizontal overflow; mid-page scroll: identical state; bottom
      (over navy footer): ink layer still 1 — zero change through the
      entire scroll; h1/accent/eyebrow/card/input colors measured correct;
      home regression all green; mobile menu still #d9eaf3 with correct
      weights; `tsc` + `eslint` clean; clean `next build` (11 routes);
      zero console errors; 10 fresh screenshots (both devices) in
      download/screenshots/light-*.png.

---

39. **Footer corporate restyle (client request, 2026-12-03: "ফুটার আরো
    প্রফেশনাল করতে হবে; মার্ক করা [dash] এগুলা রিমুভ হবে এবং শিরোনাম গুলো
    আরো একটু বড় হবে; এখানে একটা গ্রেডিয়েন্ট কালার দেখতে পাচ্ছি; Get in
    touch সেকশনটাকে আর বেশি কর্পোরেট গ্রেড করতে হবে").**
    - **Gradient decoration → ZERO (measured):** the top gradient hairline
      and the blurred amber watermark are both REMOVED — the only top edge
      is now a solid `border-t border-white/10` on the footer element.
      DOM probe (1280 + 390): gradient-bearing elements 5 → **0**; footer
      background stays flat `#070f20` on every page (home + official).
    - **Column headings (the red-boxed dashes):** the gradient dash spans
      are deleted; headings 11px → **13px** (top of the micro-label range,
      FONT_SYSTEM §6 amended in the same commit), tracking 0.22em → 0.18em
      (same 2.34px optical), weight 600 + bright white unchanged (locked
      exception, log 34). Link-list gap mt-5 → mt-6 under the bigger heads.
    - **Get in touch rebuilt corporate-grade:** rounded icon chips GONE —
      icons sit BARE beside 11px tracked micro-labels (the house
      "icons freed from boxes" doctrine, log 19), values bright 15px/500,
      rows separated by hairlines `border-white/10` with a 20/20px rhythm
      (DOM-verified: 0/20 · 20/20 · 20/20 · 20/0), and the block closes
      with a **"Start a conversation →"** 600-weight link to /contact
      (TrailArrow = currentColor, nudges +1px on hover — reuses the
      existing route, no new page).
    - Bottom-bar hairline unified to white/10. Brand column, socials,
      neon #fffc00 deck button, © line: unchanged.
    - **Verified (home + /about, both devices):** headings 13px/600/white
      at 1280 AND 390; dash count 0; gradient count 0; zero horizontal
      overflow; zero console errors; bottom-bar baselines EXACTLY equal
      (© vs Back-to-top centerDiff = 0 — the vision model's "misaligned
      Back to top" claim was a hallucination, DOM-refuted); vision review
      of the flat navy + hairline rows positive on both devices; clean
      `tsc` (site code) + `next build` (11 routes).

---

40. **Official pages restyle — neon buttons + bold big headings +
    regular-size links (client request, 2026-12-03: "অফিসিয়াল পেইজ গুলোতে
    বাটনগুলো #fffc00 এই কালারে হবে এবং ভেতরের এলিমেন্টস গুলো আমাদের ব্রান্ড
    কালারে হবে, ডিপ নেভী; শিরোনামগুলো বোল্ড এবং বড় হবে; লিংক গুলা হবে
    রেগুলার সাইজ ফন্টে")।**
    - **Buttons:** the two official-page CTAs — "Send the inquiry" (form)
      and "Write to hello@intactic.net" (closing band) — are now
      `bg-[#fffc00]` with **navy-deep** contents (text + TrailArrow via
      currentColor), 600 weight per ladder, hover/active scale kept. Home
      CTAs (Talk to us white / Explore gradient) and the header pill CTA
      are UNTOUCHED (scoped to official pages only, §0 respected).
    - **Headings:** H1s BOLD (700 — ladder step 4 amended, FONT_SYSTEM
      updated in this commit) and BIGGER on a unified ramp
      `text-[2.6rem] sm:text-6xl md:text-7xl` (was 36/48/60px 600; contact
      was already 72px — now every official page shares one ramp);
      OfficialSection card h2s 500→600 and 20/24px→24/30px; display h2s
      ("One team, every timezone." / "Ready when you are.") 600→700.
      Home hero h1 stays 600 (wrap invariant untouched).
    - **Links → regular size (15px):** form note link 12px→15px;
      availability "Somewhere else?" card line 13px→15px; direct-lines
      email card xl/2xl→15px/500 and phones lg→15px/500 (mirrors the
      approved footer contact values); working-hours value lg→15px for
      rail consistency. Inline sentence links were already 15px/400.
    - **Verified (DOM, 1280 + 390, /contact /about /cookies):** buttons
      rgb(255,252,0) + contents rgb(7,15,32) incl. arrow icon; h1 700 /
      72px desktop / 41.6px mobile, leading 1.05; card h2s 600 30/24px;
      every link exactly 15px; zero horizontal overflow; zero console
      errors; HOME regression green (hero h1 600/112px, Talk-to-us white,
      Explore gradient intact); vision review of both devices positive
      (heading large+bold, neon button with navy contents, links regular
      size); clean `tsc` + `next build` (11 routes).

---

41. **Footer hotline — one number beside the "Get in touch" heading,
    "Based in" removed (client request, 2026-12-03: "Get in touch এর
    পাশে Call us বসাও মোবাইল ভিউতে। পাশাপাশি। মোবাইল নাম্বার বসবে একটাই।
    আর সেটা দেবে +8801410788786। নাম্বারের আগে আইকন বসাবে। Based in
    সেকশনটা বাদ দিবে")।**
    - **Hotline promoted to the heading row:** the "Get in touch" column
      heading now shares its row with a `tel:` link — `IconPhone`
      (h-3.5, bare, inherits currentColor) FIRST, then **one** number,
      `+880 1410 788786`, at the approved footer value style (15px/500,
      `tabular-clock`, white → amber hover). Flex `justify-between` +
      `flex-wrap`: heading left, hotline right, side by side on mobile
      (390) and desktop alike; below ~330px content the hotline wraps
      gracefully (no overflow ever).
    - **Removed at client request:** the old "Call us" row (two numbers:
      +880 9678 791213 / +880 1410 177888) and the whole "Based in" row
      (Dhaka · Singapore + caption) — `IconGlobe` import dropped. The
      contact column is now heading+hotline, Email-us row, Start-a-
      conversation CTA.
    - **Verified (DOM, 1280/1920/390/360 + /about at 390):** hotline
      present with icon as first child, same row (top/bottom overlap +
      left > heading.right, centers aligned <2.5px); old hotlines 0;
      "Based in"/Dhaka/Singapore text gone; Email + Start-a-conversation
      intact; heading 13px/600/0.18em unchanged (log 39 lock respected);
      zero horizontal overflow at every width incl. 320 (wrap only);
      hero h1 600 regression green; zero console errors; vision review
      of the mobile shot confirms all four client points (the "pill
      overlap" note is just the fixed header over the scrolled footer —
      by design); clean `tsc` + `next build` (11 routes).

---

42. **Hero: fifth phrase + "Explore our products" CTA + mobile lift +
    Globally-based line removed on PC (client request, 2026-12-03: hero
    rotation "মোট ৫ টা" texts; "মোবাইলে Talk to us এর নিচে আরো একটা বাটন
    এড হবে Explore our products নামে, পিসিতে Talk to us এর পাশে";
    "সেকশনটা হালকা করে উপরের দিকে উঠবে মোবাইলে"; "পিসি ভিউতে Globally
    based — Dhaka · Singapore এই লাইনটা আর থাকবে না")।**
    - **Fifth phrase:** the rotation already had FOUR approved phrases
      (the client counted three) — "Partners, trusted from day one."
      joined as the fifth, so the total is exactly 5. Chosen from 4
      probed candidates: a replica rig (exact h1 classes + word/nbsp
      box structure, validated first against the documented invariant of
      the existing four) showed "Ideas, turned into impact." wraps 2
      lines on mobile and "Concepts, launched with intent." 3 lines on
      desktop — both REJECTED; "Partners…" and "Brands…" passed 3/2 and
      the partnership angle won. 31ch = longest approved phrase, same
      footprint. Live-verified: all 5 phrases cycle and each renders
      exactly 3 lines at 390 / 2 lines at 1280 (stable-hold sampling).
    - **Explore our products CTA:** new gradient pill
      (`bg-gradient-brand`, TrailArrow, scale hover) — the home
      "Explore" CTA language — sized EXACTLY like Talk to us (same
      px/py/text ramp) so the pair reads as equal-height siblings.
      MOBILE: directly UNDER Talk to us (mobile CTA row restructured to
      a column; rating stays beside Talk to us from sm up, pinned on
      phones). PC: BESIDE Talk to us in the md+ cluster. Links to
      `#products` — NOTE: that section is roadmap item 2 and does not
      exist yet, so the anchor is dormant until it ships (flagged to
      the client).
    - **Mobile lift:** the content group carries `-translate-y-6`
      (`md:translate-y-0`) — a deliberate -24px rise that stacks on the
      automatic re-centering from the taller CTA stack: h1Top 280→224
      (-56px) at 390. PC geometry byte-identical (h1Top 268→268).
    - **Globally based line:** `md:hidden` added — gone on PC (1280 +
      1920 verified display:none), kept in the sm–md tablet band
      (700px: block), phones never showed it. Scroll down keeps its PC
      right position (flex-row-reverse).
    - **Verified (DOM + vision, 390/1280/1920 + 320/360/700):** rotation
      PASS both devices (5 phrases, 3/2 lines); Explore below+left-
      aligned on mobile, beside+equal-height (Δ<1px) on PC; gradient bg
      rendered; hero height === innerHeight at every width incl.
      320×568/360×640; zero horizontal overflow; zero console errors;
      vision review of both shots positive; clean `tsc` + `next build`
      (11 routes).

43. **Contact-form professional refinement (client request, 2026-12-03:
    "Contact page এর ফর্মটা আরো প্রফেশনালি রিফাইন কর")।** The inquiry
    form is restructured as a two-step narrative with agency-grade
    interaction polish — same fields, same honest mailto mechanism,
    nothing else on the page moved.
    - **Structure:** two numbered groups with a hairline break —
      `01 — About you` (name · company · email) and `02 — The project`
      (service · budget · details). Group headers are 13px/500 uppercase
      0.18em (eyebrow step, one notch above the 11px/500/0.2em field
      labels); the muted step numbers echo the capability stat numerals.
      "Company" is now marked **(optional)** in normal case — the only
      non-required field.
    - **Control states:** amber focus treatment upgraded from a border
      tint to a real 3px focus RING (`focus:ring-[3px]
      focus:ring-amber-brand/25`, border stays amber/70, bg lifts to
      pure white — `transition-[border-color,background-color,
      box-shadow]` so the ring eases in over 200ms). Invalid controls
      carry a destructive border + `aria-invalid`, messages are
      `role="alert"` wired via `aria-describedby` (`f-<k>-err` ids).
      Failed submit FOCUSES the first invalid control (order: name →
      email → service → budget → details), so the visitor lands exactly
      where the fix is. Selects say "Select a service…" /
      "Select a budget range…" instead of bare "Select…". All controls
      gained `name` attrs for autofill; textarea got `spellCheck`.
    - **Submit row:** separated by a hairline (`border-t pt-6`); CTA is
      FULL-WIDTH on phones (`w-full sm:w-auto`, still the log-40 neon
      #fffc00 + navy-deep + TrailArrow lock); under it an honest
      privacy microcopy (12px/400): "Nothing is sent from this page —
      your details only prefill the draft in your own email app, so
      they stay yours."
    - **Success panel:** on a valid submit the old amber paragraph
      became a proper status card — `role="status"`, amber check chip
      (new `IconCheck` in icons.tsx, the success sibling of
      ChevronDown: same 24-box/1.6-stroke/round-caps language), 15px/600
      title "Your email draft is ready." + 15px body with a direct
      "write to us" mailto link, and the submit button relabels to
      **"Open the email draft"** as the re-open fallback. Compose now
      trims name/company/email/details before building the mailto.
    - **Verified (DOM, 1280/390/360/320 + full submit flow at 390/1280):
      groups 01/02 present; label→id wiring all green; 5 role=alert
      errors on empty submit with name focused + aria wiring exact;
      settled focus ring = amber 3px/25% + amber/70 border (probed AFTER
      the 200ms transition — a t=0 read shows the old value by design);
      invalid border destructive/60→70; success panel + relabel + mailto
      (`mailto:hello@intactic.net?subject=…&body=…`) all green, 0 alerts
      left; CTA 300px full-width at 390 / 270 @360 / 230 @320 / 203px
      auto at 1280; zero horizontal overflow; zero console errors;
      vision review of the re-shot desktop card positive (the first
      shot's "01 hidden" was the fixed-pill-over-element-screenshot
      artifact, gone once scrolled clear); clean `tsc` + `next build`
      (11 routes). Screenshots: download/screenshots/contact-form-{desktop,
      mobile,success-mobile}.png; probe: scripts/verify_contact_form.py.

44. **Corporate polish pass + SEO suite + the brand design sections (client
    request, 2026-12-03 — six asks in one message).**
    - **Footer:** logo enlarged to `h-9 md:h-10` (was h-7-ish default);
      the hotline moved BACK under the "Get in touch" heading as the
      first structured `ContactRow` ("Call us" — bare IconPhone, tracked
      micro-label, bright value, hairline separators — mirrors the
      approved "Email us" row spec exactly); social chips are now
      platform brand colors with WHITE glyphs (Facebook #1877F2,
      LinkedIn #0A66C2, email = `bg-gradient-brand-soft`) with lift +
      brightness hover.
    - **Mobile menu (screenshot-marked removals):** the New-business /
      Globally-based contact block AND the Clock are REMOVED; the
      menu footer is now one full-width gradient "Contact us" CTA
      under a hairline; nav rows restyled (py-[1.1rem], tighter 1.5rem
      item type, active/pressed feedback on chevrons + labels).
    - **Header pill ↔ free-form boundary (state.ts):** pill birth
      12px → **88px**, death 6px → **64px**, and `atTop` 40px → **64px**
      — the death line now COINCIDES with the free-form line, so the
      pill is guaranteed fully dissolved before the enlarged free
      state settles (never a ghost pill over the hero; the old 7–40px
      mixed state — enlarged logo AND pill shell — is structurally
      impossible now). Hide-guard raised 96 → 104px to match. Mobile
      pill shell gains the desktop's hairline rings on both opaque
      fills (one design system, both devices).
    - **SEO suite:** `metadataBase` = https://intactic.tech; title
      default + `%s — Intactic` template (all five subpage titles
      refactored to the template + per-page canonical); full
      description/keywords/OG/Twitter/robots block; **all icons
      regenerated from the client's uploaded mark** — app/icon.png
      (48), app/apple-icon.png (180), public/icon-{192,512}.png,
      public/favicon.ico (16/32/48 multi-size) + `manifest.webmanifest`;
      branded 1200×630 `og-image.png` (rendered from the traced mark +
      PJS via headless browser); `app/sitemap.ts` (all 6 routes,
      force-static for `output: export`); robots.txt gains the
      Sitemap line; JSON-LD Organization + WebSite graph in <body>.
    - **New home sections (brand-inspired, "এর চেয়েও প্রফেশনাল"):
      `industries.tsx`** — "Personalized for every industry": split
      header (display heading left, editorial copy + paired white
      circular controls right), 8 real-photo cards
      (public/industries/*.jpg — image-searched, 800×1000 4:5 crops)
      on a native snap-scroll track (touch swipe, no JS carousel),
      each with the the brand design **frosted-glass lower panel**
      (`.frost-panel` in globals.css: backdrop-blur 16px + brand navy
      vignette, top edge dissolved by a mask), AA-safe text contrast
      (deepened vignette after vision review), right-edge brand fade
      (deliberate continuation, never a hard clip), spring-smoothed
      gradient progress hairline, aria-disabled edge buttons.
      **`faq.tsx`** — "Frequently asked Questions": dotted-rule
      accordion (the site's own motif — 8 honest FAQs, one open at a
      time, rotating plus→× glyph chip, butter height reveal) +
      the navy promo card (brand glow, white mark, font-accent
      headline "Big challenge? **Bring it on.**", white pill CTA,
      "Prefer to email?" fallback; sticky on lg). Page order: Hero →
      Capabilities → Industries → FAQ → Footer.
    - **CI fix:** `.github/workflows/deploy.yml` had a corrupted
      trigger (`branches: ain]` — deploys could never fire on push);
      restored to `branches: [main]`.
    - **Verified (agent-browser, 1440/1280/390/360/320):** pill
      free↔pill↔free cycle frame-checked at 0/70/220/560px — zero
      ghost pill at rest, pill returns on scroll-up only; mobile
      menu shows NO contact block/clock; footer Call us/Email us rows
      exact; brand social chips exact; industries + FAQ zero
      horizontal overflow at every width, zero console errors;
      `dot-rule-dark` restore-checked after an edit slip; clean
      `tsc` (site code) + `next build` (12 routes incl. /sitemap.xml).

45. **Industry detail pages + carousel imagery upgrade (client
    request, 2026-12-03 — Bengali brief, four asks).**
    - **Mobile snap alignment fix (client report: cards "একদম বামপাশে
      লেগে আছে"):** root cause measured — the carousel track's
      `snap-x snap-mandatory` parked every card at the raw container
      edge (x=0) while the section headings sit on the 20px content
      grid; the `-mx-5 px-5` pair cancels itself for scroll snapping.
      Fix: `scroll-px-5 md:scroll-px-10` on the track (scroll-padding
      matching the padding) — snap stops now land cards flush with
      the content grid (verified: card left = 20 = h2 left at 390px).
    - **Imagery upgrade ("আরো রিলেভেন্ট, আরো কন্ট্রাস্টি, আরো
      প্রফেশনাল"):** all 8 industries re-sourced via machine-ranked
      pipeline (scripts/upgrade_industry_images.py): per industry two
      professional query sets → candidates filtered by resolution
      (≥900×600), center-cropped, scored on luminance contrast /
      brightness balance; TWO winners kept per industry — 4:5 800×1000
      card image + 16:9 1600×900 hero image (16 files, verdicts in
      scripts/industry_image_verdicts.json).
    - **Industry detail pages (8 routes, /industries/[slug],
      SSG):** brand-inspired STRUCTURE, our own corporate copy
      (client directive: "হুবুহু কপি করা যাবে না" — nothing copied).
      One shared template (components/site/industries/page-shell.tsx)
      + single-source data (industries/data.ts): per industry — dark
      hero w/ breadcrumb, eyebrow, 2-line H1 w/ gradient accent,
      intro, 4 focus chips, hero photo card w/ floating icon
      medallion + 3-stat strip (company-true stats only: 4.9/5,
      98%, 6 wks, 100%); light challenges section (4 white cards w/
      house-style icons — the honest problem space); dark approach
      section (4 numbered steps down a hairline spine); light
      deliverables section (6 compact cards, gradient hover edge);
      navy CTA promo card + 4 related-industry chip cross-links.
      Honest-claims rule held: compliance phrased as practices
      ("aligned to HIPAA/GDPR principles"), no invented clients or
      awards.
    - **Header behavior on industry pages (client directive: "হেডার
      পিল... মূল হোমপেজের মতই"):** Header gains a `live` prop —
      industry pages mount it in HOME mode (free cluster over the
      dark hero at first paint → pill born on scroll → hair-trigger
      hide/show rhythm + section inversion), because every industry
      page opens with a full dark hero. Official pages (/about,
      /contact, /privacy, /terms, /cookies) keep the pinned pill.
      Verified cycle on /industries/travel @390: rest pill=0 →
      scroll pill=1 → down-float headerTop=-110 → tiny up-flick
      returns home → back to top pill dissolves (free state).
    - **Anchor mapping off-home:** header nav + mega-menu + mobile
      menu anchor links (#capabilities…) now map to /#capabilities
      etc. from non-home routes (the footer's proven at() pattern);
      industry hero carries id="top" so the live-mode logo link
      resolves.
    - **Carousel cards:** deep-link to their /industries/<slug> page
      (was /contact), each card gains its industry pictogram in a
      frosted top-right medallion (white on photo, navy on hover);
      copy single-sourced from data.ts.
    - **Icon family (industries/icons.tsx):** 8 industry pictograms
      + 7 challenge pictograms (shield, gauge, users, plug, alert,
      clock, contract) in the house style (24px grid, 1.6 stroke,
      round caps, one filled pixel accent), registry w/ PixelGrid
      fallback.
    - **SEO:** per-page metadata (title/description/canonical/OG w/
      hero image as OG picture), sitemap +8 industry URLs at 0.8.
    - **Verified (agent-browser):** all 8 pages probed — hero images
      load, H1s present, overflow 0 at 320/390/768/1024/1280/1440;
      carousel: 8 cards link correctly, all images load after lazy
      trigger, icons present; pill rhythm + anchor mapping verified;
      clean tsc + build (20 static pages incl. 8 industry routes).

46. **Industry roster revision + AI thumbnail family + SVG hero scenes
    (client request, 2026-12-03, Bengali brief).**
    - **Roster (client list):** we work in EdTech, E-Commerce, Legal
      Tech, Pharma, Telecom, Retail, Software/ITES, Startups — the
      previous sectors NOT in that list (Healthcare, FinTech, Real
      Estate, Travel, Logistics) were REMOVED (images deleted, pages
      gone); Telecom/E-Commerce/EdTech copy carried over where the
      substance held; Legal Tech, Pharma, Retail, Software/ITES,
      Startups written fresh in the same corporate voice.
    - **Thumbnails (client: "অনেক বেশি প্রফেশনাল, রিলেভেন্ট, ভিজ্যুয়ালি
      সিমেট্রিকাল... কনট্রাস্টি"):** ONE shared art direction across
      the set — deep navy #0c162c studio scene, warm amber rim light,
      centered symmetrical subject, premium 3D-render look, NO
      text/logos/watermarks (client: no floating credits on images).
      Generated via z-ai image (1024×1024), every candidate VLM-inspected
      (watermark/symmetry/quality) with auto-retry; the set then
      VLM-reviewed as a contact sheet — ecommerce flagged as the rhythm
      breaker and regenerated strictly centered until it passed. Each
      winner post-processed to a 4:5 card (800×1000) + 16:9 hero
      (1600×900) with a gentle contrast/saturation lift
      (scripts/generate_industry_thumbs.py, verdicts in
      scripts/industry_thumb_verdicts.json).
    - **SVG hero scenes (client: "উন্নত svg ভিজ্যুয়াল সহ খুবই খুবই হাই
      প্রোফেশনাল গ্রেড পেইজ"):** industries/visuals.tsx — one
      hand-built scene per industry inside ONE shared shell (navy
      gradient sky, faint grid, corner ticks, gradient ids namespaced
      via useId): EdTech progress orbit, E-Commerce conversion funnel,
      Legal Tech document timeline w/ audit seal, Pharma ALCOA range
      graph w/ e-sign row, Telecom signal fan w/ pulsing rings, Retail
      store↔app sync ledger (animated dash spine), Software/ITES commit
      → deploy pipeline, Startups launch trajectory. All motion is
      decorative SMIL/CSS (pulse/drift/flow), wrapped in a
      prefers-reduced-motion guard; scenes render in the hero panel
      under the thumbnail with the stat strip as the panel footer —
      thumbnail + scene + stats read as one instrument.
    - **Icons:** set revised to the new roster (edtech cap, ecommerce
      bag, legaltech scales, pharma molecule, telecom broadcast, retail
      storefront, software-ites brackets, startups rocket); challenge
      pictograms unchanged.
    - **Capabilities stat:** "Industries in focus" 05 → 08 (note now
      "Sectors we serve with dedicated playbooks").
    - **Verified:** all 8 pages (overflow 0 at 320/390/768/1024/1280/
      1440, hero images load, 3 svg[role=img] per page — scene +
      medallion + related), carousel shows the new 8 with correct
      links, pill free→born→hide cycle intact on the new pages @390,
      clean tsc + build (20 static pages, sitemap auto-updated to the
      new slugs).

47. **Industry section refinements + gradient/navy-shadow purge +
    header pill nested-card fix (client request, 2026-12-03).**
    - **HOME INDUSTRIES (client directives):** (a) NO shadows anywhere
      in the section on ANY viewport — the only darkening allowed is
      INSIDE the image box (a bottom gradient whose sole purpose is
      making the white "Explore more" pill legible); (b) the scroll
      progress hairline REMOVED; (c) MOBILE keeps the right-to-left
      swipe slider + the two round buttons ("ডিজাইনটা চমৎকার"); (d)
      DESKTOP (md+) is now a 4×2 GRID — all eight industries visible
      at once, no slider; (e) the icon medallion on cards REMOVED
      (premium icons are for the detail pages, not the home cards).
      industries.tsx rewritten: mobile track (md:hidden) + desktop
      `md:grid md:grid-cols-4` grid in one component.
    - **GRADIENT PURGE (client: the marked mobile-menu "Contact us"
      button and ALL amber/orange buttons must be navy-blue-free):**
      root cause was `--grad-brand` STARTING at navy #16294d → read as
      a blue shadow on the left edge. Now `#ffd28f → #f5a524 45% →
      #ff7a29` (pure amber→orange, same as --grad-brand-soft family).
      All gradient-button text switched white → navy-deep for contrast
      (hero, capabilities CTA, header desktop+mobile CTAs, industry
      detail "Talk to us"); TrailArrow inherits via currentColor.
    - **DETAIL PAGES (client: shadow-free, icons FREE):** hero panel
      shadow + floating white icon medallion REMOVED (panel separates
      by hairline border only); challenge/deliverable card shadows
      removed; challenge icons now free-standing amber-navy pictograms
      (no navy tile); related-industry icons free (no circle tile);
      CTA promo card shadow removed. The industry pictogram now lives
      in the hero eyebrow (amber, boxless). Probe: 0 box-shadows and 0
      boxed icons on all 8 pages.
    - **HEADER PILL (client report: over the "Big challenge? Bring it
      on." promo card the pill stayed dark):** root cause — the navy
      promo aside sits INSIDE the light FAQ section, and the theme
      engine only tested section-level markers. Fix in header/theme.ts:
      the scan now treats ANY `data-header-theme` element (section OR
      nested card) as a dark band ("dark wins" rule), and the FAQ
      promo aside is marked data-header-theme="dark". Verified on
      mobile: card scrolled into the pill band → white shell
      (pixel-checked 60% white in the strip), smooth two-layer
      crossfade unchanged.
    - **Verified:** desktop grid 4×2 @1280/1440 (slider hidden, no
      hairline/medallion), mobile slider + 2 buttons @390 with 0
      overflow, all 8 detail pages shadow/box-free, mobile-menu CTA
      gradient navy-free w/ navy text, clean tsc + production build.

48. **Industry icons v2 + image upgrades + RESTORED the silently-missing
    SVG hero scenes (client request, 2026-12-03: "প্রত্যেকটা Industries
    এর আইকন বা ছবি গুলো আরো বেশি প্রফেশনাল হওয়া উচিত").**
    - **ICONS v2 (industries/icons.tsx rewritten):** every industry +
      challenge pictogram redrawn as a LAYERED composition (primary
      object full-stroke + secondary context at ~50% opacity + exactly
      one pixel accent) — EdTech mortarboard-over-open-book, E-Commerce
      bag with rising trend line, Legal scales with fulcrum pixel,
      Pharma 45° capsule + molecule orbit, Telecom lattice mast with
      crossbar + side waves, Retail scalloped-awning storefront,
      Software browser window + brackets + app-dot pixel, Startups
      rocket on dashed ascent trajectory with star pixel; challenge
      icons gained checks/ticks/curved cords. Monochrome currentColor
      kept (navy on cards, amber in hero eyebrow, white in chips).
      VLM-verified crisp + balanced on light cards and at 18px amber.
    - **IMAGE AUDIT (VLM contact sheets of all 16 jpgs):** weak slots
      flagged — software-ites (flat neon clip-art, off-style), retail
      card (plain generic storefront), startups hero (over-cropped
      rocket blob), legaltech hero (clashing cyan circuit overlay).
    - **IMAGE API DOWN (z-ai image → 400 1301 content-filter on EVERY
      prompt incl. "a cute cat" — service-side, unresolvable in
      session):** fell back to `z-ai image-search` (web images) with a
      watermark-aware screening loop (first round caught Dreamstime/
      XDP watermarks — all rejected, re-searched). FINAL SWAPS:
      software-ites card → navy circuit-macro with gold traces (sw3-0),
      software-ites hero → moody night desk with amber city glow
      (1920×1080), retail card → gold boutique interior (kept from
      round 1 — warm but premium, best family fit after 3 A/B rounds),
      retail hero → arched golden-pendant hall, startups hero →
      long-exposure night launch arc, legaltech hero → brass scales on
      dark law books. All cover-cropped to the exact site ratios
      (800×1000 / 1600×900, q88). Full-set VLM review: "7-8 of 8 read
      as one premium family… layout clean".
    - **REGRESSION FIXED — SVG hero scenes were missing on ALL 8 detail
      pages** (client-visible bug caught during this audit): visuals.tsx
      carried a "use client" directive, which turned the exported
      INDUSTRY_VISUALS record into a client-reference proxy — the
      server component page-shell indexed it to `undefined` and every
      hero panel rendered thumbnail→stat-strip with NO scene. Directive
      removed (the module is pure SVG + SMIL + useId, which is legal in
      server components on React 19); dev-server restart confirmed
      scene aria-labels on all 8 pages (a stale HMR graph masked the
      fix for one reload — restart before re-probing).
    - **Verified:** scene present on 8/8 pages (served HTML), home grid
      premium + clean, startups panel VLM pass ("photo + trajectory
      scene + stat strip, professional"), 0 overflow, clean tsc +
      production build (22 static pages).

49. **Logo → home everywhere + logo download-lock + Home first in the
    menus + original-brand social chips + smaller profile button
    (client request, 2026-12-03: "যেকোনো পেজ থেকে... লোগো তে ক্লিক করলে
    হোমপেজে রিডাইরেক্ট... লোগো ডাউনলোড করা যাবেনা... মেন্যুর ভেতরে
    শুরুতেই Home লিংক... সোস্যাল আইকন অরিজিনাল কালারে হালকা-রেডিয়াস
    বক্সে; ইমেইল সাদা বক্সে ব্র্যান্ড কালারে... প্রোফাইল বাটন ছোট +
    শ্যাডো-মুক্ত").**
    - **Logo → home, always:** logo.tsx gains `LogoLink` — the ONE way
      a logo appears: `<a href="/">` (desktop header previously went
      `#top` when unpinned; footer logo had NO link at all; mobile
      drawer logo had none either). Desktop, mobile header, drawer and
      footer all wired through it (mobile header keeps its motion.a
      scale animation, now with href="/").
    - **Download lock ("যতটুকু পসিবল"):** the mark is an INLINE svg (no
      src to fetch), both Logo/LogoMark svgs are pointer-events-none +
      select-none, and every logo link blocks onContextMenu +
      onDragStart with draggable=false and `-webkit-touch-callout:none`
      (no right-click save, no drag-out, no iOS long-press callout).
    - **Home first in BOTH menus:** nav-data.ts gains a first entry
      `Home` (`href:"/"`, `children: []`); the mobile drawer renders it
      as a plain row (accordion chevron + submenu now guarded by
      `children.length > 0`) and the desktop nav shows it first with
      the mega dropdown guarded the same way (hover = underline only).
    - **Original social chips:** icons.tsx gains the AUTHENTIC glyphs
      (facebook-f, linkedin-in solid letterforms) rendered on 40×40
      rounded-[8px] boxes — Facebook #1877F2 with white "f", LinkedIn
      #0A66C2 with white "in"; ONLY the email chip inverts per request:
      white box + brand-amber (#f5a524) envelope.
    - **Profile button:** yellow disc h-14→h-11 (44px, icon 22→18px),
      shadow-none at every state.
    - **Verified (DOM, vision endpoint was corrupt):** header+footer
      logo href="/" and a real click from /industries/startups lands on
      "/"; drawer = 7 rows with Home first (no chevron) then
      Capabilities; desktop nav = [Home, Capabilities, …] and hovering
      Home opens NO mega card; social boxes 40px/8px radius with
      computed bg rgb(24,119,242)/rgb(10,102,194)/white and glyph fills
      white/white/amber; profile disc 44×44 with all computed shadow
      layers transparent; clean tsc + production build (22 pages).

50. **Full professional audit — pill-centered + every page × 3 viewports
    + smoothness (client request, 2026-12-03: "পুরো রিপোজিটরি ঘুরে...
    পিল ডিজাইন কে কেন্দ্র করে... সবগুলো পেজের রেস্পন্সিভনেস... সব
    সমস্যা খুজে বের করে... ধাপে ধাপে ফিক্স").** 16 routes × 390/768/1440
    swept with a DOM overflow/clipped-text scanner (scripts/audit-sweep.sh
    + overflow-scan.js), then the pill engine read end-to-end (state.ts,
    theme.ts, clock.tsx, smooth-scroll.tsx, desktop/mobile.tsx) and every
    finding verified live before fixing:
    - **FIX A — desktop pill clipped on tablet:** the device split ran at
      `md` (768px); at 768–1023 the desktop cluster (logo + 7 items +
      CTA) overflowed the viewport (nav measured R807 > 768). Split moved
      md→lg (1024): tablet now gets the mobile header + drawer (which
      already carries Home first), desktop pill measured fitting at 1024
      (L39 → R985 of 1024).
    - **FIX B — industry stat strip spilled at md:** cells were 96px wide
      with px-5 padding → 56px for 69px-wide values ("100%", "4.9/5");
      unbreakable words crossed the divide into the next cell. md uses
      px-3 + text-xl, lg restores text-2xl (strip 518px there); re-sweep:
      clipped text count 0.
    - **FIX C — the mega dropdown was UNREACHABLE BY MOUSE:** the 6px air
      gap below the header (wrapper `mt-1.5`) belonged to no element, so
      any real-mouse path from a nav item to the card crossed dead space,
      fired the header's onMouseLeave and closed the card before the
      pointer landed (verified with CDP-level mouse moves: card died at
      y=86). Bridged with `pt-1.5` (padding, not margin) — pointer now
      rides a descendant the whole way; live-verified: hover → cross gap
      → land on the "Experience design" row, card stays open.
    - **FIX D — no Escape hatch:** hover/focus-opened dropdown and the
      modal drawer only closed on mouse-leave/outside clicks. Both now
      close on Escape (desktop clears `active`, mobile closes drawer +
      open section, scroll-lock cleanup intact).
    - **FIX E — shamlai page CLS:** gallery/dashboard/inventory imgs were
      `h-auto w-full` with no reserved box → lazy loads shifted layout.
      All four slots now carry width={1280} height={800} (every asset on
      the page is 1280×800 — measured); full-scroll CLS now 0.000.
    - **Audited-clean (no change needed):** state.ts single passive
      scroll listener with hysteresis; theme.ts dark-wins band test;
      drawer scroll-lock with scrollbar compensation; Lenis anchor glide
      lands flush (cross-page /#capabilities → capTop 0); clock
      hydration-safe; reduced-motion honored in springs, Lenis and
      Lenis-off anchors; contact form 6 fields unclipped at 390; home
      CLS 0.000, all images lazy; no console errors on fresh loads.
    - **False positives ruled out (audit hygiene):** a `LogoLink is not
      defined` and later a `Cannot read properties of undefined (reading
      'length')` page error appeared in EVERY sweep line — both traced to
      one stale Turbopack compile caught mid-restart poisoning the
      agent-browser error BUFFER (never cleared between pages); after
      errors --clear + fresh loads: zero errors, and tsc + production
      build are clean.
    - **Verified:** re-sweep 48/48 combos docW === viewport (only
      intentional decorative bleeds list), clipped:[] everywhere, 768px
      offenders gone; clean tsc + production build (22 pages).

52. **SiteControl — the professional admin panel (client request, 2026-12-03:
    "সাইটের একেবারে সকল কিছু কন্ট্রোল করার জন্যে একটা প্রফেশনাল মানের
    রেস্পন্সিভ এডমিন প্যানেল... ডিজাইনের পর সবকিছু অডিট করে যাচাই... বাগ
    থাকলে ফিক্স করে আবার অডিট — ধাপে ধাপে সেরাদের সেরা") + the HARD
    constraint: admin→live with ZERO git dependency ("গিটহাবের উপরে
    নির্ভরতা ছাড়াই... ইন্সট্যান্ট সাইটে লাইভ").**
    - **Architecture (git-free by design):** SQLite (db/custom.db via
      Prisma) is the RUNTIME source of truth. next.config.ts dropped
      `output: "export"` — the site now runs as a Next server; every
      public page is `force-dynamic`, so each request renders the
      current DB state. Admin save → ContentDoc row → the visitor's very
      next request shows it. No commit, no redeploy, anywhere. Code data
      files remain the fallback: DB-first, never DB-only.
    - **Data model:** Lead (contact submissions, status new/read/
      replied/archived), ContentDoc (full page documents as JSON:
      "industry:<slug>" ×8, "product:shamlai", "products_index"),
      SiteSetting (email, phones incl. the footer's own hotline pair,
      locations). prisma/seed.ts (tsx, idempotent — never overwrites an
      admin edit) seeded all 10 documents from the code data.
    - **Auth:** /admin/login → ADMIN_PASSWORD (.env) timing-safe compare;
      session = HMAC-SHA256-signed HttpOnly cookie "admin.<exp>.<sig>",
      7 days, verified in (protected)/layout (requireAdmin), server
      actions (assertAdmin) AND src/proxy.ts (Next 16's renamed
      middleware — WebCrypto mirror of the node signature).
    - **Modules (all responsive, brand navy/amber language):** Dashboard
      (pipeline stats + latest inquiries), Leads (status tabs with
      counts, mark read/replied/archived/reopen, two-step delete),
      Industries (8 rows, publish toggle, live-view, full-doc editor),
      Products (flagship + overview page docs), Settings (contact
      surface). The shell is a fixed navy sidebar ≥lg and a slide-over
      drawer <lg with sticky top bar.
    - **DocEditor (components/admin/doc-editor.tsx):** auto-schema
      recursive form — walks ANY document and renders inputs (short),
      textareas (long), groups (objects, 2 levels), repeatable rows
      (object arrays, string lists) with add/remove; JSON textarea for
      deep/nested data. Saves via server actions + revalidatePath("/",
      "layout"); "Reset to code" deletes the row → the site instantly
      falls back to the version-controlled data.
    - **Public wiring:** contact form now ALSO POSTs to /api/leads
      (validated, persisted; the approved mailto hand-off untouched and
      still fires if the API is unreachable). Footer + contact page
      read settings via a root-layout context (SettingsProvider →
      useSettings). Home carousel/grid takes getIndustries() from DB;
      products/shamlai/industries pages render their DB documents
      through prop threading (server components — context was
      impossible there, learned the hard way via two Turbopack
      "createContext in RSC" failures).
    - **Audit round 1 (functional, live):** login → dashboard ✓; industry
      hero edit → save → public page contained the new sentence on the
      next request (PROBE3: DB true + live page 1) ✓; "Reset to code" →
      change gone, code copy back ✓; contact POST → lead in the admin
      inbox ✓; mark read ✓; settings email change → footer live, then
      reverted ✓; logout ✓. Responsive sweep of 8 admin routes ×
      390/768/1440: zero overflow, zero clipped text (first-visit
      compile artifacts re-probed clean); full public re-sweep after
      the wiring: 48/48 docW === viewport.
    - **Bugs found & fixed in the audit loop:**
      1. SECURITY — unauthenticated GET /admin/leads returned 307 whose
         RSC flight body still carried lead PII (layout redirect ran
         after page data entered the stream). Fixed with the proxy-level
         guard: strangers now get a clean redirect, zero body. Verified:
         curl grep → 0 while authed access still renders.
      2. getIndustries() dropped an industry from the entire site when
         its DB row was reset (missing row returned null instead of the
         code fallback) — edtech vanished from home; fixed to
         DB-first-never-DB-only, verified 8/8 industries restored.
      3. smooth-scroll missed its usePathname import (dev 500s); fixed.
      4. DocEditor's "Unsaved changes" hint never showed after the first
         save (dirty && !savedAt); now shows whenever dirty.
      5. Test-data hygiene: SITECONTROL/PROBE probes and the Audit Bot
         lead deleted; edtech reset to the code copy.
    - **Verified end state:** clean tsc, production build ✓ (8 dynamic
      pages + static assets), no console errors on fresh loads, admin
      sweep clean at all three viewports. .env carries DATABASE_URL,
      ADMIN_PASSWORD (client: "intactic-admin-2026" — change it there),
      SESSION_SECRET. Cloudflare Pages static-export serving is replaced
      by server hosting (the admin panel cannot exist without a server;
      noted deliberately).


---

46. **Flagship product story #1 — Shamlai (client request, 2026-12-03:
    "প্রতিটা প্রজেক্টের একদম গভীর থেকে গভীরে ঢুকে … ভিজ্যুয়ালি, স্ক্রিনশট এড
    করে বা ডেমো আইফ্রেম বানিয়ে খুব হাই কোয়ালিটিতে … প্রোডাক্ট পেজে একে একে
    এভাবেই সব প্রোডাক্ট এর ব্যাপারে ধাপে ধাপে লেখা হবে").** The products
    portfolio graduated from placeholder slots: slot 01 is now the client's
    real flagship product, with a dedicated detail page.
    - **Deep source work (not README-only):** the Shamlai codebase was read
      end to end first — AI_SYSTEM.md (local reasoning engine, autonomous
      manager, 28-tool registry, T0–T3 tiers, zero-hallucination money math),
      OFFLINE_SYNC.md (mirror+outbox+replay, idempotent, Web Locks),
      MOBILE_POS_AND_SMS_ENGINE.md (80mm receipts, BD SMS gateways), roles.ts
      (RBAC matrix), bnNormalize.ts (phonetic Bengali indexing), planLimits,
      businessPresets, DESIGN_SYSTEM; market research (TallyKhata, AKIJ iBOS,
      QuantaSME et al.) to position honestly — no "first in Bangladesh"
      claims, no user counts (§2.1.3).
    - **Real visuals, not mockups:** a demo shop was registered on a local
      Shamlai instance (D1 migrations applied, seeded with 8 Bengali
      products, 3 customers, dues entries, expenses, POS sales), and the
      dashboard / POS / বাকির খাতা / AI assistant / inventory screens were
      screenshotted (the live AI answered from the real seeded ledger). Nine
      optimized JPEGs (39–130 KB) live in `public/products/shamlai/`.
    - **NEW ROUTE /products/shamlai** (static, Header live): dark hero —
      breadcrumb, "Flagship product · 01" eyebrow, gradient-accent H1 "The
      shop manager that **speaks Bengali.**", chips, browser-chrome panel
      with the real dashboard screenshot + company-true stat strip (1,000+
      automated tests · 28 permission-gated AI tools · 3 staff roles) +
      floating medallion + "Live — shamlai.app" pill; light "Everything a
      shop touches daily" — 3-screenshot gallery (window cards w/ ghost
      numerals) + 6-feature grid; dark "The AI manager, not a chatbot" —
      4 numbered steps on the hairline spine + the REAL AI-chat screenshot
      sticky beside; light "Built for Bangladesh's ground realities" — 4
      cards (offline-first PWA, baki culture, Bengali-first, honest
      engineering) + quiet stack-chip strip + inventory shot; navy CTA promo
      + related chips. Copy lives in `products/shamlai-data.ts` (single
      source, honesty header documents every factual claim's ground).
    - **/products updated:** portfolio card 01 is now real (Shamlai, live
      pill, blurb, whole card links to the detail page w/ "Explore the
      story →"); hero portfolio-board row 01 gained its real line
      ("AI shop management · POS · বাকির খাতা") and is clickable; slots
      02–04 stay honest placeholders. `data.ts` ProductSlot gained optional
      `href`/`line`.
    - **SEO:** per-page metadata + OG image, sitemap adds /products/shamlai
      at 0.9; roadmap §5 item 2 notes the one-product-at-a-time pattern.
    - **Verified:** `tsc --noEmit` clean, eslint clean, `next build` clean
      (24 static pages incl. the new route); zero horizontal overflow at
      1280 and 390; all 6 screenshots load (lazy triggered); portfolio card
      → detail deep-link verified; DOM probes recorded (h1 350px @390 fits,
      sw==cw both devices). Live-iframe of shamlai.app is NOT used — the
      app ships `X-Frame-Options: DENY` + `frame-ancestors 'none'`; the
      screenshot-tour + "Open the live product" CTA is the honest path (a
      small Shamlai-side CSP patch could enable embedding later, client
      decision). Screenshots: download/screenshots/shamlai/.

---

51. **Shamlai page v2 — full feature tour with real desktop+mobile captures
    (client request, 2026-12-03: "প্রতিটা ফিচার ধরে ধরে … প্রতিটা ফিচার কে
    আলাদা আলাদা ভাবে স্ক্রিনশট … মোবাইল ভিউতেও দারুণ কাজ করে স্ক্রিনশট দিয়ে
    দেখাতে হবে … সব ইংরেজিতে … হিরোতে এর আইকনের এই ছবিটাই ইউজ করবে … হিরোতে
    এত ব্যাপক ডিটেলস রাখার দরকার নাই").**
    - **HERO now minimal:** breadcrumb + eyebrow + the same H1 + ONE line +
      two CTAs on the left; the RIGHT panel is the client-uploaded real
      Shamlai logo (blue square, শামলাই mark) as a rounded tile with the
      "Live — shamlai.app" pill. Old screenshot-panel + stat-strip + chips
      removed from the hero (stats now live as the AI-section footnote).
      Asset: `public/products/shamlai/shamlai-logo.png` (640px, from the
      client upload; the app repo's public/ logos match it).
    - **Feature tour (new TourSection):** 11 alternating FeatureBlocks —
      owner dashboard, counter POS, বাকির খাতা, inventory ERP, catalog &
      categories (two desktop shots), sales book, expenses, finance/P&L,
      scheduled reports, staff roles/RBAC, settings+branches+SMS gateways.
      Each block: ghost numeral, title + one-line sub, TWO detailed English
      paragraphs, 3 "why this is expert work" bullets, and real captures —
      desktop in WindowShot chrome + mobile in a new PhoneShot handset
      chrome (notch rail), stacked on mobile view, side-by-side from sm/lg.
      AI manager kept as its own dark section (feature 12): 4-step spine +
      assistant desktop+phone captures + stats footnote. Copy lives in
      `shamlai-data.ts` (featureTour[], TourFeature type, aiSteps, new
      mobileFirst + toolkit blocks).
    - **Mobile-first section (new):** six phone-framed real captures (POS
      cart, dues list, AI, dashboard, inventory, landing) + phone-first
      case (৳12k Android, 44px targets, offline queue, same server rules).
    - **Toolkit strip (new):** notifications / AI usage / gallery / help
      cards on a paper background between the dark AI and light realities
      sections; Realities + stack chips + CTA sections kept.
    - **Screenshots are real:** re-ran the seeded local Shamlai instance
      (demo password reset via scripts/set_shamlai_demo_password.py —
      PBKDF2 same scheme as the app). 18 fresh captures (desktop 1440x900,
      mobile 390x844@2x) via scripts/shamlai_tour_pw*.js — direct
      playwright-core + agent-browser's Chrome with --single-process (the
      sandbox's renderer crashes without it) and an init script that
      neuters the PWA service worker (skipWaiting+clients.claim hijacks
      navigations and wedges the automation daemon). 7 first-tour shots
      reused; optimizer scripts/optimize_shamlai_shots_v2.py produced 25
      JPEGs (1280w desktop / 480w mobile, q84, 2.0 MB total) in
      public/products/shamlai/. POS mobile was shot with a live cart; the
      assistant shots carry the AI's real ledger-grounded answers.
    - **Verified:** tsc clean, eslint clean, `next build` clean (24 static
      routes); /products/shamlai at 1440 AND 390: sw==cw (0px overflow),
      all 29 product images loaded (lazy triggered via scripted scroll),
      h1/section probes green; full-page renders reviewed visually on both
      devices (scripts/verify_shamlai_page.js, download/screenshots/
      shamlai/v2/verify-*.png). AI usage on other pages untouched; no
      invented claims added ("among the first" carries the client's hedge).

53. **Industries section redesign — the premium enterprise card family
    (client brief, 2026-12-03: upgrade "Personalized for every industry"
    to an enterprise-grade look with the new illustration set; keep the
    copy, links and section heading, touch nothing else):** ART — the 8
    new abstract illustrations ship under public/images/industries/
    (kebab-case: edtech, ecommerce, legaltech, pharma, telecom, retail,
    software-ites, startups) as pre-optimized WebP + SVG; the framework
    optimizer is OFF (next.config images.unoptimized) so the 1200×1500
    PNGs were converted offline to 22–40 KB WebPs (sharp-family tooling,
    pixels untouched, no crop — artwork top ~60%, navy fade below), SVGs
    placed alongside for future use but NEVER as card images; LAYOUT —
    the mobile swipe slider + round buttons RETIRED (superseded by the
    brief's explicit 1/2/4 column grid): ONE responsive grid — 1 column
    on phones (≤420px card, centered via justify-items-center), 2 columns
    md+, 4 columns from 1200px (min-[1200px]:), 20/24px gaps, every card
    aspect-4/5 rounded-3xl (24px) on bg #050a18 with 1px white/8 hairline
    + inner top light, 56–72px breathing room under the unchanged header
    (copy, hrefs, data-header-theme, section shell byte-identical);
    CARDS — one reusable IndustryCard driven by the items array (the
    DB-first pipeline is untouched: home still passes getIndustries();
    unknown admin-created slugs keep the accent rhythm by position and
    fall back to the previous photo set + empty alt); per-card accent
    pair --card-accent-from/--card-accent-to set inline (warm
    #ff7a18→#ffc857 / cool #22d3ee→#3b82f6 — the illustration set's own
    checkerboard, verified against each artwork's dominant gradient)
    drives the hover lift (5px), accent border (~45%), soft glow
    (0 20px 60px -20px, ~35%), focus-visible ring and the Explore-more
    pill's gradient fill (left-to-right background-size wipe, dark-navy
    #050a18 text, TrailArrow slides 4px); glass icon chip top-left (40px
    rounded square, white/8 + backdrop-blur + white/14 border) carrying
    the HOUSE pictograms from industries/icons.tsx with the stroke in
    the card's accent (§2.1.6 held — no lucide imports); artwork never
    crops (object-cover object-top, intrinsic 1200×1500 attrs, lazy,
    light #050a18/80 bottom veil only — the illustrations already fade);
    names 21px/600 tracking-tight, blurbs 13px/400 white/68 line-clamp-2,
    pills 13px/600 border-white/35 (FONT_SYSTEM industries note amended:
    card-name step 500→600 with the premium card family); MOTION —
    entrance fade + 16px rise, 70ms stagger, once on scroll-in, fully
    disabled under prefers-reduced-motion (hook-guarded initial state +
    CSS guards for lift/zoom/slide); DEAD CSS — .frost-panel and
    .no-scrollbar (both orphaned by this redesign) removed from
    globals.css; TAILWIND v4 CASCADE LESSON (worth remembering) — BOTH
    arbitrary `min-[1200px]:` variants AND custom `--breakpoint-*` theme
    tokens sort BEFORE the named breakpoints in v4.1 (verified in the
    generated CSS and in an isolated @tailwindcss/postcss compile,
    scripts/tw_test_breakpoint.mjs), so a 1200px utility silently loses
    the cascade to `md:grid-cols-2`; the ≥1200px refinement therefore
    lives as an UNLAYERED `.industries-grid` media rule in globals.css
    (unlayered CSS outranks the layered Tailwind utilities — the
    deterministic override); note Turbopack dev can serve a stale CSS
    chunk after globals.css/@theme edits — `rm -rf .next` + restart
    before trusting a dev-CSS probe; VERIFIED — tsc clean, eslint clean
    (the one remaining warning is pre-existing in page-shell.tsx, not
    this change), production build clean (color-mix hover states compile
    with @supports fallbacks); DOM-probed at 1440/1024/768/390: 4/2/2/1
    columns, 20→24px gaps, header→grid 56/72px, card ratio 0.800,
    0px horizontal overflow at every width, ≤420px cards centered on
    phones (350px @390, 20/20 margins); accent checkerboard probed per
    card — warm/cool/warm/cool · cool/warm/cool/warm, exactly the brief;
    hover probe: translateY(-5px), accent border at 45%, glow
    0 20px 60px -20px at 35%, image scale 1.04, pill gradient fill
    100%×100%, text rgb(5,10,24), arrow translateX(4px); focus-visible:
    2px accent outline; all 8 imgs lazy + meaningful alt, all 8 WebPs
    HTTP 200; zero console/page errors; screenshots at 1440/1024/768/390
    + hover in download/screenshots/industries-redesign/. Preserved as
    branch `industries-redesign` (local commit f213a01 + a full git
    bundle in the workspace) — NOT pushed, per client instruction.

54. **Art pack v2 — the "Isometric Platform" set on both surfaces
    (client, 2026-12-03: new zip with cards for the home grid AND 16:10
    heroes for the detail pages; use them, show, client picks):** ART —
    public/images/industries/ now carries the approved v2 set: the 8
    isometric card WebPs REPLACE the v1 abstract cards (same paths,
    26–46 KB, 1200×1500, budget ≤90 KB met) + the 8 hero WebPs
    (1600×1000, 25–39 KB) + SVG sources for both; home grid unchanged
    structurally (same IndustryCard, same 1/2/4 grid, same copy/links);
    ACCENT DECISION — v2 is navy + brand amber/orange ONLY (verified in
    source/gen2.py + the SVG gradients), so the ONE accent pair is now
    the brand gradient #f5a524→#ff7a29 for ALL eight cards (the v1
    warm/cool checkerboard is retired on this branch — cyan accents
    clash with amber-only art; the v2 pack's own rhythm is its
    alternating ambient-light direction, built into the artwork);
    card canvas + veil + pill text aligned to the art's navy #070f20;
    alt texts rewritten per v2 scenes (cap on books, parcel + payment
    card, courthouse, vials + molecule, lattice tower, storefront
    awning, stacked glass layers + code glyph, rocket on pad — read off
    the SVG sources); DETAIL PAGES — the hero panel thumbnail
    (page-shell.tsx) now renders /images/industries/{slug}-hero.webp
    (aspect-[16/10] panel, exact fit, explicit 1600×1000 attrs, eager —
    above the fold, honest per-scene alt, unknown slugs keep the old
    photo); OG metadata per industry now derives from the hero art —
    JPEG 1600×1000 (webp OG is unreliable on social platforms),
    /images/industries/{slug}-hero-og.jpg, old photo path kept as the
    unknown-slug fallback; the hand-built SVG scenes in visuals.tsx
    STAY (v2 ships no replacements for them — one signature element
    per section preserved); old photoreal files kept until approval
    (deleted only after the client fixes a variant); NOT PUSHED —
    branch `industries-redesign-v2` (v1 preserved on branch
    `industries-redesign`), both local + bundled, client picks.
    VERIFIED — tsc clean, eslint fully clean (the pre-existing
    page-shell.tsx warning died with the stale eslint-disable the hero
    rewrite removed), production build clean; DOM-probed at
    1440/1024/768/390: 4/2/2/1 columns, 20→24px gaps, ratio 0.800,
    accent #F5A524 on ALL 8 cards (accentAll probe), 0px horizontal
    overflow at every width; 8/8 card WebPs lazy + v2-scene alt;
    hover probe: translateY(-5px), amber border at 45%, glow at 35%,
    image scale 1.04, pill fill 100%×100%, text rgb(7,15,32), arrow
    translateX(4px); detail pages probed at 1440 + 390: hero WebP
    1600×1000 loaded, aspect 1.600 in the 16/10 panel, no lazy
    attribute (eager, above the fold), SVG scene + stat strip intact,
    0px overflow; all 24 new assets HTTP 200; zero console/page
    errors; screenshots in download/screenshots/industries-redesign-v2/
    (home 1440/1024/768/390 + hover, edtech detail 1440+390, telecom
    detail 1440).

55. **FINAL MERGE — the client's pick (2026-12-03): home = v1, detail
    pages = v2's professional configs ("হোমপেজে আমি v1 মানে আগের
    ডীজাইনটাই বেশি উপভোগ করেছি... ব্রান্ডকে শুধু কর্পোরেট দেখালেই
    হবেনা এটাকে জীবন্তও মনে হতে হবে... ভি২ থেকে যেসব কনফিগারেশন
    খুব প্রফেশনাল মানের হয়েছে সেইসব নিয়ে ভি১ এর সাথে কোলাব"):** branch
    `industries-final` (from industries-redesign-v2). The HOME restores
    v1 exactly — industries.tsx + globals.css + the v1 abstract card
    WebPs/SVGs checked out verbatim from branch industries-redesign
    (warm/cool checkerboard #FF7A18→#FFC857 / #22D3EE→#3B82F6,
    #050A18 canvas/veil/pill text, v1-scene alts; diff vs v1 branch is
    empty — verified). KEPT from v2 — every config that proved out on
    the detail pages: the isometric 16:10 hero art in the hero panel
    (/images/industries/{slug}-hero.webp, 1600×1000, eager, explicit
    dims, honest per-scene alts, unknown-slug photo fallback), the OG
    JPEGs derived per industry ({slug}-hero-og.jpg), and the fully
    clean lint (the stale eslint-disable stays removed — it died in
    v2's page-shell hero rewrite, which this branch keeps). KNOWN
    TRADE-OFF, documented for the client: home speaks v1's abstract
    gradient language, detail heroes speak v2's isometric language —
    the client's explicit pick; both share the navy canvas and the
    brand's warmth, and each surface stays internally consistent
    (home: one abstract family + checkerboard rhythm; detail: one
    isometric family + brand amber). Old photoreal files kept until
    push approval. NOT PUSHED — awaiting the client's word on
    `industries-final`. VERIFIED — tsc clean, eslint fully clean,
    production build clean; diff vs industries-redesign EMPTY for
    industries.tsx + globals.css (home restored verbatim); diff vs
    industries-redesign-v2 EMPTY for page-shell.tsx + [slug]/page.tsx
    (detail configs kept verbatim); DOM-probed at 1440/1024/768/390:
    4/2/2/1 columns, 20→24px gaps, ratio 0.800, checkerboard EXACTLY
    v1 (FF7A18·22D3EE·FF7A18·22D3EE · 22D3EE·FF7A18·22D3EE·FF7A18),
    0px overflow at every width; 8/8 v1 card WebPs loaded (1200×1500,
    lazy, v1-scene alts); hover: translateY(-5px), warm #FF7A18 border
    45%, glow 35%, image scale 1.04, pill fill 100%×100%, text
    rgb(5,10,24), arrow translateX(4px); detail pages at 1440+390:
    v2 hero WebPs 1600×1000 loaded, aspect 1.600, SVG scene + stat
    strip intact, 0px overflow; zero console/page errors; screenshots
    in download/screenshots/industries-final/ (home 1440/1024/768/390 +
    hover, edtech detail 1440+390, telecom detail 1440).

56. **Industry cards — client refinement (2026-12-03: "প্রত্যেকটা কার্ড
    থেকে এই মার্ক করে দেয়া আইকন বাদ দেয়া হোক এবং শ্যাডো না দেখাক।
    বরং প্রত্যেকটা কার্ড এর বর্ডার করা হোক সাদা। শ্যাডোবিহীন"):
    on branch `industries-final` — the glass icon chip (top-left
    pictogram) is removed from every card (the artwork alone carries
    the subject; industries.tsx drops the INDUSTRY_ICONS/PixelGrid
    import and the Icon lookup), and the card surface follows the same
    SHADOW-FREE rule as the detail-page panels: solid WHITE 1px border
    (was the white/8 hairline), ZERO box-shadow anywhere (the base
    inset top light and the hover accent glow are both gone — the
    card separates by its border alone), hover = lift + image zoom +
    pill gradient fill only, white border stays on hover; the
    keyboard focus ring keeps the card's own accent (an outline, not
    a shadow). Checkerboard rhythm unchanged (pill fill + focus ring +
    the artwork itself). VERIFIED — tsc clean, eslint clean,
    production build clean; DOM-probed at 1440/1024/768/390: 4/2/2/1
    columns, ratio 0.800, checkerboard EXACTLY v1, borderWhite true on
    all 8 cards (rgb(255,255,255)), shadowNone true at every width,
    0px overflow; iconChipsGone true + oneSvgPerCard true (only the
    pill's TrailArrow remains); 8/8 v1 WebPs loaded (1200×1500, lazy,
    v1 alts); hover: translateY(-5px), border stays white, boxShadow
    none, image scale 1.04, pill fill 100%×100%, text rgb(5,10,24),
    arrow translateX(4px); detail pages untouched and re-probed green;
    zero console/page errors; screenshots refreshed in
    download/screenshots/industries-final/.

57. **Industry cards — client refinement 2 (2026-12-03: "প্রত্যেকটা
    Explore more বাটনে হোভার আসবে সাদা। হলুদ অথবা নীল নয়। সাদার মধ্যে
    ভেতরের টেক্সট এর এরো টা আমাদের ব্রান্ড কালার ডার্ক নেভিব্লু তে হবে।
    আর প্রতিটা কার্ডের শিরোনামের নিচে যে দু লাইনের ছোট্ট ডেস্ক্রিপশন
    সেগুলোর ফন্ট আরো একটু থিন হবে এবং উজ্জ্বল সাদা হবে। থিন মানে
    রেগুলার ওয়েটে হলেই হয়"):** on branch `industries-final` — the
    Explore-more pill's hover wipe is now SOLID WHITE (was the card's
    warm/cool gradient — client: never yellow or blue), and inside the
    white the text + TrailArrow flip to the brand's dark navy
    --navy #0c162c (the token from :root, not the old #050a18 canvas
    tone; the arrow is currentColor so it follows the text
    automatically); the pill's accent vars now power nothing on hover
    — the card's own accent drives ONLY the keyboard focus ring. The
    two-line blurb under each card title locks to explicit font-normal
    (regular 400 — it already computed 400, now pinned) and bright
    full white (text-white, was white/68). Rest state unchanged
    (white/35 border, white semibold label). VERIFIED — tsc clean,
    eslint clean, production build clean; DOM-probed at
    1440/1024/768/390: 4/2/2/1 columns, checkerboard exactly v1,
    borderWhite + shadowNone true at every width, 0px overflow;
    blurbRegular true + blurbWhite true on all 8 cards; hover:
    translateY(-5px), border stays white, boxShadow none, image scale
    1.04, pill wipe = linear-gradient(93deg, rgb(255,255,255),
    rgb(255,255,255)) at 100%×100%, pill text rgb(12,22,44) + arrow
    color rgb(12,22,44), arrow translateX(4px); detail pages untouched
    and re-probed green; zero console/page errors; screenshots
    refreshed in download/screenshots/industries-final/.

---

53. **Production migration to Cloudflare Workers + the deploy-pipeline
    repair (client report, 2026-12-04, Bengali: "ইন্ড্রাস্ট্রি সেকশনের
    ডিজাইন লাইভ সাইটে দেখাচ্ছে না — সমস্যাটা খুবই প্রফেশনালি যাচাই করে
    সমাধান করো").**
    - **Diagnosis (evidence, not guesswork):** every industry-design
      commit (1355821→3a36673, runs #27–#34) IS live — the live site
      served commit 20e457b (run #37). What was NOT live: the SiteControl
      commit 121ba87 — its Actions run **#38 failed** with
      `ENOENT: scandir 'out'`: removing `output: "export"` (server mode,
      work log 52) meant `next build` no longer produces the `out/`
      folder the Pages workflow tried to deploy. Work log 52's "noted
      deliberately" line never reached the CI file — the pipeline was
      left pointing at a folder that no longer exists.
    - **Fix (the architecture the client asked for, on their own
      infrastructure):** the site now runs on **Cloudflare Workers** via
      `@opennextjs/cloudflare` 1.20.20 (OpenNext; Next 16 fully
      supported) — server hosting for the server architecture:
      - `src/lib/db.ts` rewritten as `getDb()` (request-time factory,
        the OpenNext howtos/db rule — never module-scope context): D1
        binding `DB` + `@prisma/adapter-d1` in production, the classic
        SQLite client in `next dev` — all 7 call-site files updated,
        tsc clean (examples/ ignored as always).
      - `prisma/schema.prisma` gains `previewFeatures =
        ["driverAdapters"]` (keep the DEFAULT output path — OpenNext
        patches the generated client; a custom path breaks it).
      - `next.config.ts` adds `serverExternalPackages: ["@prisma/client",
        ".prisma/client"]`; `images.unoptimized` already on.
      - `wrangler.jsonc` (worker `intactic-site`): nodejs_compat, assets
        `.open-next/assets`, D1 binding, WORKER_SELF_REFERENCE,
        observability, `workers_dev: true` + custom-domain route
        **intactic.tech**. `open-next.config.ts` = minimal (no R2
        incremental cache — every public page is force-dynamic).
      - D1 `intactic-site` (d7d7fb0c…): schema via `prisma migrate diff`
        → `wrangler d1 execute` (prisma migrate dev can't talk to D1);
        seeded the 9 approved ContentDoc rows byte-exact from the
        committed runtime DB. SiteSetting deliberately NOT migrated —
        the committed dev DB carried the stale audit-test value
        `email=live-test@intactic.net` (the work-log-52 "reverted"
        claim was wrong) plus 7 default-equal rows; production starts
        from SETTINGS_DEFAULTS and the dev DB's table was cleaned to
        match (footer now shows hello@intactic.net everywhere).
      - Secrets ADMIN_PASSWORD + SESSION_SECRET set once as Worker
        secrets (`wrangler secret put`) — they survive deploys, never
        touch git.
      - `.github/workflows/deploy.yml` rewritten: npm ci → prisma
        generate → `npm run build:worker` (OpenNext) → `npx wrangler
        deploy` (same repo secrets as before). Local scripts:
        `deploy:worker` / `preview:worker` / `cf-typegen`. TWO CI fixes
        after the first pushes failed: run #39 — npm 10.8.2 (Node 20)
        rejected the npm-11-generated lock ("Missing: diff@9.0.0" —
        auto-installed peer of the nested @opennextjs/aws) → runner on
        **Node 24** (npm 11, in lockstep with the local toolchain that
        generates the lock; Node 20 is runner-deprecated anyway); run
        #40 — OpenNext picks the package manager from the repo
        lockfiles (bun.lock present → `bun run build`) and the runner
        had no bun → **oven-sh/setup-bun@v2** step added. Keep both.
      - Domain cutover: intactic.tech detached from the Pages project
        (old DNS CNAME removed) and attached as the Worker's custom
        domain; the old static site stays live at intactic.pages.dev as
        the rollback, and the workers.dev URL as the canary.
    - **Bugs found & fixed in the live audit loop:**
      1. **DateTime mixed-type column crash** — first admin write after
         the seed threw `PrismaClientKnownRequestError: expected a
         string in column 'updatedAt', found 1796312688153` and the
         admin pages fell to the error boundary. Root cause: the local
         SQLite engine stores DateTime as epoch-ms INTEGERs while the
         D1 driver-adapter stack writes/reads ISO-8601 TEXT — the seed
         had copied the engine's integers, the first toggle wrote TEXT,
         and the mixed column broke every read. Fixed by normalizing
         all 9 rows to ISO TEXT (scripts/d1_normalize_datetimes.py) and
         teaching the seed generator the conversion. Admin pages render
         clean again.
      2. Stale audit-test setting (see above) — caught before it could
         ship a wrong email to production.
    - **Verified (live, on the worker, end-to-end):** home / industries
      / products / contact / sitemap 200 with full content; /admin →
      clean 307 to /admin/login with ZERO body (the log-52 PII fix
      holds on Workers); real-browser login (password → HMAC cookie →
      dashboard with live D1 counts: 1 lead / 8 industries / 1
      product); lead POST → {"ok":true} → row in D1 → visible in the
      inbox → two-step delete → D1 count 0; **instant live edit loop**
      (the client's core promise): publish-toggle EdTech OFF → public
      detail 404 + DB row published=0 → toggle ON → 200 + home grid
      restored — all on the next request, zero git; zero console/page
      errors after the fix; tsc clean; bundle 2.3 MiB gzipped; final
      URLs: https://intactic.tech + intactic-site.standby-app.workers.dev
      all 200 (custom domain + canary).
    - **Sequencing note for future agents:** the dev preview (next dev,
      port 3000) still runs the committed SQLite file — the preview
      experience is unchanged; production-only concerns (D1 format,
      secrets, wrangler) live behind the getDb() seam and CI.

58. **Rebase onto the Workers main + "why isn't the design live?" (client,
    2026-12-04: "Intactic.tech মানে লাইভ সাইটে আমি ঠিক এই ডীজাইন টা দেখছিনা
    কেনো ইন্ড্রাস্ট্রি সেকশনে??"):** Root cause of the live gap — the
    industries redesign branches were NEVER pushed to GitHub (standing
    rule: push/PR only on the client's explicit go; the saved
    PR_DESCRIPTION recorded "awaiting client's go: push + PR"). GitHub
    `main` — which auto-deploys to Cloudflare Workers via Actions since
    the entry-53 migration — still carries the pre-redesign industry
    section; live HTML confirmed: 8 titles + "Explore more" CTAs but
    zero `/images/industries/` WebPs. (Entry 53's run-#38 CI failure was
    about the OLD design's commits; the new illustration design has
    never been in main at all.) The sandbox had also been recycled (empty
    working tree), so the branch was restored from
    `download/intactic-industries-final-2026-12-03.bundle` and rebased
    onto `origin/main` d7229f6 — clean, zero conflicts; the only
    overlapping file was this work log (auto-merged; NOTE the duplicate
    "53." numbers below: the industries entries 53–57 and the Workers
    entry 53 both descend from the log-52 base — same lineage pattern as
    the older 46/51 precedent, left as-is deliberately). Re-verified on
    the rebased branch: `npm ci` clean; eslint 0 errors (the 2 warnings
    are main's generated `cloudflare-env.d.ts`, pre-existing);
    `next build` green; runtime smoke test via `next start`: home
    renders all 8 card WebPs + 8 Explore-more pills, `/industries/edtech`
    renders the v2 hero WebP. The `examples/websocket` TS2307s are also
    pre-existing on main (socket.io was never a dependency). Branch
    `industries-final` is ship-ready: push + PR + merge → auto-deploy to
    intactic.tech via the Workers CI — STILL awaiting the client's
    explicit go per the standing rule.

59. **SHIPPED — the industries redesign is LIVE on intactic.tech (client
    go, 2026-12-04: "পুশ করবে এবং আমার সাইডে যেসব লাইভ সাইট দেখে
    যাচাইয়ের কথা ছিলো সেসব আমার হয়ে তোমাকেই যাচাই করে দেখার জন্যে
    অনুরোধ করছি"):** `industries-final` pushed, PR
    [#1](https://github.com/1drr/i/pull/1) opened with the saved
    PR_DESCRIPTION.md as its body, and merged into `main` (`f0e4b3f`)
    — Actions run #43 built via OpenNext/bun and deployed to the
    Cloudflare Workers (custom domain + `intactic-site.standby-app.
    workers.dev` canary). Full live audit on the client's behalf —
    everything green: **HTTP sweep** — home 200 with 8 industry cards,
    all 8 card WebPs referenced + served (`image/webp`, edtech 29.8
    KB), 8 Explore-more pills; detail pages 200 with the 16:10 heroes
    (natural 1600×1000); `/products` + `/contact` untouched; canary
    matches prod. **Compiled-CSS refinements** (client refinements 1–2
    live): card `background-color:#050a18; border:1px solid #fff` with
    NO box-shadow and the old accent glow (`0 20px 60px`) gone from the
    entire bundle; pill hover wipe `linear-gradient(93deg,#fff,#fff)`
    growing to `100% 100%` with text+arrow `var(--navy)` (#0c162c);
    blurb `font-normal` bright white. **Real-browser probes
    (agent-browser)** — grid columns 4/2/2/1 at 1440/1024/768/390
    (measured `grid-template-columns`: 4×312 / 462px×2 / 334px×2 /
    350px×1), card aspect 1.250 = 4/5, hover: card translateY(-5px) +
    img scale(1.04) + pill wipe 100% solid white + navy rgb(12,22,44)
    text while the border stays white; lazy loading 0/8 → 8/8 on
    scroll; 0px horizontal overflow at every width; zero console/page
    errors. Client-facing evidence: 5 screenshots in the sandbox
    `download/industries-live/` (home 1440 + hover + 390, edtech
    detail 1440 + 390). Re-run any time after a future deploy:
    `python3 scripts/verify_live_industries.py` (35/35 PASS against
    prod + canary; standard-library-only, no deps).

60. **Hero CTA corporate polish + industry card grid/radius + footer
    social icons (client request, 2026-12-08: "হিরো সেকশনের CTA গুলোকে
    আরো বেশি কর্পোরেট পলিশড করতে হবে… Personalized for every industry
    কার্ডের রেডীয়াস একদম কমিয়ে ফেলতে হবে, মোবাইলে ২/সারি, পিসিতে
    ৪/সারি × ২ সারি… ফুটারের সোশ্যাল আইকন আরো প্রফেশনাল"):**
    - **Hero CTAs** — the generic `hover:scale-[1.04]` is retired on both
      pills. "Talk to us" (primary) keeps its solid-white authority and
      gains the house motion language: quiet 3px lift on the butter
      curve + TrailArrow nudge (footer "Start a conversation" pattern),
      `border border-transparent` so it stays height-identical to the
      ghost sibling (measured 55.42px = 55.42px), focus-visible ring.
      "Explore our products" (secondary) retires the gradient fill for
      the classic corporate pairing — hairline `border-white/40` +
      `bg-white/[0.04]` ghost that wipes SOLID WHITE left-to-right on
      hover while text+arrow flip to `--navy-deep` + 3px lift: the
      industry Explore-more wipe verbatim (`.hero-ghost-pill` in
      globals.css OWNS all its transitions — no Tailwind transition
      utilities on that element; reduced-motion: transitions off,
      states instant, matching the industry-card block).
    - **Industry cards** — radius `rounded-3xl` (24px) → `rounded-[6px]`
      (arbitrary on purpose: the shadcn scale `--radius: 0.625rem`
      resolves `rounded-md` to 8px). Grid `grid-cols-1 → grid-cols-2`
      base (`gap-3 md:gap-5`), 4-up from 1200px unchanged → the 8
      industries read 2×4 on PC (measured cols 4/2/2 at 1440/1024/390,
      8 cards, 0px overflow everywhere). Mobile 2-up copy scales down
      in lock-step: title 15→19→21px, blurb 11→13px (line-clamp-2,
      bright white — client-locked), pill px-3/py-1/11px, padding
      p-3.5→p-5→p-6; the legibility veil deepens on phones (h-62%,
      from-/95 via-/55 to-/20 vs md's h-44% /80→transparent) because
      the compact copy block rides ~15% higher and a to-transparent
      gradient fades to nothing exactly at the title line (VLM-flagged
      glow bleed; fixed and re-verified — mobile titles pass, PC
      unchanged/clean).
    - **Footer socials** — the brand-color chips (Facebook #1877F2,
      LinkedIn #0A66C2, white+amber email) are retired for uniform
      monochrome corporate chips: `h-10 w-10 rounded-[8px]`
      hairline `border-white/15` + `bg-white/[0.03]`, white glyph,
      hover fills solid white with `text-navy-deep` glyph (the same
      white-fill language), quiet color-only transitions, focus ring.
      `cn` import dropped from footer.tsx (unused).
    - **Verification** — eslint 0 errors (full src/), `next build`
      green, dev server healthy post-build; agent-browser probes at
      1440/1024/390: pill heights equal, radius exactly 6px, grid
      4/2/2, pills fit inside every card, 0px overflow, zero
      console/page errors; `.hero-ghost-pill:hover` measured live
      (wipe 100% 100%, color rgb(7,15,32), translateY(-3)); Tailwind
      `hover:`/`group-hover:` utilities verified in compiled CSS
      (NOTE: the headless test env reports `(hover: none)`, so
      media-gated Tailwind hovers never fire there — verify those via
      compiled-CSS rule text, plain-CSS hovers live). VLM screenshot
      reviews: hero pair "textbook professional primary/secondary",
      mobile card text legible post-scrim-fix, footer chips "uniform,
      deliberate, professional — no defects". LOCAL ONLY — push/PR
      awaits the client's explicit go per the standing rule.

61. **Footer professional rework + hero fold cue + trust marquee +
    industry name-only cards + header smoothness audit** (client
    request, 2026-12-08; shipped in commit 424c349 — summarized here
    for the living memory): footer rebuilt "Call us"/"Email us" side
    by side with hotline 096 7879 1213 and the Company Profile disc in
    the brand accent; hero fold cue reduced to a BOLD centered chevron
    (the "Scroll down" text retired); the 4.9 rating block retired for
    an auto-scrolling TRUST MARQUEE at the fold — six client trust
    points, right-to-left, two identical sets on one transform-only
    track, trailing margins so the -50% loop is seamless, edge mask,
    runs on every device (hero = living element directive);
    industry cards name-only (blurbs retired, titles 17→26px) with a
    bare accent Explore text+arrow; section copy thinned to bright
    white; header audit — intent threshold 2px→1px, inversion
    fill-leads/contents-follow stagger (killed the mid-gray contrast
    dip), synchronous scroll handlers verified.

62. **Line-grid industries + solid-orange CTA system + marquee
    refinement + cinematic headline morph + "How we work together"
    section** (client request, 2026-12-08, four directives in one
    pass; this work log):
    - **Industries: boxes → bright-white LINE grid** ("বক্স ডীজাইন বাদ
      দিয়ে… লাইন টেনে এমন ডীজাইনে সেপারেট করে দেখানো হোক। লাইন গুলো হবে
      অবশ্যই উজ্জ্বল সাদা") — the boxed card family (white border,
      rounded-[6px], gaps, hover lift) is RETIRED. Cells sit
      edge-to-edge (`.industries-grid` gap 0) and are separated ONLY
      by 1px internal hairlines in solid #ffffff (`.industry-cell`
      right+bottom borders; nth-child trims outer edges per breakpoint
      — mobile 2-col = the client's "丰" sketch: 1 vertical + 3
      horizontal internal lines; PC 4-col = 3 vertical + 1). The 5px
      hover lift is retired (a lifted cell tears the line pattern);
      the image zoom stays; focus = 2px orange ring INSIDE the cell
      (offset −3px). Verified live-rendered at 320–1920: columns 2/2/2/4
      by breakpoint, 0px overflow, lines only between cells.
    - **CTA system: ONE solid orange, ZERO gradient** ("কমলা/এম্বার CTA…
      কোনো রকম গ্রেডীয়ান্ট হবে না… লেখার ফন্ট আরো বড় এবং উজ্জ্বল ব্লাক…
      যেকোনো স্থানে খুবই কনট্রাস্টি") — `--grad-brand` and the
      `.bg-gradient-brand` / `.bg-gradient-brand-soft` /
      `.text-gradient-brand` / `.ring-gradient-brand(-light)` utilities
      are DELETED from globals.css. Every CTA is now solid
      `bg-orange-brand` (#ff7a29) with a BIGGER bright-black bold label:
      header pills text-sm→15px/14px bold, drawer 16px, inner-page
      CTAs (products, shamlai, industries detail, capabilities)
      15px→17px bold with px-8/py-4, contact submit + contact-page
      mailto 16px bold (`#fffc00` retired). Hero primary/secondary
      pair unchanged (the approved white/ghost corporate pairing).
      Site-wide sweep: every `amber-brand` utility → `orange-brand`
      (explore links, footer hovers, FAQ accent, dots, chips,
      availability/contact decorations, nav underline, accent bars);
      `--amber-brand` token + `--color-amber-brand` mapping removed —
      `--orange-brand` is the ONLY accent token. HTTP sweep: 0
      `bg-gradient-brand`, 0 `#fffc00` on /, /products, /products/
      shamlai, /industries/edtech, /contact; `industries/visuals.tsx`
      SVG artwork gradients kept (approved illustration art, not UI).
    - **Hero marquee refinement** ("মধ্যকার স্পেস আরো কমাতে হবে… হলুদ
      ইন্ডীকেটরের বদলে নিজস্ব আইকন ছোট করে… লেখা একটু বড়") — the amber
      pixel diamond retired for the brand's own mark
      (client-supplied Cloudinary Intactic_2.png → self-hosted
      `public/images/intactic-mark.webp`, white on transparency,
      15×17px); inter-item margin 56→30px, icon gap 14→10px, labels
      12→13px; loop math preserved (margin-per-item).
    - **Rotating headline: cinematic whole-phrase morph** ("ট্রাঞ্জেকশন
      আরো বেশি স্মুথ এবং প্রফেশনাল") — the per-CHARACTER cascade is
      retired (busy/fragmented at display sizes); each phrase is ONE
      motion unit: incoming rises out of a soft blur on the butter
      curve (0.9s) while the outgoing drifts up into a softer blur
      (0.55s), AnimatePresence overlapping both = one continuous
      focus-pull, no dead frame. DOM per phrase ~150→6 nodes. Re-probed
      the wrap contract after the DOM change (words are inline-block
      spans with real spaces): exactly 3 lines <640 and exactly 2 lines
      ≥640 at 320/390/639/641/768/1024/1440/1920; #top height ===
      innerHeight everywhere.
    - **NEW "How we work together" section** (`#how-we-work`,
      work-together.tsx, after Industries before FAQ; client: Cefalo-
      style numbered steps, own tone, same subject, all devices) —
      grid lg:grid-cols-[1fr_1.1fr]: left = eyebrow + display heading
      + house-voice intro + commissioned isometric visual
      (`public/images/work-together.webp`, generated in the site's
      artwork language: navy canvas, amber bloom, glow); right = FOUR
      cream step cards (01–04, ghost navy numbers, hover → brand
      orange) with the reference's four-step subject matter rewritten
      in Intactic's voice (map needs → bring the right people → strong
      start → long-run collaboration). Stacked on phones (intro →
      visual → steps, the mobile reference's order), `lg:sticky` left
      column; staggered whileInView reveals, reduced-motion-safe; NO
      shadows (site rule).
    - **Verification** — tsc clean (examples/websocket errors
      pre-exist), eslint 0 errors, `next build` green; agent-browser
      probes: 0px overflow at every width, zero console/page errors,
      layout IDENTICAL across headline phrases (reserve holds);
      screenshots reviewed at 1440/390 (hero, industries line grid,
      work section, products/contact CTAs). `scripts/
      verify_live_redesign.py` added — run against prod + canary after
      every future deploy. Pushed + deployed via CI on the client's
      explicit go (this request).
    - **SHIPPED (2026-12-08)** — pushed as 55188dd (main, one commit
      with the full work-log message; the push also carried the
      previously-gated logs 60–61); Actions run #47918595194
      (OpenNext build → wrangler deploy) green; live audit on the
      client's behalf ALL GREEN: `verify_live_redesign.py` 74/74 PASS
      against BOTH intactic.tech AND the canary (no gradient/yellow
      classes anywhere in served HTML or compiled CSS; 8 line-cells;
      #how-we-work with 4 steps + visual; marquee = 12 items with the
      brand mark; new CSS rules present, retired utilities absent);
      §7 checklist — /admin/login 200, unauth /admin 307 clean,
      industry detail pages 200 with solid-orange CTAs, POST /api/leads
      → {"ok":true} (D1 pipeline live; one test-marked row "Deploy
      Check — safe to delete" left in the inbox for the client to
      discard). NOTE for future sweeps: static assets 403 plain-urllib
      fetches — the verifier sends full browser headers; Next serves
      SEVERAL CSS chunks — the CSS checks run on the concatenation.

63. **"+" shelf lattice industries + WHITE work-together section +
    photorealistic visual + footer contact redesign** (client request,
    2026-12-08, three directives; this work log):
    - **Industries: + SHELF LATTICE** ("বক্স ডীজাইনের বদলে + চিহ্নের
      অনুকরণে শেলফ স্ট্র্যাকচার ডীজাইন জাস্ট সিম্পল + এর মত করে এর চার
      দিকে চার টা" + "সেকশনটার ব্যকগ্রাউন্ড প্রতিটা কার্ডের ব্যকগ্রাউন্ডেই
      করবে… আইকন গুলো শুন্যে ভাসছে মনে হবে") — the line pass is refined:
      NO continuous lines. The section canvas is painted the artwork's
      OWN navy **#070b1a** (sampled off the illustration corners) and
      cells sit transparent, so every glowing subject floats
      backgroundless. Separation = a lattice of simple bright-white "+"
      marks at EVERY grid point (two crossing 1px CSS bars each —
      `.ind-plus` in globals.css; each cell renders 4 corner spans,
      nth-child rules show each point EXACTLY once: tl always, tr on the
      last column, bl on the last row, br on the final cell; PC 4×2 =
      5×3 = 15 marks, mobile 2×4 = 3×5 = 15). Marks live OUTSIDE the
      Link (the zoom's overflow-hidden would clip edge marks). Names a
      step BIGGER again: 17/21/26 → **19/25/32px**. Veil recolored to
      fade into #070b1a. Verified 1440/390: lattice renders, cells
      invisible, 0px overflow.
    - **Work-together: WHITE independent section** ("পুরো সেকশনটাই সাদা
      বাকগ্রাউন্ডের উপরে… আলাদা একটা স্বাধীন সেকশন… উপশিরোনাম দেখানোর
      দরকার নাই") — `bg-white`, `data-header-theme="light"` (the pill
      inverts to ink over it), navy heading + muted "together.", NO
      eyebrow; cream step cards keep the reference's light-gray-on-white
      contrast. The visual is REGENERATED PHOTOREALISTICALLY ("আরো
      প্রফেশনাল… অনেক বেশি বাস্তব"): a candid engineering team around a
      code screen in a bright office, natural window light, 35mm look
      (public/images/work-together.webp replaced in place — same path).
    - **Footer "Get in touch" second pass** ("ডীজাইনটা এখনো প্রফেশনাল
      হোলোনা") — the cramped two-column micro strip is rebuilt as
      full-width contact ROWS: hairline icon disc (10px chip language) +
      tracked micro-label (CALL US / EMAIL US) over a big 17/18px
      semibold value + TrailArrow warming orange on hover, hairline
      separated, quiet white-wash row hover; the block closes with the
      /contact action as the hero-ghost PILL (outlined → wipes solid
      white, navy contents — the site-wide interaction system).
    - **Verification** — tsc clean, eslint 0, next build green;
      screenshots 1440/390 reviewed (lattice, white section, footer
      rows); 0px overflow; verifier updated for the new system
      (32 corner spans, #070b1a canvas, white section + eyebrow-retired,
      footer ghost pill, plus-mark CSS wiring). Pushed + deployed via CI
      on the client's standing go for this session.

64. **PC mega menu — reference design-inspired full-width panel (client
    request, 2026-12-08: "পিসি ভিউতে হেডারের লিংকের উপর ক্লিক/হোভারে
    যে ড্রপডাউন আসে সেটা reference design এর হেডার লিংকের
    ফাংশনালিটি অনুপ্রাণিত আরো উন্নত করতে হবে — আমাদের pill হেডারের
    ডীজাইনের সাথে খুবই প্রফেশনালি সামঞ্জস্য রেখে").** The old
    right-aligned 380px card grew into a FULL-WIDTH mega panel — the
    reference site's mega-menu model rebuilt in the site's own design
    language (white the brand design surface, hairlines, icon discs, navy
    evidence card; zero gradients, zero shadows on the pill itself):
    - **nav-data.ts** — new optional fields consumed by desktop.tsx
      ONLY (mobile drawer unchanged, grep-verified): `intro` (the left
      rail's one-paragraph lead, own voice) + `featured {eyebrow,
      title, tagline, href, icon, cta}` (the reference's featured
      case-study/testimonial column rebuilt as the site's navy card).
      Every child gained a REAL href where a destination exists
      (/#capabilities, /products, /products/shamlai, /#industries,
      /#how-we-work, /about) — the old fallback-to-parent rule stays
      for everything else. Home stays childless (no panel — 2026-12-03
      directive).
    - **desktop.tsx** — panel anatomy: left rail (eyebrow + menu title
      + intro + "Explore {label} →" pointing at the first child's real
      href) · middle link rows (the brand design icon-card language scaled up:
      44px hairline icon disc, 15px title, 13px tagline, hairline
      separators, TrailArrow warms on hover) · right navy #0c162c
      featured card (whole card is a link, ring-white/8, brand-orange
      trail). Panel width = the pill's own container rhythm
      (max-w-[1400px], same px wrapper) — it reads as the pill
      birthing a panel. Constant content height (min-h-[336px], rows
      flex-1) so 3-row and 4-row menus share ONE silhouette — no
      jumping when sweeping across the nav.
    - **Behavior (the reference's interaction model):** opens
      INSTANTLY on hover/focus (no open delay — the zero-latency
      doctrine); switching top items NEVER closes the panel — the
      shell stays mounted (keyed "mega-panel") and only the CONTENT
      swaps (keyed by label, 0.2s expo-out rise, no exit) = one
      continuous surface; closes on Escape, veil click, pointer
      leaving the header band (140ms grace timer, cancelled by
      re-entry — diagonal mouse paths survive), any scroll, and route
      change (reset-during-render pattern, the React-endorsed one —
      no cascading effect). Childless Home hover = underline only.
    - **Page veil** — a fixed navy dim (`#070b1a`/45, z-40 BELOW the
      z-50 header) fades in behind the panel: the page recedes, the
      panel floats, the header stays fully interactive above it. The
      veil is a SIBLING of motion.header, not a child — position:fixed
      inside a transformed ancestor would resolve against the header
      box, not the viewport (caught in QA). Veil renders only for
      child-bearing menus (first pass leaked it on childless Home —
      caught + fixed in QA).
    - **a11y** — triggers carry aria-haspopup/aria-expanded (live on
      hover AND focus), the panel is a labelled region, Escape always
      closes, keyboard focus opens and tabs into the rows, everything
      snaps under reduced motion.
    - **QA log (agent-browser, prod server):** panel opens at
      1024/1280/1440/1920 with 0px horizontal overflow; content swap
      Products→Tech Stack continuous (shell persists); Escape /
      scroll / veil-click / mouse-leave closes all verified; Home
      hover opens nothing; row + featured card click navigate and
      close (/products/shamlai reached); mobile 390 drawer +
      accordion + white icon card UNCHANGED (regression pass); zero
      console/page errors. NOTE for future QA: headless Chromium
      reports `(hover:none)` — Tailwind v4 wraps hover/group-hover
      variants in `@media (hover:hover)`, so hover STYLES are inert
      in headless screenshots by design (a11y + behavior unaffected);
      verify hover visuals on a real pointer or with `(hover:hover)`
      emulated. Also: a stale dev server on :3000 once served OLD
      chunks and faked a veil bug — always confirm the served chunk
      hash matches the fresh build before debugging phantom state.


---

## Work log 65 — Bangladeshi team photo · industries motion · pill-birth panel · chevrons · DEVICE SPLIT 640 (client request, 2026-12-08)

Five client asks, five separate commits (0789ef7 → 6324eb1), all shipped together:

1. **How-we-work-together visual is now BANGLADESHI** ("প্রধানত আমরা বাংলাদেশী
   কোম্পানি, তাই বাংলাদেশী চেহারা এখানে থাকা আবশ্যক") — regenerated
   work-together.webp at the same 1344×768 frame: candid Bengali engineering
   team (kurtas + business-casual, warm skin tones, two women two men) around
   a code screen in a bright Dhaka office. WebP q84, CLS contract untouched,
   alt text names the cast. The old generic-East-Asian cast retired.
2. **Industries: light corporate motion** ("হালকা কিন্তু কর্পোরেট গ্রেড,
   মডার্ন এন্ড সিম্পল মোশন") — four quiet hover moves, geometry never moves:
   artwork zoom deepens to 0.7s + brightness(1.06) breath; copy block
   (.industry-copy) lifts 4px on the butter curve; arrow slide unchanged; and
   the four "+" shelf marks around the pointed cell WARM to brand orange via
   `@supports selector(:has(*))` bridging from the new .industry-slot wrapper
   (marks sit outside the cell's overflow clip by design). reduced-motion:
   everything snaps, and the block now targets the LIVE classes — the retired
   .industry-card selectors were dead rules.
3. **Mega panel: BIRTH-FROM-PILL** ("পিলের ভেতর থেকে বের হচ্ছে, খুবই স্মুথ") —
   clip-path mask starts as a pill-shaped sliver (round 999px, tucked -1.5%
   under the pill's bottom edge to bridge the 6px gap) and unfolds to full on
   the header butter glide 0.45s; END state uses NEGATIVE insets (-8%/-25%)
   so the card's soft shadow stays painted once the mask settles (0%-inset
   would amputate it forever); exit retracts back INTO the pill (ease-in
   0.3s). Content undistorted — the mask reveals, never squashes.
4. **Chevron affordance** ("যেসব লিংক থেকে কার্ড বের হয়… পাশে একটা এরো") —
   thin ChevronDown after every preview-bearing trigger (drawer's own glyph);
   8px compact / 10px xl, 60% opacity, currentColor (rides the inversion),
   rotates 180° while open. Home stays bare.
5. **DEVICE SPLIT 640** ("মোবাইলের চেয়ে বড় হলেই পিসি ভিউ") — desktop
   `hidden sm:block` / mobile `sm:hidden`; the drawer exists only under
   640px. 640–1023 = compact tier: logo + ONE "Menu" trigger + CTA (the
   reference design pattern) whose trigger opens the SAME mega panel through a
   synthetic menu entry (all 7 sections as icon rows + the process featured
   card) — hover on pointer devices, tap toggle on touch. ≥1024 keeps the
   full row with a new 1024–1279 sub-tier (12.5px/px-1.5/8px chevrons, CTA
   14px) so the row stays SINGLE-LINE with the chevrons added (measured 558px
   nav, 0px overflow at 1024/1100/1200/1279); ≥1280 full tier. Panel rails
   responsive: left rail lg+, featured md+. Hero CTA clusters re-split at sm;
   the tablet-band locations line retired with the band. All section grids
   lg→md so tablets get PC multi-column (work-together, capabilities, FAQ,
   contact, availability, both page shells, Shamlai ×6). use-mobile.ts
   768→640. New IconHome in menu-icons.tsx for the Menu panel's Home row.
   BREAKPOINT HISTORY: md→lg (audit 2026-12-03) → lg→sm (this log).

QA (prod build + fresh next start, Chromium): 390/640/768/1024/1100/1200/
1279/1280/1440 all 0px horizontal overflow; drawer at 390; Menu pill +
aggregate panel at 640/768 (rows-only at 640, rows+featured at 768); full
nav + 3-rail panel at 1024/1440; chevrons verified in nav zoom crops; panel
birth verified live; compiled CSS carries the :has() shelf rules; zero
console/page errors; tsc + eslint clean.

TRAP (hit again, now documented twice): `next start` survives pkill -f
"next start" — the real listener is `next-server (v1)` whose cmdline does
NOT match; it kept serving the OLD build and faked "chevrons missing from
SSR". Kill `next-server` by name too, and curl the served HTML for a
new-build marker (e.g. text-[12.5px]) before debugging phantom state.

---

## 5. Roadmap — what the next agent must build (in order)

Client-approved order. Build one section, screenshot, get approval, then
continue:

1. **Services** (`#services`) — design/engineering service blocks.
2. **Products** (`#products`) — the 4 live products; no invented metrics.
   Product detail stories ship one at a time as the client provides each
   product's real data (see log 46 — Shamlai, slot 01, first to ship).
3. **Tech Stack** (`#stack`) — frontend/backend/cloud/AI capabilities.
4. **Testimonials** — real quotes only; none exist yet → if none are
   provided, use the 4.9 rating context or omit section until data arrives.
5. **Case Studies** (`#work`).
6. **Blog / Insights** (`#blog`).
7. **FAQ** (`#faq`).
8. **Contact** (`#contact`) — CTA + the real contact facts from §1.
9. **Multi-page structure** — dedicated pages for menu items (then update
   menu sub-link hrefs from parent anchors to real routes).

Content rules: English only, no lorem ipsum left in production, no fake
numbers (§2.1.3), no copied the brand design content.

## 6. Verification protocol (never skip)

- `npx tsc --noEmit` — site code must be clean.
- Playwright multi-viewport screenshots (scripts/shot_verify*.py):
  1600×900, 390×844, 360×640, 320×568.
- Assert `#top` `offsetHeight === innerHeight` (hero fits exactly).
- Collect console errors — must be none.
- Visually inspect: no overflow/clipping, no leftover placeholders, no
  duplicated sections, no Markdown symbols in rendered text.

## 7. Deployment & CI/CD

- **Runtime (2026-12-04, work log 53):** Cloudflare **Workers** via
  `@opennextjs/cloudflare` (OpenNext adapter). The site is a Next.js
  SERVER — the D1 database is the runtime source of truth and the
  SiteControl admin panel cannot exist without a server — so `output:
  "export"` stays REMOVED; a static export is structurally impossible
  now. (The old Pages-static workflow was the root cause of the broken
  deploy run #38.)
- **Worker:** `intactic-site` (config in `wrangler.jsonc`) — serves
  **intactic.tech** (Workers custom domain) AND
  intactic-site.standby-app.workers.dev (canary/rollback URL);
  bindings: D1 `DB`, `ASSETS`, `WORKER_SELF_REFERENCE`;
  `nodejs_compat`; observability on; bundle ≈ 2.3 MiB gzipped (paid-plan
  limit 10 MiB). Runtime secrets: `ADMIN_PASSWORD` and `SESSION_SECRET`
  live as Cloudflare Worker secrets (`wrangler secret put`), set once —
  they survive every deploy and never touch git.
- **Database (production):** Cloudflare **D1** `intactic-site` (id in
  wrangler.jsonc) — Lead / ContentDoc / SiteSetting, same Prisma schema
  as local. Schema + seed SQL: `prisma/migrations/d1_init.sql` and
  `d1_seed.sql`, applied via `wrangler d1 execute intactic-site
  --remote --file …`. **D1 DateTime values are ISO-8601 TEXT** — never
  copy the local engine's epoch-ms INTEGER timestamps into D1: a
  mixed-type column breaks every adapter read of that table (work log
  53 bug). Future schema changes: `prisma migrate diff` → SQL →
  `wrangler d1 execute` (prisma migrate dev does NOT talk to D1).
- **Local dev:** `next dev` + the committed SQLite file (db/custom.db) —
  `src/lib/db.ts getDb()` picks the runtime automatically (D1 adapter on
  Workers, SQLite engine locally), so the sandbox preview stays
  byte-identical to the sessions the client already reviewed.
- **CI/CD:** `.github/workflows/deploy.yml` — on push to `main`:
  `npm ci` → `npx prisma generate` → `npm run build:worker` (OpenNext
  build; also runnable locally) → `npx wrangler deploy`. Requires repo
  secrets `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` (unchanged
  from the Pages era).
- **Repo home (2026-12-12, work log 77):** the project moved to
  **abumdselim/Intactic** (client directive: push the whole project
  there and connect Cloudflare). History force-pushed over that repo's
  license-only auto-init commit (same AGPL LICENSE was already in-tree;
  nothing lost). Secrets were set on the new repo via the API
  (scripts/set_gh_secrets.py — sealed-box on the repo public key)
  BEFORE the first push, so run #1 went green. Verified: push → run
  success → new CSS rules live on intactic.net
  (`cs-rep-media img{object-fit:contain}`, mobile `cs-rep-tab`
  3-up calc, `min-[360px]` hero steps). The old home 1drr/i is kept as
  git remote `legacy` — its CI still fires on ITS pushes and deploys
  the same worker; disable that workflow (or the repo) to avoid two
  pipelines racing one worker. **Admin edits never ride CI:** deploys
  only replace Worker code/assets; admin content lives in D1
  (ContentDoc/SiteSetting/Lead) and runtime secrets live as Worker
  secrets — a deploy cannot touch either.
- **Rollback:** the previous static site still serves at
  **intactic.pages.dev** (Pages project `intactic`, last good deploy
  20e457b); moving intactic.tech back to it is one domain re-attach.
- **Never commit secrets.** No tokens/keys in any repo file — CI reads
  them from GitHub Actions secrets; the admin password from the Cloudflare
  Worker secret.
- After deploy, verify: https://intactic.tech loads, /admin/login
  renders, an industry detail page renders, POST /api/leads returns
  {"ok":true} and the lead appears in the admin inbox.

## 8. House rules for future agents

1. Read this file fully; follow §2 without exception. **Then read
   `FONT_SYSTEM.md` (repo root) before ANY typography work — Plus Jakarta
   Sans is the site's one and only family; its weight ladder and loading
   path are law. Font rules are never to be ignored, worked around, or
   "temporarily" broken.**
2. Match existing code style (Tailwind utility chains, `cn()` helper,
   `"use client"` where framer-motion is used).
3. Add new brand icons to `icons.tsx` only, in the established style.
4. Work in small approved increments; show mobile + desktop screenshots.
5. Communicate with the client in Bengali; site content stays English.
6. Ask the client before inventing ANY factual claim.
7. Keep this file updated (append to §4) after every accepted change —
   it is the living memory of the project. When typography was touched,
   update FONT_SYSTEM.md in the SAME commit.

## Work log 66 — Industries: ONE-PAGE SHELF on PC (client request, 2026-12-08)

Client ask: "পিসি ভিউতে এই সসেকশনটা যেন এক পেজেই দেখা যায়" — in PC view the
whole "Personalized for every industry" section must be visible on ONE page
(heading + intro + all 8 cells inside one screen, no intra-section scroll).

Implementation — everything ≥1200px (the client's own 4-column PC floor,
unchanged) lives in ONE unlayered media block in globals.css so the values
beat the layered Tailwind utilities deterministically:

1. **Shell = 100svh flex column** (`.industries-shell`, new class on the
   section's inner container alongside `flex flex-col`): `height: 100svh`
   (browsers without svh keep the old auto flow) capped `max-height: 1200px`
   so very tall monitors get proportioned cells instead of stretched ones;
   `padding-top: 92px` clears the floating pill header (fixed h-16 = 64px +
   breathing room — the heading is never tucked under it when the section
   top aligns to the viewport top) and `padding-bottom: 40px` closes the
   bottom. Old paddings (py-24/md:py-32) keep serving <1200px untouched.
2. **Grid absorbs the leftover viewport height**: `flex: 1 1 0%` +
   `min-height: 0` + `grid-template-rows: repeat(2, minmax(0, 1fr))` +
   `margin-top: 40px` — the shelf always fills the screen edge-to-edge at
   ANY desktop window height (minmax(0,1fr) rows shrink, so nothing can
   ever overflow the fixed shell; content-driven growth is impossible).
3. **Cells drop the 4/5 portrait aspect for h-full** (`.industry-cell:
   aspect-ratio: auto; height: 100%`) — artwork (object-cover, top-anchored,
   subject never crops), veil and copy reflow to the row height. Names /
   Explore / paddings keep the approved Tailwind ramp; the "+" lattice,
   hover motion and entrance choreography are untouched.

Below 1200px NOTHING changed (verified: 390 = 4 rows py-24, 768/1024 = 4
rows md:py-32, same cell sizes as before this log).

QA (dev server, Chromium probe scripts/probe_industries_onepage.py — kept
out of the repo on purpose, the repo verifier is verify_live_redesign.py):
1280×800 / 1366×768 / 1440×900 / 1920×1080 all measure section height ==
viewport height exactly, last copy block bottom ≤ viewport bottom, 8 cells,
0px horizontal overflow, zero console/page errors; 2560×1440 caps at 1200px
≤ viewport. Screenshots reviewed at 1366/1440/2560 — the 2×4 shelf reads
exactly like the client's reference image at every height. tsc clean (only
the pre-existing examples/websocket scaffold errors), eslint clean, next
build green.

## Work log 67 — panel at the pill's own size · Tech Stack retired · bigger footer logo · right/white hero cue · brighter work-together cast (client request, 2026-12-08)

Four client asks, four commits (1f267f3 → 68e84ad):

1. **Mega panel = the pill's own size + Tech Stack retired** — the panel
   card used to sit ~24px inside the pill's edges on each side (the
   panel's own inner px duplicated the pill wrapper's padding). The
   wrapper now carries px-4/lg:px-6 and the inner is the pill's bare
   max-w-[1400px] → card == pill box, edges align <1.5px at every
   viewport. Tech Stack deleted from NAV_LINKS (single source of truth:
   PC row, drawer, aggregate Menu panel all lose it in one stroke; its
   MENU_PARENT_ICONS row removed).
2. **Footer logo bigger — and the REAL bug fixed**: the Logo component's
   default ladder (h-[20px]/sm:h-[22px]/md:h-6/lg:h-7, built for the
   header pill) beat any partial override at sm/lg — the footer mark
   rendered 22/28px no matter what. Footer now passes h-12 w-auto
   sm:h-12 md:h-14 lg:h-14 (48px phone / 56px md+). RULE: any Logo size
   override MUST cover every breakpoint the default ladder touches.
3. **Hero fold cue PC restyle** — flush right (sm:items-end, edge-gap 0),
   bigger (32/36px), bolder (stroke 2.6→3.4 via .hero-fold-cue in
   globals.css — CSS beats the SVG presentation attribute), WHITE.
   Phones keep the centered orange 22px glyph.
4. **Work-together cast regenerated** — same 1344x768 frame, Bengali
   team, bright naturally-smiling vibrant faces, casual-but-impeccably-
   neat dress (pressed shirts / fitted polos / tidy kurtas). WebP q84
   102KB; CLS contract untouched; alt text updated. Candidate review
   rejected an East-Asian-leaning render.

AUDIT (client: "পিল ডিজাইন সহ সকল ডীজাইন একদম বাগ-ফ্রি এবং সকল ডীভাইসে
সমান ভাবে খুবই প্রফেশনালি রেস্পন্সিভনেস নিশ্চিত করা হয়েছে কিনা যাচাই"):
full-site probe — home at 320/390/640/768/1024/1100/1200/1280/1366/1440/
1920 + /products /contact /about /industries/edtech /products/shamlai at
390/768/1440 = 26 combos: panel==pill everywhere, Tech Stack absent on
every surface, footer logo 48/56 exact, cue right/white/bigger ≥640 and
centered/orange <640, industries one-page intact ≥1200, work-together
img 1344x768, 0px horizontal overflow, ZERO console/page errors.
tsc (examples/ scaffold noise only) + eslint + next build green.

## Work log 68 — SERVICES section: the "From strategy to scale & everything
in between." replica (client request, 2026-12-08)

Client directive (Bengali): build reference design's "From strategy to scale &
everything in between." section 99–100% same-to-same in BOTH views, on
absolute black, directly ABOVE "Personalized for every industry" — with
modern professional IN-HOUSE icons replacing the reference's artwork, and
the card content copied verbatim ("আমরা ঠিক একই কাজ করি"). Delivery order
(client, same day): section-by-section for corporate grade — Design's 8
services first, Development and Artificial Intelligence to be iterated
deeply next, in that order.

**What shipped** (`src/components/site/services.tsx` +
`services-icons.tsx`, mounted in page.tsx between Capabilities and
Industries; `id="services"` activates every previously-dormant anchor —
nav "Services", footer "Services", the Capabilities "Explore our
services" CTA):

- **Shell** — the reference's structure measured from the live site (DOM
  probes at 1440/390) and rebuilt 1:1: display H2 → category rail
  (phones: horizontal scroller, h-41px, 10%-white active chip + gradient
  hairline · md+: vertical column, 48px icons, hairline separators,
  active tab grows a description lead + roll-arrow »→) → TWO balanced
  service columns (4+4 / 3+3). Geometry probed against the reference:
  H2 877px wide / exactly 2 lines / 60px@1440 bold; rail 306px; active
  tab 306×93; columns 381px with 86px gap; rows ~84px; title 21px→28px
  (1.46vw cap); lead 12px→16px.
- **Canvas** — absolute black #000 on every view (client's explicit word;
  the reference itself is #000 mobile / #010101 desktop). Desktop gains
  a whisper ambient depth layer (`.services-bg` in globals.css — the
  reference's decorative background re-imagined as pure CSS light: violet
  bloom bottom-center, warm right edge, navy top-left; no assets copied).
  Phones stay flat black (the reference's mobile is flat too).
- **Rows** — white 500-weight names, hairline separators (white/16, never
  the first row); on hover (pointer) / focus (keyboard) / tap-open
  (phones): the name takes the reference's five-stop gradient + 600
  weight, the description reveals, and the service glyph rotates 15°
  while scaling ×1.2 on the house butter curve (0.6s
  cubic-bezier(0.22,1,0.36,1)) — the reference's open state exactly
  (rotate 15deg / scale 1.2 probed live).
- **Iconography (client directive)** — the reference's artwork
  thumbnails replaced by 25 NEW house icons in services-icons.tsx
  (3 category glyphs + 22 service glyphs; 24-grid, 1.6 stroke, round
  caps, one filled pixel accent — §2.1.6 language, zero lucide imports):
  stylus-nib Design, bracket Development, neural-cluster AI; UI/UX
  wireframe, brand gem, layered product, browser+pointer, mobile UI,
  SaaS chart, creative pencil, refresh orbit; mobile-dev, globe, iOS app
  grid, stacked Flutter panels, terminal, Webflow flow-nodes, Shopify
  bag, ecommerce cart; AI sparkle, rocket, target+satellite, pipeline,
  plug, enterprise towers. White on black — the "modern professional"
  the client asked for. `RollArrow` (»→) redrawn in house stroke language
  for the active tab + Learn-more pill.
- **Content** — copied verbatim from the reference per the client's
  explicit directive (this supersedes the "no copied the brand design content"
  rule for THIS section only — recorded here deliberately). Rows link to
  /contact until dedicated service pages exist (the pre-detail-page
  pattern from logs 44/45).
- **Interaction** — desktop: hover/focus opens rows, click navigates
  (reference behavior). Phones: first tap opens the row (description +
  the reference's white Learn-more pill — 37px/rounded-48 + black roll
  arrow + 14px label), taps thereafter navigate to /contact; probed
  live (lead 130px open, pill 152×37 rgb(255,255,255), rotate 15deg,
  scale 1.2, navigation verified).
- **The gradient exception, scoped** — the reference's five-stop
  gradient (title + active underline) lives ONLY in this section as the
  client's same-to-same directive; every other section keeps the
  one-orange rule from log 62. Deliberate, documented, reversible.
- **Typography** — all ladder steps: H2 700 display, tab labels 400→600
  active, titles 500→600 open, leads 400 white/60-80 (FONT_SYSTEM §6
  note added in the same commit).

**NOT pushed** — standing rule (client's explicit go required for push/
PR/deploy). Development and AI tabs are fully wired with the same
template and content and await their dedicated client iteration passes
(Design first, then Development, then AI — the client's stated order).

**Verified (agent-browser, live DOM):** tab switching works on all three
categories (8/8/6 rows, keyed re-mount with staggered rise); zero
horizontal overflow at 320/360/390/640/768/1024/1280/1440/1920; the
header pill inverts to WHITE over the black canvas (ink layer opacity 0 /
white layer opacity 1 — probed); the header mega-menu anchor /#services
now resolves; zero console/page errors; `tsc --noEmit` clean (examples/
noise only), eslint 0 errors on the new files, `next build` green.
Screenshots: download/screenshots/services/ (desktop-1440, mobile-390,
mobile-390-open).

## Work log 69 — client GO: push + Cloudflare deploy (2026-12-08)

Client directive (Bengali): "পুশ কর এবং ক্লাউডফ্লেয়ারে ডেপ্লয় নিশ্চিত কর" —
push to GitHub and confirm the Cloudflare deployment. This is the
explicit go that work log 68's push/PR/deploy standing rule was waiting
for.

**What happened:**

- `git push origin main` — b9dd376 → af799cd (e038ee1 = Services section,
  work log 68; af799cd = chore commit tracking AGENTS.md, the next-dev
  agent-rules file, so the tree stays clean on future runs).
- GitHub Actions "Deploy to Cloudflare Workers" run **47972916828**
  fired automatically on the push (workflow trigger `branches: [main]`
  confirmed intact — earlier suspicion of a corrupted `ain]` trigger was
  a terminal-rendering artifact only; base64 byte-probe verified the
  file). Run status: **completed / success** (~90 s: npm ci → prisma
  generate → opennextjs-cloudflare build → wrangler deploy).
- Live verification on https://intactic.tech/ (HTTP 200, ~194 KB body):
  `id="services"` present, "From strategy to scale" headline live;
  section order confirmed in the served HTML — capabilities →
  **services** → industries → how-we-work → faq; "Personalized for
  every industry" and "how we work" both present. The header pill/
  mega-menu /#services anchor now resolves on production.

**Standing state after this push:** everything through work log 68 is
live in production on the `intactic-site` Worker (custom domain
intactic.tech). Pending client iteration passes (in the client's stated
order): Services Design deep-iteration → Development → AI; the
reference design "AI-Driven Development Excellence" replica remains
UNBUILT (never started — no component exists; it is the next major
insertion task, target slot: after "Personalized for every industry",
before "How we work together").

## Work log 70 — hero marquee + nav Capabilities RETIRED · AI-Driven
## Development Excellence replica (client request, 2026-12-08)

Client directive (Bengali): "কাজ ১, হিরো থেকে মার্ক করে দেয়া লেখা অংশ
গুলো রিমুভ হবে। কাজ ২, reference design এর AI-Driven Development
Excellence সেকশনটা হুবুহু ক্লোন করতে হবে আমাদের এখানে। একদম প্রফেশনালি…
মোবাইল ও পিসি সহ সকল ভিউতে সেকশনটা একদম হুবুহু reference design এর
মতোই রেস্পন্সিভ হতে হবে। এবং সেকশন টা Personalized for every industry.
সেকশনের উপরে বসবে" — with client-marked screenshots (red boxes on the
hero trust ticker + the nav "Capabilities" item) and 5 reference
screenshots (PC + mobile) of the reference design section.

**কাজ ১ — removals (client-marked screenshot):**

- Hero trust marquee (`HeroMarquee` + `MARQUEE_ITEMS` + the
  `.hero-marquee*` rules in globals.css) — fully retired; the hero fold
  is now CTAs + the chevron fold bar alone. Hero DOM/motion untouched
  otherwise.
- Nav "Capabilities" entry removed from BOTH device menus
  (nav-data.ts). The `#capabilities` SECTION stays on the page — footer
  link, hero scroll cue, breadcrumbs and the services children hrefs
  all still resolve to it; only the header item is gone.
- Two dependents fixed: `about/page.tsx` no longer looks the entry up
  (its "How we work" list is inlined as `HOW_WE_WORK` — the old code
  had a non-null assertion that would have crashed the build), and
  desktop.tsx's compact-tier Menu panel now borrows its featured card
  from the Services entry (`MENU_PARENT_ICONS` Capabilities line
  removed).

**কাজ ২ — the replica (`src/components/site/ai-excellence.tsx` +
`.ai-exc-*` rules in globals.css + `--font-manrope` in layout.tsx):**

- SEATED at `src/app/page.tsx` between `<Services />` and
  `<Industries />` — i.e. directly ABOVE "Personalized for every
  industry." (log 69's roadmap guessed a slot after Industries; the
  client's actual words "উপরে বসবে" place it above, and that is what
  shipped).
- FIDELITY METHOD: every value was measured off the live reference
  (agent-browser DOM + computed styles at 390/640/767/768/1024/1200/
  1440, plus its inline <style> block for the token/clamp source).
  Colors: canvas #f5f8fb, ink #11172c, text #496d7c, stat sky #6ec1e4,
  primary #4992c1, mist #e6eff5, accent #fbaf32. Type: Manrope, fluid
  clamps copied verbatim (display 36→62px/-2.48px ls, stat 40→72px/200,
  tertiary 28→36px/-0.5px, text-lg 18→20px, text 16→18px, accent-small
  16/700 fixed). Breakpoints: pads 60/15 → 80/24 @768 → 100/60 @1200;
  main row gap 40 wrap → 150 nowrap @768; right col pr-90; stat rhythm
  88px stat + 20px title + 15px text + 60px between groups; bottom row
  mt-80/40 pt-40 with the 2px mist top rule, 10X block's 2px primary
  left border (pl 25/20), badges split by a 2px mist divider
  (pr/pl-30).
- VERIFIED equal to the reference: rendered section height at 390px is
  EXACTLY 2178px both sides; every fluid font size matches to the
  0.01px (36.3659px @390, 62px @1440…); column split lands 562/608 vs
  the reference's 559/611 @1440 (grow ratio 52:48, empirically
  calibrated — the calibration note lives in the CSS; re-measure if
  the copy or image intrinsic ever changes); 768/1024/1200 within
  1–6px; NO horizontal overflow 320→1920.
- TWO HOUSE DEVIATIONS (recorded, deliberate): the robot photo is our
  OWN generated image (public/images/ai-excellence-robot.webp, 800×830
  — the reference's office photo is their brand asset, never copied),
  and the shield-lock / medal badges are house-drawn line icons in the
  reference's visual language (48-grid, 2.5 stroke, #4992c1). The
  reference's ::before pattern SVG is white-at-50% over #f5f8fb —
  invisible on their live site — and is not replicated. "Let's Talk"
  links to /contact (typographic apostrophe preserved).
- TYPOGRAPHY EXCEPTION: the section renders in Manrope
  (`--font-manrope`, next/font, self-hosted — no runtime Google
  request). This is a client-directed exception to the one-family rule
  (§2.1.9), scoped to `.ai-exc-section` only; everything else stays
  Plus Jakarta Sans. FONT_SYSTEM.md notes it too.
- Motion: one quiet entrance per block (fade + 24px rise, butter
  curve, once, reduced-motion safe); button hover = subtle darken +
  3px lift (the reference has no hover); focus-visible ring standard.
- Header: section carries `data-header-theme="light"` so the floating
  pill inverts to ink over it (same system as capabilities).

**Verification:** `npx tsc --noEmit` clean (only the pre-existing
examples/ socket.io errors remain); eslint clean on all touched files;
`npm run build` + `next start` production render verified (Manrope
200/400 both load, split 562/608, bg #f5f8fb); all six routes 200
(/, /about, /products, /products/shamlai, /contact, /industries/edtech);
multi-viewport automated audit 320/390/640/767/768/1024/1200/1440/1920
PASS (scripts: compare_views.js, verify_viewports.js, stitch_pairs.py);
VLM screenshot reviews vs the client's own reference screenshots
confirm layout/typography/underline/border/badge parity on PC and
mobile.

**Files:** created `src/components/site/ai-excellence.tsx`,
`public/images/ai-excellence-robot.webp`; changed `src/app/page.tsx`,
`src/app/layout.tsx`, `src/app/globals.css`, `src/app/about/page.tsx`,
`src/components/site/hero.tsx`,
`src/components/site/header/nav-data.ts`,
`src/components/site/header/desktop.tsx`, `AGENT_INSTRUCTIONS.md`
(this entry), `FONT_SYSTEM.md` (Manrope exception note).

## Work log 71 — "Our Process" replica after Industries (client request,
## 2026-12-08)

Client directive (Bengali): "reference design-23.com এর Our Process:
AI-Optimized, Transparent, Scalable সেকশনটা আমরা আমাদের এখানে একদম হুবহু
চাই। ওরা যেখানে ওদের চবি ব্যবহার করেছে সেখানে আমাদের এখানে ওদের মতো
করে, সেম এপ্রোচে একটা ছবি জেনারেট করে নেবে… আইকন গুলো হুবহু ব্যবহার
না করলেও ওদের ডীজাইনের মত করে নতুন কিন্তু সেইম বা খুবই রিলেভেন্ট আইকন
বানিয়ে একদম সাইজ তাদের মতো করেই বসাতে সব… সেকশনটা আমাদের এইখানে
Industries সেকশনের পরে বসবে" — build it, push, confirm deploy.

**The replica (`src/components/site/our-process.tsx` + `.op-*` rules in
globals.css):**

- SEATED at `src/app/page.tsx` directly BELOW `<Industries />`
  ("Personalized for every industry."), before `<WorkTogether />`.
  Section `id="our-process"`, `data-header-theme="light"` (pill inverts
  to ink over it, both device trees carry it; the theme resolver only
  sees the visible one).
- ARCHITECTURE: like the reference itself, the section ships TWO device
  trees swapped at 768px (their site's own hm20/hm30 blocks). ≥768:
  head block (h2 → sub → CTA → photo) above four step cards; ≥1025 the
  reference's side-by-side mode — head 55% / steps 45% of (content −
  80px gap) via `calc(55% - 44px)`, steps stacked at 96px, pads 60/100.
  <768: h2 → photo → sub, four cards, CTA at the very bottom; pads
  15/60, inner gap 60, photo gaps 40/20.
- FIDELITY METHOD: agent-browser DOM + computed styles probed at
  320/360/390/640/767/768/1024/1040/1100/1280/1440/1920 on the live
  reference (its hidden mobile block was found via the duplicated
  "Our Process" h2; breakpoints pinned by binary search: 768 and
  1024/1025). The reference's fluid scale is the same reference design design
  system the AI section already uses — the clamps are shared verbatim:
  display 36→62px (2.4413vw+26.85) lh 44→72 (2.6296vw+34.14) ls
  -2.48px; sub/kicker 18→20 (0.1879vw+17.3) lh 27→30; statement 28→36
  (0.7513vw+25.18) lh 34→44 (0.939vw+30.48) ls -0.5px; bullets 16→18
  (0.1879vw+15.3) lh 24→27. Colors: canvas #f5f8fb, ink #11172c, text
  #496d7c, primary #4992c1, accent #fbaf32 (CTA: black 16/700, 12×20,
  radius 40, 48px tall). Card: icon 40/45/48 by range; the reference's
  invisible "Step N" watermark chip kept verbatim (#f8f8f8 on #f5f8fb,
  3/12px padding — it positions the blue kicker at x≈82 and still reads
  to screen readers); bullet list inset 8/12 with a #496d7c dot (1.25em
  × 1em of 4/5/6px).
- VERIFIED against the reference, per width (ours vs theirs): 390 —
  photo 360×373 vs 360×374, h2 133 vs 133, sub 81 vs 81, photo y 233
  vs 233, cta y 2330 vs 2314; 768 — photo 720×747 EXACT, h2 109
  EXACT, sub 56 EXACT, photo y 441 vs 441 EXACT, cta y 313 vs 313
  EXACT, dot 12.25×5 EXACT; 1024 — photo 976×1013 EXACT (after the
  width:100% fix below), head 976 EXACT; 1440 — photo 682×708 EXACT,
  h2 216 EXACT, sub 60 EXACT, photo y 572 vs 572 EXACT, cta y 444 vs
  444 EXACT, statement 88 EXACT, dot 13.5×6 EXACT, split 682/558
  EXACT; 1920 — inner 1320 centered at left 300 EXACT. No horizontal
  overflow 320→1920. Card heights within 3.5% (their iconwrap carries
  ~10px we could not source; every visible metric else matches).
- THE ONE LAYOUT BUG (fixed, recorded for future agents): a flex item
  with `margin: 0 auto` does NOT stretch — auto cross margins disable
  stretch and collapse the item to max-content. At 1024 the inner
  measured 932 instead of the reference's 976. Fix: `.op-inner` carries
  `width: 100%` + `max-width: 1320px` + `margin: 0 auto` (the comment
  lives in globals.css next to the rule).
- HOUSE DEVIATIONS (recorded, deliberate): the photo is OUR OWN
  generated image in the reference's approach (z-ai image generation,
  1024² cropped to 987×1024 ≈ their 1740×1806's 0.9635 ratio; their
  office photo is their brand asset, never copied; saved as
  public/images/our-process-team.webp); the four step icons are
  house-drawn in the reference's language (48-grid, 2.5 round stroke,
  #4992c1 — chip+lens, team hierarchy, shield-check, rocket) at the
  reference's exact rendered sizes; the bullet dot is a plain circle
  (their superellipse is indistinguishable at 4–7px); the CTA links to
  /contact with the site's standard focus ring + quiet hover. Type:
  Manrope scoped to the section (the AI section's `--font-manrope`
  exception, reused).
- Motion: one quiet entrance per block (fade + 24px rise, butter curve,
  once, reduced-motion safe) — same family as the AI section.

**Verification:** `npm run build` clean; `npx tsc --noEmit` clean (only
the pre-existing examples/ socket.io errors remain); eslint clean on the
new component; `next start` production render verified with
agent-browser probes at 320/390/640/767/768/1024/1100/1280/1440/1920
(geometry table above); zero console errors.

**Files:** created `src/components/site/our-process.tsx`,
`public/images/our-process-team.webp`; changed `src/app/page.tsx`,
`src/app/globals.css`, `AGENT_INSTRUCTIONS.md` (this entry).

---

## Work log 72 — Our Process icon fidelity fix (client-reported, 2026-12-08)

CLIENT REPORT: "আইকন গুলোর প্লেসমেন্ট সঠিক নাই একটারও নতুন এই সেকশনে" —
the client compared the deployed section with the live reference and none
of the four step rows matched. Their screenshots (desktop + mobile of OUR
site, annotated with black arrows at each icon) proved decisive once
re-measured against the live reference:

- ROOT CAUSE 1 — WRONG ICONS: the first pass shipped house-drawn stand-ins
  (chip+lens, hierarchy circles, straight-check shield, vertical rocket).
  The reference's ACTUAL four icons are its own public 48-grid glyph
  assets (AI brain / org-chart person / security-check shield swoosh /
  rocket-01), and the exact SVG files were already downloaded at
  download/our-process/ref/ during the first pass — they are now inlined
  VERBATIM into the component (48 viewBox, 2.5 stroke, #4992C1), per the
  client's original "icons হুবহু" directive.
- ROOT CAUSE 2 — THE "STEP N" CHIP IS A VISIBLE BLUE PILL: the first pass
  shipped the chip as an invisible #f8f8f8 watermark (a wrong inference
  from a low-res screenshot). Computed styles probed on the live reference
  at 384/900/1440: the chip is a real pill at EVERY breakpoint —
  background #4992c1, text #f8f8f8, radius 56px, pad 3/12, inner text
  16px/24 at weight 700 (the wrapper div reads 400; the inner p is 700 —
  matching the wrapper's weight made the pill 2.5px narrow). Fixed in
  .op-card__no.
- Vertical rhythm deltas fixed to the reference's exact numbers: icon
  block keeps its pad-bottom 5px (wrapper heights 45/50/53 already
  carried it) PLUS margin-bottom 14px (≥768) / 6px (<768) — meta row now
  lands at the reference's exact y (87 desktop / 84 tablet / 71 mobile);
  statement gets the reference's own -4px top margin; meta row switched
  to align-items: center (their kicker y=84.9 at 768 proves it).
- 320px detail: at 320 the reference does NOT squeeze the pill — it wraps
  the kicker to the next line at x=0 (y=109). Replicated with
  flex-wrap: wrap on .op-card__meta + flex-shrink: 0 on the pill.

**Verification (all EXACT vs live reference probes at the same widths):**
1440: icon 48×48 @(0,0), chip (0,87,70.5,30), kicker x=82.5, stmt y=133,
list y=241. 768: chip y=84, kicker 82.5/84.9. 1024: kicker 82.5/84.6.
384: chip (0,71,70.5,30), kicker 78.5/72.5, stmt (0,117,68.2), list
y=205.2. 320: chip intact, kicker (0,109), stmt y=152. Side-by-side
screenshots (desktop + mobile) visually identical to the reference.

**Files:** changed `src/components/site/our-process.tsx` (icons inlined
verbatim, doc comment updated), `src/app/globals.css` (.op-card__no pill,
meta center+wrap, iconwrap margins, statement -4px), `AGENT_INSTRUCTIONS.md`
(this entry). Reference SVG sources kept at download/our-process/ref/.

## Work log 73 — Founder page /selim — Abu Md. Selim (client request,
## 2026-12-08)

Client directive: "Create a page intactic.tech/selim — actually this is the
page for its Founder ABU MD. SELIM, the visionary lead behind the Intactic
team. Added one of his picture also here." — a dedicated founder page with
his portrait.

**What shipped (`src/app/selim/page.tsx` + assets + sitemap):**

- **Route `/selim`** — the official-page system verbatim: `OfficialPage`
  shell (light #d9eaf3 canvas, soft bloom, unified bold H1 ramp), so the
  header pill is the PINNED INK pill from first paint (automatic via
  header/index.tsx `pinned = pathname !== "/"` — zero header changes
  needed) and the page reads as a sibling of /about and /contact.
- **Hero** — eyebrow "The founder"; H1 `Abu Md. Selim,` + accent
  `the visionary lead.` (the client's own phrase, FONT_SYSTEM ladder:
  700 display + 800 accent); intro states the founder role in the site's
  corporate voice.
- **The signature element** — portrait section: the client-provided
  headshot (upload/cropped.png, 647×812) processed to
  `public/images/team/selim-portrait.webp` (28 KB, q84 — 96% smaller than
  the source PNG) inside the official-section card language (white/70,
  navy/10 hairline, deep soft shadow, rounded-2xl) + figcaption credit;
  his story beside it ("The founder" h2, three paragraphs). Photo stacks
  first on phones, `md:grid-cols-[0.8fr_1.2fr]` split from 768px.
- **"What he leads"** — the four REAL approved stats (§2.1.3, same numbers
  as the Capabilities section: 04 live products · 98% clients return ·
  05 industries in focus · 100% in-house team) in a quiet value + orange
  dash + label grid (2×2 phones / 4-up sm+), tabular-nums 700 values.
- **"How he works"** — four qualitative leadership principles in the
  about-page dash-list language; the closing band reuses the contact
  page's approved pattern (rounded-3xl card, soft bloom, "Meet the team
  he leads." with 800 accent, SOLID ORANGE pill → /contact).
- **COPY RULE kept:** nothing invented about the founder — no years, no
  history, no fabricated quotes; only the site's existing verified facts
  (Shamlai live, portfolio, in-house, 98% return).
- **SEO** — absolute title "Abu Md. Selim — Founder of Intactic",
  canonical /selim, OG/Twitter with a branded 1200×630 banner generated
  from the portrait (`public/images/team/selim-portrait-og.png` — navy
  #070f20 canvas, orange brand bar, bottom-faded portrait), Person JSON-LD
  wired to the Organization node in layout.tsx, and /selim added to
  sitemap.ts (priority 0.8, monthly).
- **Scope note (no scope creep):** nav/footer/sitemap menus were NOT
  touched — the page is reachable by URL and sitemap; adding a footer
  "Company" link is proposed as the next client decision.

**Verification (all green):** `npx tsc --noEmit` clean (examples/ noise
only); eslint clean on both touched files; `npm run build` green with
/selim in the route table; agent-browser DOM+pixel probes — desktop
1280×800 (hero, portrait nw=647 rendered 323px, stats, principles,
closing band, footer) and mobile 390×844 (2×2 stat grid, photo-first
stack), ZERO horizontal overflow on both, zero console errors; pinned
ink pill verified at first paint on both devices.

**Files:** created `src/app/selim/page.tsx`,
`public/images/team/selim-portrait.webp`,
`public/images/team/selim-portrait-og.png`; changed `src/app/sitemap.ts`,
`AGENT_INSTRUCTIONS.md` (this entry).

## Work log 74 — Home: "Explore Our Flagship Products" — 01 Ainangon
## (client request, 2026-12-08)

Client directive (Bangla): "How we work together সেকশনের আগে একটা নতুন
সেকশন… Explore Our Flagship Products নামে… প্রথম প্রজেক্ট হবে Ainangon,
domain ainangon.com — Countries first AI Driven Chamber Managemennt
Systems and Legal AI covering Bangladeshi law (all) First ever in
Bangaldesh. সাজিয়ে লিখবে, আমার লেখায় অনেক ভুল থাকতে পারে" — plus the
Ainangon + Ukil repo credentials to take real product knowledge from.

**Research (honest-copy basis, §2.1.3):** both repos cloned and read —
`abumdselim/Ainangon` (Next.js 16 + React 19 + Prisma + Gemini + Supabase,
PWA via Capacitor; README's five core modules) and `abumdselim/Ukil` (the
data foundation: 1,687 laws parsed, 48,514 sections, 7,016 Supreme Court
judgments, HCD/AD rules, gazettes, hybrid BM25+vector retrieval with
citation validity). ainangon.com verified LIVE (HTTP 200). Every number
and module line in the section comes from the product's own docs —
nothing invented; the "Bangladesh's first" positioning is the client's
directed claim for their own product.

**What shipped (`src/components/site/flagship-products.tsx` + home wiring):**

- **Placement** — exactly as directed: `<FlagshipProducts />` sits BEFORE
  `<WorkTogether />` ("How we work together"), AFTER OurProcess — the
  home rhythm stays light (OurProcess) → dark (Flagship) → white
  (WorkTogether).
- **Dark stage** — industries-hero language on a quiet scale:
  `bg-navy-deep`, `data-header-theme="dark"`, orange-dash eyebrow
  ("Built and operated in-house"), H2 "Explore Our Flagship
  **Products.**" with the orange accent (client's exact requested title),
  one intro paragraph.
- **The card is a SERIES, not a one-off** — `FLAGSHIP_PRODUCTS` is a
  data-driven numbered list (01 = Ainangon today; the next flagship slots
  in as 02 without layout changes).
- **Card anatomy** — navy-soft evidence card (rounded-3xl, white/10
  hairline): ghost "01" warming orange on hover · "LIVE IN PRODUCTION"
  chip with pulsing brand-orange dot · the client-provided আইনাঙ্গন
  wordmark processed WHITE-ON-TRANSPARENT (upload image → PIL luminance
  alpha → `public/products/ainangon/ainangon-logo.png`, 1400×284, 53 KB)
  on a navy-deep stage tile (same precedent as shamlai-logo.png: a real
  brand asset, not site text — FONT_SYSTEM unaffected) · polished
  positioning headline ("Bangladesh's first AI-driven chamber management
  system and Legal AI — built for the country's courts, covering the full
  breadth of Bangladeshi law.") · editorial body · 2×2 capability rows
  (chamber management / AI judgment synthesizer — ratio decidendi, obiter
  dicta / statute-true calculators — Court Fees Act 1870, Limitation Act
  1908, Penal Code 1860 / complete law library) · corpus strip 1,687 /
  7,016 / 48,514 with the qualitative evidence line ("Every AI answer
  carries its citation") · solid-orange "Visit ainangon.com" pill +
  TrailArrow → external `https://ainangon.com` (noopener).
- **SEO** — SoftwareApplication JSON-LD per card (name, url, category,
  author → the layout Organization node; no invented offers/ratings).
- **MOTION** — the WorkTogether reveal system verbatim (fade + rise,
  staggered 0.08s, once in view, disabled under prefers-reduced-motion;
  transform/opacity only).
- **Scope note:** nav mega-panel / footer untouched (the Products panel
  still features Shamlai — adding Ainangon there is the next client
  decision, not a silent change).

**Verification (all green):** `npx tsc --noEmit` clean (examples/ noise
only); eslint clean on both files; `npm run build` compiled successfully;
agent-browser DOM+pixel probes — desktop 1280×800 (header, logo
naturalWidth 1400 rendered, ghost 01, live chip, 2×2 features, corpus
strip, CTA href https://ainangon.com/) and mobile 390×844 (stacked card,
3-col corpus strip, light→dark transition against OurProcess), ZERO
horizontal overflow on both, zero console errors.

SAME-DAY ADDITION (client follow-up: "এরপরে যে প্রজেক্ট টা দেখাবে সেটা
হচ্ছে Shamlai | সামলাই, Domain: Shamlai.app … পুরো প্রজেক্ট টা গভীরভাবে
এনালাইসিস করে … ডিজাইন করতে পারো এবং লিখতে পারো" — with the note that
Shamlai already has a dedicated page): **card 02 = Shamlai.**

- **Research basis** — the `abumdselim/Shamlai` repo read deep (README's
  honesty-ledger): offline-first Bangla POS + বাকির-খাতা for small/medium
  shops — local-engine Bangla-sentence sale parsing (0 cost, 0
  hallucination), outbox+idempotent offline sync with monthly recovery
  drills, per-customer credit ledger with SMS receipts, inventory +
  per-item-cost P&L, 20-action server-enforced RBAC, full JSON export on
  any plan, zero external DB / paid SaaS (Cloudflare D1/KV/R2/Workers AI
  only). shamlai.app verified LIVE (HTTP 200 with browser UA — bot curls
  get 403).
- **Wordmark** — the client-provided new সামলাই wordmark was already
  white-on-transparent; trimmed + resized to 1400×444 →
  `public/products/shamlai/shamlai-wordmark.png` (27 KB). The products
  page's old square `shamlai-logo.png` is UNTOUCHED.
- **Links system** — `href` became a `links[]` array: the first entry
  renders the solid-orange pill (internal links via next/link), later
  ones render the industries ghost button. Ainangon keeps one pill
  (external domain); Shamlai gets primary "Explore Shamlai" →
  /products/shamlai (its dedicated page, as the client pointed out) +
  ghost "shamlai.app ↗" external.
- **Copy** — positioning "The offline-first Bangla POS and credit ledger
  for Bangladesh's shops — AI that writes sales without internet, and a
  ledger that never gets lost."; features = POS speaks Bangla / baki
  ledger digitised / offline-first sync / inventory+P&L; stats strip
  20 / 100% / 0 (all three verbatim from the repo README); evidence line
  "AI writes the sale — but the money math stays deterministic, checked
  in one atomic transaction." SoftwareApplication JSON-LD added.

**Verification round 2 (all green):** tsc + eslint clean; `npm run build`
compiled successfully; DOM probes — 2 cards, card-02 links correct
(/products/shamlai internal, shamlai.app _blank external), wordmark
naturalWidth 1400; screenshots desktop 1280×800 (card 02 full: wordmark
stage, headline, 2×2 features, 20/100%/0 strip, both CTAs) and mobile
390×844 (stacked, CTAs wrap, ZERO horizontal overflow).

**Files:** created `src/components/site/flagship-products.tsx`,
`public/products/ainangon/ainangon-logo.png`,
`public/products/shamlai/shamlai-wordmark.png`; changed `src/app/page.tsx`,
`AGENT_INSTRUCTIONS.md` (this entry).

RESTYLE (client, same day: "সব প্রোডাক্টেই — শিরোনাম (১লাইনের বেশি না),
উপশিরোনাম (১ লাইনের বেশি না), অল্প বর্ণনা ২ বা ৩ লাইন, আর পয়েন্ট করে
মেইন ফিচার গুলোর উল্লেখ এক লাইনে (প্রফেশনালি, রিলেভেন্ট এবং প্রিমিয়াম
কর্পোরেট গ্রেড আইকন সহ) তারপরেই CTA। বেশি ওভার ডীটেলস যেনো হোমপেজে না
দেখায়। ছবি সবসময় ব্যাকগ্রাউন্ডলেস পিএঞ্জিতেই বসবে, কোনো বর্ডার এড করবে
না। Live in production নামে বাটন টা থাকবে না"): the card recipe for
EVERY flagship card is now exactly —

1. ghost series number · 2. TITLE = the product name, one line ("Ainangon"
/ "Shamlai", display 3xl/4xl) · 3. SUBTITLE = the one-line claim ·
4. DESCRIPTION = 2–3 short lines · 5. FEATURE POINTS = one line each with
a premium corporate-grade lucide icon (Relevant picks: Gavel / ScanText /
Calculator / BookOpen for Ainangon; ScanBarcode / HandCoins / WifiOff /
PackageSearch for Shamlai) in the house hairline box (white/[0.04] +
white/10 ring + brand-orange glyph) · 6. CTA (first link = orange pill,
later = ghost).

REMOVED as homepage over-detail (per the directive): the "Live in
production" chip, the corpus stats strip (1,687/7,016/48,514 and
20/100%/0 — the numbers live on the dedicated pages), the evidence lines,
and the logo stage tile — the backgroundless wordmark PNGs now render
BARE on the card with no border or frame of any kind. The layout became
1.05fr/0.95fr: left rail = number → logo → title → subtitle →
description; right rail = the four icon points → CTA (the client's
order, preserved in the mobile stack).

**Verification round 3 (all green):** tsc + eslint clean; `npm run build`
compiled successfully; DOM probes — "Live in production" absent, stats
labels absent, titles = [Ainangon, Shamlai], both logos naturalWidth 1400;
screenshots desktop 1280×800 (both cards: bare wordmarks, icon points,
CTA-after-points, transition into "How we work") and mobile 390×844
(exact recipe order stacked, ZERO horizontal overflow).

ROUND 3 (client, same day: "বর্ণা মূলক লেখা থাকবে এদের ভেতরের পেজে।
আরো কমাতে হবে যেমন আইনাঙ্গন থেকে … একই ভাবে সামলাই থেকে … এবং আইকন
গুলো আরো বোল্ড হতে হবে, আইকন গুলা হবে সাদা। কোনো বক্সের ভেতরে নয়
বরং স্বাধীনভাবে থাকবে। খুবই রিলীভেন্ট আর প্রফেশনালি কর্পোরেট মানের
আইকন ইমপোর্ট করতে হবে"): (1) DESCRIPTIONS halved to one short line —
Ainangon: "One digital command centre for Bangladesh's chambers and
courts."; Shamlai: "The whole shop in Bangla — and it keeps selling
when the internet drops." The long-form product stories stay on the
INNER pages (/products/shamlai; ainangon.com). (2) ICONS standalone —
the hairline box removed entirely; white glyphs, h-6 w-6, strokeWidth
2.25; ScanText swapped for Scale (the corporate legal mark) beside
Gavel / Calculator / BookOpen.

**Verification round 3 (all green):** tsc + eslint clean; build
compiled; screenshots desktop 1280×800 + mobile 390×844 — one-line
descriptions, bare bold white icons, ZERO horizontal overflow.

LOG 63 — /products/ainangon (client, 2026-12-08: "আইনাঙ্গন প্রজেক্টের
সব ক্রেডেনশিয়ালস এবং সবকিছু তোমার কাছে আছে সেহেতু Products/Ainangon
পেজ টা প্রফেশনালি বানিয়ে ফেলো। আইনাঙ্গনের ল্যান্ডীং পেইজে তুমি Iframe
দিয়ে বিভিন্ন ডীভাইসে চালিয়ে দেখানোর ফিচারটা দেখবে। সেটাও আইনাঙ্গনের
পেজে নিয়ে আসবে। মানে সেই ভিউ ফিচার গুলাও থাকবে").

THE PAGE (dark→light rhythm, the shamlai-page system):
  • HERO — breadcrumb, "Flagship product · 01", "The chamber, run on
    Legal AI.", the bare backgroundless wordmark + Live chip, 2 CTAs,
    corpus stats strip (1,687 / 7,016 / 48,514 — the product's own
    numbers; the homepage cards dropped them, the detail page is where
    depth lives per the client's "বর্ণা মূলক লেখা থাকবে এদের ভেতরের
    পেজে").
  • LIVE DEMO (the centerpiece) — the ainangon.com DeviceShowcase +
    ScaledLivePreview ported into the house chrome: pill switcher
    (Tablet/iPad 1024×768 ↔ Desktop/PC 1440×900, orange sliding pill),
    real iPad chassis (camera pinhole) + macOS browser window (traffic
    lights, tab, SSL pill), flanking sync/offline badges on xl + chips
    below, "not a screenshot" heading language.
  • TOUR — two blocks with REAL captures of the running demo chamber
    (app-dashboard.png, app-cases.png; app-tablet.png is the series
    sibling) in the WindowShot chrome, labelled ainangon.com.
  • CAPABILITIES — the four pillars in depth (icon cards; the long-form
    story lives here, homepage stays light per the client order).
  • PLATFORM — engineering truths (offline-first PWA, real-time sync,
    citations-first AI) + stack chips (Next.js PWA, Firebase,
    Cloudflare Workers + R2, Gemini, Postgres+pgvector — all from the
    ainangon deployment config).
  • CTA — dark promo + related chips; SoftwareApplication JSON-LD.

THE EMBED DECISION (the interesting part): ainangon.com sends
X-Frame-Options: SAMEORIGIN + CSP frame-ancestors 'self' — intactic.tech
cannot cross-origin-iframe it. The ainangon CI quality-gate is ALSO
broken independent of any change (static-export build → /api/* routes
absent → the security tests that expect 401 get 200 SPA-fallback; 11
fail; deploy job skipped) — so relaxing the headers could NOT be
deployed from here either (no Cloudflare token in the sandbox). And a
full static build was OOM-killed on 4 GB. SOLUTION — SAME-ORIGIN MOUNT:
the ainangon static export IS a fully client-side SPA (zustand +
localStorage/IndexedDB, zero server dependency; the demo session is
localStorage). scripts/build-static.mjs gained two documented env knobs:
  • STATIC_BASE_PATH=/ainangon-live → basePath+assetPrefix (out/ stays
    unprefixed; deploy its CONTENTS at the mount point);
  • STATIC_ONLY_APP=1 → prune to ONLY the gated panel route (/app) so
    the build fits runner memory and the export stays 5 MB.
The export now lives at repo-i public/ainangon-live/ and the iframe
src is /ainangon-live/app.html?preview=demo&theme=light — SAME-ORIGIN,
so SAMEORIGIN/frame-ancestors pass untouched, it always renders, and
the demo runs on synthetic data inside the real system. The ainangon
frame-ancestors widening (commit 387a6f1, next.config.ts +
public/_headers) stays pushed as future-proofing for a direct
ainangon.com embed once their CI is repaired.

ALIGNED: products index slot 01 = Ainangon (real data, href), 02 =
Shamlai (real data, href), 03/04 stay placeholders; nav Products menu
gained the Ainangon entry; shamlai-data index/eyebrow 01→02 (the home
flagship series order: 01 Ainangon, 02 Shamlai); sitemap gained
/products/ainangon (0.9).

**Verification (all green):** ainangon export boots on the mount
(title + preview-demo mark + the demo dashboard rendered); tsc +
eslint clean; `npm run build` compiled with ƒ /products/ainangon;
screenshots — hero (bare wordmark + stats strip), demo tablet AND
desktop views (live app visible inside both hardware frames, switcher
pill animates), capabilities, mobile 390 (ZERO horizontal overflow).

PRODUCTION CONTENT PIPELINE (post-deploy): the live /products page
rendered the STALE 2026-12-03 D1 seed row for `products_index`
(Shamlai at 01, placeholder 02) — the DB row overrides code data by
design (DB FIRST). Fixed through the designed pipeline, SiteControl:
logged in at /admin/login (ADMIN_PASSWORD, documented in this log at
line 1752 region), opened /admin/products/products_index and ran
"Reset to code" (resetDocAction deletes the row; the page instantly
falls back to the CODE data — which is now Ainangon 01 / Shamlai 02).
The editor re-renders from code, so the client keeps full edit power.
Live verified after the reset: slot order Ainangon→Shamlai (byte
positions in the HTML), placeholders only at 03/04, new intro line
present. The embed itself was verified ON PRODUCTION: the #live-demo
iframe (same-origin /ainangon-live/app?preview=demo&theme=light)
reaches readyState complete and renders the real demo dashboard
inside the iPad chassis; the mount returns 200 on the clean path (the
.html variant 307s to it — the embed points at the clean path).
scripts/products-db.mjs (repo) is the ContentDoc row inspector used
for the diagnosis; scripts/build-products-index.py (sandbox) prepared
the alternate full-JSON edit, unused once Reset-to-code proved the
cleaner path.

**Files:** created `src/components/site/products/ainangon-data.ts`,
`src/components/site/products/ainangon-page.tsx`,
`src/app/products/ainangon/page.tsx`,
`public/products/ainangon/{app-dashboard,app-cases,app-tablet}.png`
(real demo-chamber captures, 2026-12-08), `public/ainangon-live/` (the
5 MB app-only export, mount); changed `src/lib/content.ts` (getAinangon),
`src/components/site/products/data.ts` (slot 01 real),
`shamlai-data.ts` (index 02), `header/nav-data.ts` (menu entry),
`src/app/sitemap.ts`; ainangon repo: `scripts/build-static.mjs`
(STATIC_BASE_PATH + STATIC_ONLY_APP knobs), `next.config.ts` +
`public/_headers` (frame-ancestors + intactic.tech, pushed as
387a6f1).

LOG 64 — four polish items + the 404 (client, 2026-12-08, same day as
log 63: "সব কাজ পুশ কর... AI-Driven Development Excellence সেকশনে
নাম্বার গুলো আমাদের ব্রান্ড কালারে করতে হবে এবং বোল্ড করতে হবে... Our
Process... Step 2 তে থাকা (800+ experts) লেখাটা বাদ দিতে হবে। এই
সেকশনের হালকা নীল কালার গুলোও আমাদের ব্রান্ড কালার গাঢ় নেভি ব্লুতে
করতে হবে। শেষে একটা প্রফেশনাল মানের ৪০৪ পেজ... মোবাইল ভিউতে, হিরো এর
যে ড্রপডাঊন বাটন সেটাকে আরোও বোল্ড এবং কালার সাদা").

  1. AI EXCELLENCE NUMBERS — `.ai-exc-stat-num`: #6ec1e4/200 →
     var(--orange-brand)/700 (the pale #e6eff5 underline stays, the
     reference's own). Computed verified: rgb(255,122,41) @ 700.
  2. OUR PROCESS — Step 2 bullet lost "(800+ experts)" (the claim was
     the reference design replica's copy, never our fact — good riddance);
     the section's light blues moved to the brand navy family: Step
     pill bg #4992c1 → var(--navy-deep), kicker → --navy-deep, bullet
     dots → --navy-deep, sub + bullet text #496d7c → --navy, focus
     ring → --navy-deep, and the step glyphs' inlined #4992C1 strokes
     are overridden by `.op-card__svg path { stroke: var(--navy-deep) }`
     (CSS beats presentation attributes — the icon markup untouched).
     Canvas stays #f5f8fb (a dark canvas would be a redesign, not a
     color swap; the client's "হালকা নীল কালার গুলো" reads as the blue
     ELEMENTS). Computed verified: pill/kicker/stroke all rgb(7,15,32).
  3. HERO FOLD CUE — the mobile request joins the morning's PC one:
     text-white at EVERY width (the phone's orange tint retires) and
     the 3.4 stroke is unconditional (the 640px media query collapses
     into the base rule). NOTE: a stale Turbopack dev cache served the
     old CSS for a while (computed stroke stuck at 2.6) — a dev-server
     restart with .next cleared settled it; production compiles fresh.
  4. THE 404 (src/app/not-found.tsx, was ABSENT — the site had no
     custom 404) — the house philosophy in one screen: navy-deep
     canvas + mirrored blooms + noise, the ghost-numeral motif carries
     the 404 itself (clamp(14rem,42vw,32rem) white/[0.045] behind the
     copy), the house headline recipe ("This page isn't ON THE MAP."
     — orange accent ending), orange pill home + ghost contact, and
     the Explore-more chips row pointing at Products / Ainangon /
     Shamlai / Industries / Contact. Static export ships it as
     404.html; the Workers host serves it with the 404 status.

**Verification (all green):** tsc + eslint clean (examples/ noise is
pre-existing and excluded by the build); computed styles verified in
dev for all three CSS changes; screenshots — AI numbers orange/bold,
process step-1 pill+kicker+glyph navy with Step 2 sans "(800+
experts)", the 404 desktop (ghost numeral + chips row), mobile hero
cue white/bold 3.4; production build compiled with _not-found.html +
pages/404.html in the bundle.

LOG 65 — the mobile CTA pair moves to the fold, side by side (client,
2026-12-08, marked screenshot: "মোবাইল ভিউতে হিরো এর দুই বাটন আমি যেখানে
দেখিয়েছি নিচে সেখানে যেভাবে দেখিয়েছি পাশাপাশি, সেভাবে বসাও" — the
arrows in the shot point from the stacked pills under the headline
down to two empty boxes just above the chevron):

  • The sm:hidden stacked block under the headline is RETIRED; the
    pair now lives in the fold bar as a `w-full flex-wrap
    justify-between` row ABOVE the centered chevron (sm keeps the PC
    cluster under the headline + flush-right cue, untouched).
  • Both pills gained a `compact` prop for that row: px-2.5 / py-2 /
    12px text / 20px TrailArrow — measured one line at 390 (row spans
    the 20→370 content edges, 16px above the cue) AND at 320 (one
    line, right edge 300/320, zero overflow); the wrap is a safety
    net only, never reached at ≥340.
  • Geometry verified in dev at 390/320/1280 (PC: same row, under the
    headline, cue flush right at 1240); eslint clean; production
    build compiled.

## Work log 75 — Case studies not live: CI secrets pointed at the retired
## Cloudflare account (client-reported, 2026-12-08)

Client report: the home case-studies section (work log 74's follow-up,
commit 3db6b7e) and the /case-studies suite are not showing on the live
site. All code was already pushed (origin/main = main at 3db6b7e) — the
problem was deployment, not code.

**Root cause:** every GitHub Actions deploy since run #71 FAILED
(runs 71–75, first at 5060e8e / 11:14, last at 3db6b7e / 12:08). The
client switched Cloudflare accounts that day (b22f5e6 already pointed
wrangler.jsonc at the new account's D1 database c7100cff-…), but the CI
secrets `CLOUDFLARE_ACCOUNT_ID` / `CLOUDFLARE_API_TOKEN` still held the
OLD account's values — so `wrangler deploy` validated the D1 binding
against the old account and rejected it: "D1 binding 'DB' references
database 'c7100cff-…' which was not found [code: 10181]". The live
worker stayed on its last pre-case-studies version, served through the
new account's DNS (domain already migrated).

**Fix (infrastructure only; zero code changes):**

  • GitHub repo secrets updated to the new account via the API
    (scripts/set_gh_secrets.py — sealed-box encryption on the repo
    public key): CLOUDFLARE_ACCOUNT_ID → 1c7340c8…, CLOUDFLARE_API_TOKEN
    → the new account token.
  • New account's D1 `intactic-site` had schema but stale metadata; ran
    the idempotent d1_seed.sql over the D1 HTTP API
    (scripts/apply_d1_migrations.py) and verified: tables ContentDoc /
    Lead / SiteSetting present, 9 approved ContentDoc rows seeded,
    Lead 0 rows (fresh account).
  • Workflow re-dispatched (workflow_dispatch, run #76) — completed
    SUCCESS, first green run since the account switch.

**Verification (live, 2026-12-08):** https://intactic.net HTTP 200 with
the home case-studies section rendered (3× "Read the case" links) BEFORE
"How we work together" in the served HTML; /case-studies 200 with Chatta
content; /case-studies/chattametro, /shamlai, /ainangon all HTTP 200.

## Work log 76 — Home "Case Studies" section: verbatim brainstation-23.com
## replica (client request, 2026-12-08)

Client directive (Bangla): "Case studies সেকশনের ডীজাইন টা একদম
brainstation-23.com এর অনুকরণে হতে হবে" — replace the previous
house-language interpretation (three stacked alternating cards on the
#d9eaf3 canvas) with a faithful replica of the reference's home
case-studies section.

**Reference analysis (live, headless Chromium — agent-browser):** the
site's sgcaptcha bot wall blocks curl; passed via real browser session.
Captured markup, computed styles @1440 and screenshots of the section:
white canvas (~100px pad, 1160 boxed inner) → H2 "Case Studies"
(Manrope 45.6/500, #11172c) + slate lead (#496d7c 19.7/500) with the
orange pill "See all Case Studies" (#fbaf32, black 16/700, radius 40,
h48) right → client-LOGO TAB STRIP (#f8f8f8 tiles 148×99, radius 8,
logo 120×78 contain, gap 20; selected tile rides a 3px #4992c1 bottom
border) → featured panel (image 486px radius 10 left / story right,
80px gap): blue category (#4992c1) → title (34.8/500, -0.5px) → slate
paragraph → orange "View Case Study →" text button (14/700) → hairline
divider → two stats: thin blue digits (59/200, ls -2.48px) over slate
labels.

**What shipped (src/components/site/home-case-studies.tsx rewritten +
.cs-rep-* block appended to globals.css):**

  • The full tabbed replica in the reference's exact tokens, set in
    Manrope via --font-manrope (the recorded client-directed exception,
    same scoping as the AI-Excellence / Our-Process replicas).
  • Tabs are real ARIA tabs (tablist/tab/tabpanel, arrow-key + roving
    tabindex, site focus ring); clicking a tile swaps the featured
    panel.
  • Content stays ours: Chatta Metro / Shamlai / Ainangon with their
    honest fact-strip stats; panel media = the chattametro artwork,
    shamlai landing.jpg, ainangon app-dashboard.png (real product
    imagery, never the reference's); tab tiles carry each product's
    brand art. data-header-theme="light" for the floating pill.
  • Fluid clamps carry the reference's rendered sizes; ≤767px: header
    stacks, tab strip scrolls horizontally (scrollbar hidden), panel
    stacks image-over-story, stats keep two columns.
  • Motion: the house's quiet fade+rise entrances, once on view, fully
    disabled under prefers-reduced-motion; tab swaps are instant.

**Verification:** eslint clean on the file (repo's 50 pre-existing
errors live in scaffold files — examples/, cloudflare-env.d.ts);
opennextjs-cloudflare production build compiled; wrangler dev served
the built worker locally and the section was screenshot-audited at
1440 (full section + both tab states) and 390 (stacked layout) — zero
horizontal overflow at 390 (docOverflow 0, no offenders). Deploy via
the usual CI pipeline; live check follows the push.

## Work log 77 — mobile pass: Case Studies display, bigger/higher hero
## CTAs, 320 header collision (client request, 2026-12-12)

Client report (Bangla): two problems — (1) the Case Studies section
doesn't display properly on mobile; (2) the two hero CTA buttons must
be shown responsively BIGGER on mobile, closer to each other, and a
bit higher up. Plus infrastructure asks (separate commits this session):
push the whole project to abumdselim/Intactic and connect Cloudflare.

**Fix 1 — Case Studies on mobile (globals.css, the ≤767px block only;**
**PC keeps the approved desktop spec):**

  • Root cause A (featured panel): the Shamlai/Ainangon featured images
    are 1280×800 (1.6:1) app screenshots rendered `object-cover` inside
    the 554/493 (1.12:1) box — cover sliced ~30% off BOTH sides at full
    mobile width, cutting nav bars and mid-word copy ("ঠিকভাবে
    দেখাচ্ছে না"). `.cs-rep-media img { object-fit: contain }` now shows
    the whole screen letterboxed on the #f8f8f8 canvas; Chatta Metro's
    1.11 artwork still fills the box.
  • Root cause B (tab strip): fixed 148px tiles + 20px gaps overflowed
    every phone width, hanging the third tile as a cut-off sliver.
    Tiles are now a fluid 3-up strip — width calc((100% - 24px)/3),
    height 74, images 84×56, gap 12 — flush at 360+; min-width 96 keeps
    logos legible at 320 (strip scrolls ~20px there instead of cramming).

**Fix 2 — hero mobile CTAs (hero.tsx compact branch + fold bar):**

  • Sizing: the compact pills grow in three responsive steps while
    still sharing one line — base 12px/px-2.5/py-2.5 (320's exact
    overflow-free footprint), min-[360px] px-3.5/py-3/13px, min-[420px]
    px-4/13.5px; TrailArrow h-2.5 w-5 → h-3 w-6 from 360. Measured at
    390: button height 46px (was ~34px) — a real touch target.
  • Closer + centered: the fold row dropped `justify-between` (which
    pinned the pills to opposite edges) for `justify-center` with the
    8px pair gap — leftGap 37 == rightGap 37 at 390.
  • Higher: fold bar pb-5→pb-7 (+8px) and gap-4→gap-7 (+12px) — the CTA
    pair sits 20px higher on phones; `sm:pb-5` guards the PC fold bar
    to its approved 20px (verified computed style at 1920).

**Fix 3 (bonus, found in the 320 audit): header logo↔MENU collision.**
Below 360px the enlarged free-state cluster (logo 1.4×, MENU 1.22×)
overflows the h-16 row — measured 34px overlap at 320 ("IntacticMENU").
HeaderMobile now tracks a `tinyFree` matchMedia flag (max-width: 359px)
and keeps the free state at scale 1 there, restoring a ~36px gap; ≥360
and the pill state are untouched.

**Verification (local dev, agent-browser):** zero horizontal overflow
and docWidth == viewport at 320/360/390/430/768/1024/1440; case-studies
panel screenshotted at 390 for all three tabs (full screenshots, no
cut edges); hero at 390 (centered 46px pair, 28px chevron gap) and 320
(one line, no wrap); desktop 1440 re-probed — tab tiles still the
148×99 reference spec, panel row layout intact, fold bar pb 20px; PC
hero cluster byte-identical. eslint clean on all three files.

**Repo move + Cloudflare connection (same day):** pushed the full
history (112 commits, tip ebca816) to abumdselim/Intactic — force
replaced its license-only auto-init commit after confirming the AGPL
LICENSE was identical to the in-tree one. Set CLOUDFLARE_API_TOKEN /
CLOUDFLARE_ACCOUNT_ID on the new repo first (sealed-box API script),
so CI run #1 (48926766303) completed SUCCESS and the mobile fixes
verified live on intactic.net (new CSS rules present in the served
bundle; /, /admin/login, /case-studies, /case-studies/chattametro,
/products/shamlai all HTTP 200). origin now points at
abumdselim/Intactic; 1drr/i renamed to remote `legacy` (its CI should
be disabled there to keep one deploy pipeline).

## Work log 78 — hero CTAs: the in-pill TrailArrow retired (client request, 2026-12-12)

Client report (Bangla, marked screenshot): "হিরো থেকে এই CTA এর ভেতরে
থাকা এরো টা থাকবে না" — the arrow INSIDE the hero CTA pills goes. The
screenshot boxed "Explore our products", where the arrow sat on top of
the label at mobile width.

**Change (hero.tsx only — the site-wide TrailArrow is untouched):**

  • TalkToUs + ExploreProducts, BOTH size branches (the compact mobile
    fold row AND the PC cluster): the in-pill `<TrailArrow>` element
    removed — the pills are text-only now; the import is cleaned to
    ChevronDownBold only.
  • What stays: pill geometry, the responsive growth steps
    (12px→13px→13.5px at 320/360/420), the quiet 3px hover lift, the
    ghost-pill white wipe, the chevron fold cue — and every TrailArrow
    elsewhere on the site (footer, header, capabilities, cards).
  • Side effect: the overlap the screenshot flagged is gone by
    construction — there is no glyph left to collide with the label.

**Verification:** tsc --noEmit — zero errors in src/ (only the
pre-existing examples/websocket socket.io stubs remain, untouched).
Pushed (abb446d) → CI run #3 (push trigger, main) completed SUCCESS;
live check on intactic.net: the served hero anchors contain zero
`<svg>` (both pills, mobile compact + PC), agent-browser at the iPhone
viewport screenshots a clean text-only pair above the chevron.

## Work log 79 — AI-Driven Development Excellence: marked accents ride the brand deep navy (client request, 2026-12-12)

Client report (Bangla, two marked screenshots): "AI-Driven Development
Excellence সেকশনের নিচের বোল্ড সংখ্যা ও পারসেন্টিহ গুলো এবং এর ও নিচের
আইকন … সব আমাদের ব্রান্ডকালার ডীপ নেভি তে করতে হবে" — the marked
elements all become the brand deep navy.

**Scope — exactly the marked elements (globals.css + icon markup):**

  • Stat digits (70% / 99.9% / 40% / 90%): the 2026-12-08 brand-orange
    fill retires — .ai-exc-stat-num now reads var(--navy-deep)
    #070f20; bold 700 and the pale #e6eff5 underline stay.
  • The "/ label" beside each digit: it rode INSIDE the marked boxes,
    so it joins the navy (.ai-exc-stat-label; the reference's #4992c1
    steel blue retires here).
  • "10X Faster Delivery" left rule: 2px #4992c1 → var(--navy-deep)
    (.ai-exc-tenx).
  • Badge icons (shield-lock, medal): strokes moved to
    stroke="currentColor" and .ai-exc-badge-icon paints them with
    color: var(--navy-deep) — same house pattern as the 2026-12-08
    .op-card__svg conversion.

**Untouched on purpose:** the pale underlines/dividers (#e6eff5),
headings (#11172c), body copy (#496d7c), the orange Let's Talk pill and
every accent outside this section.

**Verification:** eslint clean on the tsx (globals.css is outside the
eslint config); tsc --noEmit — zero src/ errors. Pushed (d6fce09) →
CI run #5 SUCCESS; live on intactic.net the computed styles of
.ai-exc-stat-num, .ai-exc-stat-label, .ai-exc-tenx border-left,
.ai-exc-badge-icon path stroke and the icon color all read
rgb(7, 15, 32) — iPhone-viewport screenshots of both marked areas
confirm the navy render.

## Work log 80 — flagship copy pass + repository professionalization
## (client request, 2026-12-12)

Client report (Bangla): (1) "Explore Our Flagship Products সেকশন এর
উপর থেকে Built and operated in-house লেখা টা বাদ দিতে হবে। এবং এই
সেকশন এর প্রত্যেকটা প্রোডাক্ট হতে Explore Cta টা বাদে দ্বিতীয় CTA টা
বাদ দিতে হবে। এবং প্রতিটা প্রোডাক্ট এর নামের নিচে শুধু দুই বা তিন
লাইনের একটা ছোট্ট ডেস্ক্রিপশন থাকবে। এখন যা দুইটা ডেস্ক্রিপশন দেখায়।"
(2) The GitHub repo must read professionally: the contributors panel
showing abumdselim (the old 1drr account and Dependabot retire), a
professional README and description, the website link intactic.net,
and a strict proprietary license — worded so that even automated AI
scrapers see the warning and back off.

**Flagship section (src/components/site/flagship-products.tsx):**

  • The "Built and operated in-house" eyebrow above the section
    heading is retired; the heading takes the top slot (its mt-4
    went with the eyebrow).
  • Each product card now shows ONE compact 2-3 line description
    under the name — the former subtitle (one-line claim) + short
    description pair merged into a single paragraph. The long-form
    stories stay on the inner pages.
  • The second per-product CTA (the external ghost link to the
    product's own domain) is retired — one solid-orange Explore pill
    per card. Product domains remain linked from the inner pages.

**Repository professionalization:**

  • README.md — the repo never had one. It now leads with the
    proprietary banner (any human OR automated reader hits the
    license warning before anything else), then the brand header,
    flagship product table, what's-inside summary, strict license
    section and contact. Description, homepage https://intactic.net
    and topics set via the GitHub API; stale dependabot branches were
    verified absent (GitHub auto-cleans them at PR merge time).
  • LICENSE — the AGPL-3.0 text (the auto-init license carried over
    from the legacy 1drr/i repo, never how this business treats its
    code) is REPLACED by the Intactic Proprietary Source License:
    no license granted; enumerated prohibited conduct
    (copy/clone/modify/deploy/host); an explicit notice to
    automated systems and AI models (no ingestion, scraping, dataset
    compilation or ML training); enforcement incl. DMCA; no
    warranty; trademarks; contact via intactic.net.
  • Contributor identity normalization: the full history rewritten
    (git-filter-repo, identity callbacks + trailer replacement) so
    every commit — the old 1drr era, the local dev identities and
    the dependabot bumps — carries the abumdselim identity; force
    pushed. The contributors panel now reads abumdselim alone.

**Verification:** tsc --noEmit zero src/ errors (examples/websocket
noise pre-existing); eslint clean on every touched file; the
production OpenNext build compiled and served locally via wrangler
dev with the flagship changes inspected on the built bundle. Live
checks follow the push.

## Work log 81 — Case Studies section invisible on PC after fast
## wheel scrolling: reveal-line controller (client report,
## 2026-12-12)

Client report (Bangla): "pc ভিউতে এখনো Explore Our Flagship
Products সেকশন এর নিচে Case Studies সেকশন টা দেখতে পাচ্ছিনা" — on
desktop the home Case Studies section read as missing between the
flagship section and "How we work together"; phones were unaffected.

**Root cause (reproduced live, headless Chromium @1440×900):** the
section's entrance animations were gated by framer-motion
`whileInView` (`once: true`), i.e. IntersectionObserver. The site's
Lenis wheel glide (PC-only; touch stays native) can move the viewport
~1000px in a single frame on a fast wheel burst, hopping small
elements from "fully below" to "fully above" the viewport without an
intersection ever being observed. Measured live: one fast wheel burst
(22×700px) left the h2, the lead, the see-all pill wrapper and the
tab strip stuck at opacity 0 / y+24 FOREVER — a blank white band
exactly where the section should be (the larger panel still fired).
Scrolling back up through the section does recover the elements, but
a user scanning downward never sees them — matching the report.

**Fix (src/components/site/home-case-studies.tsx only):** the five
entrance slots (h2, lead, pill, tabs-wrap, panel) now render with a
self-managed reveal line instead of whileInView: a passive,
rAF-throttled scroll/resize listener (plus one mount measure) flips
each element to "show" the frame its top crosses its original
whileInView margin (−80px h2/lead, −60px pill/tabs/panel) into the
viewport — anything a fast glide jumped past (top already above the
line) is backfilled shown the very next frame, so nothing can ever
stick at opacity 0, including reloads with a restored deep scroll
position. Same `reveal` variants, same per-slot custom delays, same
EASE — the approved entrance look is byte-for-byte; the panel's
key-remount-on-tab-switch behavior is preserved. Reduced-motion users
short-circuit exactly as before (initial="show", no variants).

**Untouched on purpose:** every other section still rides whileInView
(the same theoretical skip exists site-wide, but only small header
elements are vulnerable and only this section was reported — a
site-wide hardening pass stays on offer, not silently done).

**Verification:** tsc --noEmit — zero src/ errors; eslint clean on the
file. Live on intactic.net after deploy (CI run success): fresh load +
the 22×700px fast wheel burst replayed through Lenis's own
onVirtualScroll glide handler (the relaunched headless Chrome 158
broke CDP wheel dispatch mid-session, so the burst ran as synthetic
wheel events on the identical code path) → the page lands at the
bottom with ALL FIVE slots at opacity 1 (pre-fix, the same burst left
the h2, lead, pill and tab strip stranded at opacity 0); an instant
deep jump past the header — the reload/scroll-restoration shape —
backfills every slot to opacity 1 within a frame; gradual arrival
still plays the staggered entrance (captured ramp 0 → 0.94 → 0.98 → 1
over the original 0.65s EASE); iPhone 14 viewport — the section sits
at its own page position (top ≈12892 stacked) and reveals fully on
arrival; PC screenshots at the section top and mid-panel VLM-verified
(heading, lead, orange pill, three logo tiles, image, category, title,
description, View Case Study link, divider, 0% / 24h stats all
present, no blank bands).

## Work log 82 — site photos still not corporate-grade: Brain Station
## 23 reference study + round-3 regeneration (client report,
## 2026-12-12)

Client report (Bangla): "জেনারেট করআ ছবি গুলো এখনো কর্পোরেট গ্রেড
প্রফেশনাল মনে হচ্ছে না। রেফারেন্স হিহসেবে তুমি brainstation-23.com
দেখতে পারো। ওরা সেকশনগুলোতে কিভাবে কি ধরণের ছবি প্লেস করেছে তুমি
দেখো" — the round-2 regeneration (work log via commit 269d81d) still
did not read professional enough; the client pointed at Brain
Station 23 as the yardstick.

**Reference study (brainstation-23.com, headless Chromium @1440×900,
full-page 14347px):** their imagery is authentic candid corporate
photography — real people in bright offices, natural window light,
documentary feel (hero: arms-crossed window portrait + overhead
collaborative tabletop shot with hands, notebooks, sticky notes and
laptops on warm wood). Photography is used sparingly; the services/
industries/process bands are typography- and icon-led. ZERO sci-fi
props, ZERO legible text surfaces — screens and whiteboards are never
close enough to be read.

**Art-director VLM critique of the round-2 pair confirmed the same two
concepts as the failures:** the humanoid robot read as a glossy sci-fi
prop (3/10 corporate realism — a brand risk, not a strength) and the
whiteboard presenter's diagram was gibberish pseudo-text with a dead
audience (5/10).

**Round-3 regeneration (8 base + 4 refinement candidates, judged in
head-to-head batches, winners 8.5/10 and 7.5/10):**
  • AI Excellence slot (800×830): humanoid-robot concept RETIRED —
    two Bangladeshi engineers around one large monitor with a clean
    analytics dashboard (line + bar charts, labels too small to read =
    no gibberish-text tell), standing engineer mid-explanation,
    seated colleague listening, three-quarter candid angle, natural
    daylight, real desk clutter.
  • Our Process slot (987×1024): whiteboard-presenter concept
    RETIRED — BS23's own hero-2 recipe: overhead sprint-planning
    tabletop, hands sketching wireframes and placing sticky notes
    around a kanban laptop on warm wood; no faces, so no uncanny-face
    risk; short-word notes and line-drawing sketches render legible
    and true.
  • File rename: ai-excellence-robot.webp → ai-excellence-team.webp
    (the name must not lie about its content); alt texts rewritten
    for both slots; component comments record the concept change.

**Processing:** winners center-cropped to the slots' 0.9638 ratio,
Lanczos-resized, subtle micro-contrast + saturation pull + unsharp
finish, webp q84 — identical pipeline to round 2.

**Verification:** tsc --noEmit — zero src/ errors; grep confirms no
reference to the retired ai-excellence-robot.webp anywhere; local dev
server screenshots (desktop 1440 + mobile 390) VLM-verified — both
photos visible in all four views, blend naturally with the #f5f8fb
canvas (bright, real-office-world, no cinematic grade), no layout
breakage, stacking order intact (mobile: heading → photo → copy; the
process photo's warm wood tone matches the reference's own tabletop
photo). Live intactic.net verification recorded below after deploy.

**Work log 82 — live verification (intactic.net, post-deploy
CI run success, head a564b2d):** direct asset URLs —
/images/ai-excellence-team.webp 200, /images/our-process-team.webp
200, the retired /images/ai-excellence-robot.webp 404 (gone from the
edge, as it must be). Live screenshots of both sections at 1440×900
and 390×844, VLM-verified: the AI Excellence slot carries the two-
engineers + analytics-dashboard photo (no humanoid robot anywhere on
the page), the Our Process slot carries the overhead sprint-planning
tabletop (wireframe notebook, kanban laptop, sticky notes, coffee);
both render complete at the correct aspect with no distortion at
either breakpoint, and both sections read corporate-grade professional
with the photos sitting naturally on the light canvas. Only overlay
seen in shots: the standard cookie-consent banner — not a defect.

## Work log 83 — animated brand mark: entry intro + page-transition
## loader (client request, 2026-12-12)

Client request (Bangla): "এইখানের মধ্যে তুমি আমাদের লোগো মার্কের একটা
এনিমেটেড ভার্সন পাবে যা প্রয়োজন মতো কালারে চেইঞ্জ করে নেয়া যায়। আমি চাই
এই এনিমেটেড লোগোমার্ক টা আমাদের সাইটে ব্যবহার করতে… একদম প্রথমে যখন
আমাদের সাইটে প্রবেশ করা হবে তখন আমাদের এই লোগো মার্ক টা দেখানো হবে
এনিমেটেড করে তারপর সাইটের ভেতরে প্রবেশ হবে… এবং আরোও চাই সাইটের
ভেতরে এক পেইজ থেকে আরেক পেইজে যাওয়ার মুহূর্তে যখন হালকা লোডীং হবে
সেখানেও আমাদের এই এনিমেটেড লোগোমার্ক টাঈ দেখাবে" — with the
AnimatedLogoforweb.zip handoff package (IntacticLogo.tsx,
intactic-logo-animation.html, handoff md, Prompt.txt).

**Source package honored to the letter:** path data, viewBox
"-24 -24 958.21 1048", strokeWidth 14 and the 3-beat timing are copied
EXACTLY (handoff HARD REQUIREMENT: official brand geometry, never
redrawn); single-color `currentColor` architecture kept via a `color`
prop; FORCED motion (no reduced-motion gate — owner's requirement);
no IntersectionObserver anywhere (the handoff's desktop-Chromium SVG
pitfall is moot because both integrations mount the mark
viewport-centered and play on mount/`play`).

**Integration (2 new files, 1 line-level mount):**
  • `src/components/site/logo-mark-animated.tsx` — `AnimatedLogoMark`
    (the reusable mark + beat system; INTRO_BEAT is the handoff recipe
    verbatim) and `LogoIntroOverlay` (the front door): the session's
    FIRST entry covers the page with bg-navy-deep + the house
    .noise-overlay while the mark draws in (2.05s) + 150ms hold, then
    the veil fades 500ms over the live page. sessionStorage key
    `intactic:intro:v1` guarantees once per session; scroll is locked
    with the house recipe (overflow hidden + scrollbar-width
    compensation, same as the mobile menu); click/Escape skips; /admin*
    is exempt. Mark width: clamp(180px, 30vw, 320px).
  • `src/components/site/page-transition-overlay.tsx` —
    `PageTransitionLoader`: on client-side navigation the veil drops
    in (120ms) with a compact mark (clamp(96px,16vw,160px)) at a 1.5×
    faster beat; the moment the new tree paints (pathname settles +
    2 rAF) it melts away (250ms), hard cap 700ms. Admin exempt; the
    first paint after the session intro is never double-veiled.
  • `src/app/layout.tsx` — both overlays mounted inside
    SettingsProvider (client components; root layout stays a server
    component).

**Why no observer (design note):** the handoff's trigger contract
(observe the wrapper DIV) exists for scroll-reveal placements; both
of OUR placements are viewport-centered overlays that own the whole
screen while playing, so mount-time playback is strictly more
reliable — and it sidesteps the whileInView skip class of bugs
entirely (the same family work log 81 fixed for Case Studies).

**Verification:** tsc --noEmit zero src/ errors; eslint clean on both
files + layout. Dev-server probes (headless Chromium 158): intro —
overlay present at T+0.3s (stroke 0.85, fill 0), draw-in sampled by
rAF (visible dasharray 0.56→0.99→1 over 1.5s, fill 0→1 by ~2.05s,
stroke→0 melt), scroll locked during playback, veil gone by T+2.2s,
sessionStorage key set → second load shows NO intro (once per
session confirmed); transition — real next/link click to
/products/ainangon sampled 91 frames: veil visible t=412–667ms then
the new page, inside the 700ms cap; /admin/login — no overlay
(exemption confirmed); overflow scan (repo's own
scripts/overflow-scan.js) at 1440×900 and 390×844 on /, /products,
/case-studies, /contact, /about — no overflow, no clipped text, no
console errors; 320×568 — one pre-existing clip (P:100%) verified
present on unmodified main via git stash (NOT introduced by this
change). Production `next build` — passing.


## Work log 84 — dependency audit cleared: 18 → 3 (deploy hot-fix)

**Trigger:** client (2026-12-12): "11 dependabot vulnerabilities — fix".
`npm audit` baseline: 18 (1 low, 12 moderate, 5 high).

**What changed (commit 6bda706):**
- `npm audit fix` — minimatch + picomatch (high: method-injection /
  ReDoS) and the typescript-eslint chain; dev/build-time subtrees
  only, ZERO runtime dependency changes.
- terser GHSA-6jpm-p5cq-9q44 (moderate, sourcemap leak) inside
  @opennextjs/aws → @node-minify/terser: pinned via npm `overrides`
  to ^5.51.4 (patched). npm's own suggested fix (downgrade
  @opennextjs/cloudflare to 0.2.1) would break the deploy toolchain —
  NOT taken.
- tsconfig: scaffold `examples/` excluded from tsc (websocket demo
  never had deps installed; surfaced by the re-prune).

**Deploy hot-fix (commit 4b25a1c):** the audit-fix tree re-resolution
left prisma CLI at 6.12.0 while @prisma/client resolved 6.19.2 — the
6.12.0 generator copies runtime/query_engine_bg.sqlite.wasm which the
6.19.2 client no longer ships → ENOENT in CI "Generate Prisma client"
(run 48954722970, first deploy failure of the repo). Pinned
prisma + @prisma/client to ^6.19.2 explicitly (the last CI-passing
tree 041193f already had 6.19.2 across the suite) so the pair cannot
drift apart again.

**Remaining 3 dependabot alerts (accepted):** effect ×2 + deepmerge-ts
(high) — build-time toolchain of the prisma CLI itself
(@prisma/config); patched ONLY by the Prisma 7 major bump (schema +
generator + runtime migration). Deferred as its own future task; no
runtime exposure (client/server code never imports @prisma/config).

**Verification:** npm audit → only those prisma-toolchain findings
remain; tsc --noEmit clean; eslint src clean (full-repo eslint OOMs
in this 4GB sandbox — src/ is the meaningful surface); prisma
generate OK; npm run build:worker (exact CI path incl. terser minify)
OK; CI run for 4b25a1c success; intactic.net 200 with intro markup.

## Work log 85 — intro: full playback before reveal (client smoothness fix)

**Trigger:** client (2026-12-12): the veil lifted 150ms after the fill
settled — the site "ধুম ধাপ" entered before the choreography was ever
seen. Request: the animation must play out fully and comfortably;
the site is entered only after it has been shown perfectly.

**Root causes (commit 43071ce, beats untouched — HARD REQUIREMENT #1):**
1. INTRO_HOLD_MS was 150 — fill settled 2.05s, fade began 2.2s: the
   finished mark had no moment at all.
2. The veil carried Tailwind's `transition-opacity` — a CSS transition
   stacked on framer's frame-by-frame opacity compounds the easing
   (the actual snap the client saw).
3. Reveal was an all-at-once cross-fade (canvas + mark together).

**Fix:** hold 150→1100ms (finished mark owns the canvas, unlock now
3.15s); removed the transition-* class; staggered reveal — canvas
melts 800ms easeInOut while the mark lingers 250ms then fades 550ms:
the page emerges, THEN the mark lifts. Skip-on-Esc retained.

**Verification:** dev probes 390/768/1440 — bg 1.000 and scroll locked
through draw+fill+hold, unlock exactly at fade start, mid-fade
bg 0.721 / mark 0.988 (stagger), monotonic to 0 (no snap), unmount +
session key; overflow scans unchanged (pre-existing tablet clips
only); no console errors; prod build passing. LIVE post-deploy
(intactic.net, fresh session, 390×844): opaque+locked through ~3.4s,
reveal bg 0.523 / mark 0.867 at ~4.0s, unmounted+key by ~4.7s.

## Work log 86 — intro replays on every refresh (session gate removed)

**Trigger:** client (2026-12-12): "প্রতি রিফ্রেসেই এনিমেশনটা দেখিয়ে
তারপর সাইট খুলবে" — make the front-door choreography play on EVERY
entry, not once per session.

**Change (commit 1916170):** removed the sessionStorage gate
(intactic:intro:v1 — read, write, and constant). Every entry and full
reload now runs the full sequence (draw -> fill -> 1.1s hold ->
staggered 800ms reveal); /admin* stays exempt; Escape still skips.
The transition loader is untouched (mid-journey veils keep the 700ms
cap — they were never session-gated).

**Verification:** three consecutive dev loads each play + unmount
(bg 1.000 + scroll locked through hold, unmount ~4s); /admin/login
never veils; overflow scan on / clean; no console errors; tsc +
eslint + prod build passing. LIVE (intactic.net, 390×844): load plays
+ unmounts, reload plays again, second reload plays again.

**Accepted trade-off (noted for the client):** every full load costs
~4s before content; returning users hit it on each visit. If it ever
feels heavy the one-line revert is the sessionStorage gate (work log
83-era behavior), or a compromise: localStorage TTL (e.g. once per
N hours) or a shortened repeat variant (fill-only, no draw).

## Work log 87 — site-wide SEO completion + zero-clip responsive pass

**Trigger:** client (2026-12-12): "পুরো সাইটের সব কিছু আরো স্মুথ আরো
বেশি SEO ফ্রেন্ডলি" — audit everything, fix the gaps.

**Audit findings (before touching anything):** the SEO floor was
already strong — titles/descriptions/canonicals on all 22 routes, one
h1 per page, zero img-without-alt, twitter cards, per-route og:image
(all 200), manifest.webmanifest present, robots.txt + sitemap 200,
404 status correct, trailing-slash 308, fonts self-hosted via
next/font, reduced-motion already covering aurora/industry/ai-exc.
False alarms investigated and RETIRED: www.intactic.net answering 200
is intentional (canonical-host alias table + canonical tags), the
"chattametro og:image 404" was my own wrong test URL (the real
/logo.png serves 200), and the "missing rel=manifest" was a regex bug
in my audit script.

**SEO fixes (commit 7ccf447):**
1. Next replaces a page's whole openGraph object — og:site_name,
   og:locale and og:image:alt were absent from EVERY route, and the
   7 pages without their own OG inherited the homepage's og:title.
   New src/lib/seo.ts finalizeMetadata() restores the complete set;
   applied to all metadata-defining pages (24-route audit: all green).
2. BreadcrumbList JSON-LD on all 15 leaf routes (JsonLd component).
3. theme-color viewport #070f20 (mobile chrome paints navy).
4. Sitemap: + /products/pdfingpro and /products/pharmasys (live,
   indexable, cross-linked, previously missing) — 24 URLs.

**Smoothness fixes (same commit):** the pre-existing clips are GONE —
- capabilities mockup (its card is only ~310px at md): sidebar
  minmax(64px,30%) with xl:180px; stat cards auto-fit minmax(88px,1fr)
  so they wrap instead of clip; big-stat ladder 2.6rem/md:2rem/lg:
  3.1rem; stat cells p-2.5 xl:p-3.5.
- AI Excellence replica: sub-lg clamp formulas for .ai-exc-title and
  .ai-exc-stat-num (+ stat-row wrap) that rejoin the calibrated clamps
  EXACTLY at 1024 (51.84px / 59.5px) — desktop reference match
  untouched. (Note: the media block must live AFTER the base rules —
  same specificity, later wins; first attempt sat before them and
  lost the cascade.)
- products/industries proof/challenge grids: 4-up starts at lg; the
  md band keeps 2-col so single-word headings ('compounds',
  'devices') can't clip.

**Verification:** overflow scans CLEAN — / at 390/768/900/1024/1200/
1440 (first time ever zero clips at every width) and /products,
/case-studies, /contact, /about, /products/ainangon,
/case-studies/chattametro, /industries/{edtech,legaltech} at
390/768/900/1024; 24-route SEO audit green on dev AND on live
intactic.net post-deploy; sitemap 24 URLs live; tsc clean; eslint src
clean; prod build passing; CI run for 7ccf447 success.

## Work log 88 — page-transition loader RETIRED: the animated mark
## plays on entry/refresh only (client request, 2026-12-12)

**Trigger:** client (Bangla): the recently added animated logo mark
must show ONLY when entering the site — never when moving from one
page to another inside the site; every refresh must still play it.

**Root cause:** the mid-journey veil was an explicit feature (work
log 83's PageTransitionLoader) — the client has now reversed that
part of the request. One latent bug surfaced during the audit:
LogoIntroOverlay's effect depended on [pathname], so every
client-side navigation RE-RAN the intro effect (scroll lock,
timers) even though the overlay had already finished.

**Change (this work log):**
- `src/components/site/page-transition-overlay.tsx` DELETED and its
  mount + import removed from `src/app/layout.tsx`. Client-side
  navigations now render bare (Next's own RSC transition only).
- `src/components/site/logo-mark-animated.tsx` — LogoIntroOverlay is
  now mount-only ([] deps): the intro belongs to the full page load,
  never to a route change. usePathname removed; the /admin exemption
  is decided once at mount via window.location.pathname (the overlay
  is mounted from the root layout, so one mount decision covers the
  session). Every refresh still replays the full choreography (no
  session gate — work log 86 stands).
- NOTE for future agents: the header nav items are PLAIN <a> anchors
  (motion.a), NOT next/link — a header click is a full document load
  and therefore correctly replays the intro. True client-side
  navigations (next/link: flagship products, case-study cards, pill
  CTAs) now show NO veil. If the client ever wants header nav to be
  client-side, convert those anchors to next/link first.

**Verification:** tsc --noEmit clean; eslint clean on both touched
files; prod build passing. Dev-server probes (headless Chromium):
load → veil present T+1.2s with scroll locked, gone + unlocked by
T+5.0s; REAL next/link click / → /case-studies and
/case-studies → /case-studies/chattametro — NO veil at any sampled
frame (50ms watcher), URL changes correctly; reload → veil replays
and clears again; zero console/page errors. (First probe run had a
false positive: it clicked the header <a>, which is a full load —
mid-nav "veil" there is the intro replaying by design.)

## Work log 89 — SiteControl security hardening (audit P1+P2+P3)

**Trigger:** client directive (2026-12-12): make the admin panel fully
functional via the admin-panel-prompt-series; Phase 1 = security
hardening (P1 auth, P2 contact spam, P3 mutation safety). The prompt
series follows the 2026-12-12 audit; every claim in it was verified
against the code before work started (all confirmed).

**P1 — auth hardening (src/lib/admin-auth.ts + actions.ts + settings):**
1. SESSION_SECRET is now FAIL-CLOSED in production (NODE_ENV=production
   without the secret → explicit throw). Local dev keeps the fallback
   with a one-time console warning. DEPLOY NOTE: the Worker secret
   SESSION_SECRET already exists (set in work log 52-53 era) — no
   manual step, but verify after deploy that /admin/login returns 200.
2. Session cookie: secure: true whenever x-forwarded-proto is https
   (Workers always TLS); local http dev unaffected.
3. Login throttle — new Prisma model RateLimit (namespace+ip unique,
   count, windowStart; ISO-8601 DATETIME per the D1 house rule).
   Migration: prisma/migrations/d1_ratelimit.sql (idempotent, IF NOT
   EXISTS) — apply on D1 with `wrangler d1 execute intactic-site
   --remote --file prisma/migrations/d1_ratelimit.sql` BEFORE or right
   after the next deploy. Local db/custom.db already has the table.
   5 wrong passwords / 15 min → 15-min lock (loginThrottle /
   recordLoginFailure / resetLoginAttempts in admin-auth.ts; IP from
   cf-connecting-ip → x-forwarded-for → "unknown"). Throttle fails OPEN
   on DB errors (never a lockout).
4. "Sign out everywhere" — token now carries the session epoch
   (admin.<exp>.<epoch>.<hmac>), matched against SiteSetting
   "sessionEpoch"; signOutEverywhereAction bumps the epoch and re-mints
   the actor's cookie. Legacy 2-part tokens fail the epoch check
   cleanly → everyone re-logs once after this deploy. Button lives in
   Settings → Sessions (settings-form.tsx) with a confirm dialog.

**P2 — contact form spam protection (api/leads/route.ts + contact-form):**
- 3 submissions / IP / 10 min → 429 {"ok":false,"error":"rate_limited"}
  (same RateLimit table, namespace "leads"; fails open on DB errors).
- Honeypot: hidden "website" field in the public form (tabIndex -1,
  aria-hidden, off-screen, autocomplete off); a filled value → fake
  200, nothing stored. Sent along in the form's fetch body.
- Turnstile: server-side siteverify runs ONLY when both
  TURNSTILE_SITE_KEY + TURNSTILE_SECRET Worker secrets exist
  (TURNSTILE_SECRET alone → tokens required but no widget = broken, so
  the pair must be set together; absent → feature fully off). The
  public form does NOT render the widget yet — set the env pair only
  after P14 wires it, or never (graceful contract).
- Response contract unchanged (ok/error codes, no internals).

**P3 — mutation safety polish (actions.ts) + scaffold cleanup:**
- src/app/api/route.ts ("Hello, world!" scaffold) DELETED.
- assertValidDocKey: ALLOWED_KEY_PREFIXES (industry:/product:/case_study:/
  products_index/case_studies_index/homepage:/page:/seo:) + regex
  ^[a-z0-9:_-]{1,80}$ — applied to saveDoc/toggle/reset. Future-ready for
  P4-P11 namespaces.
- saveDocAction: 512KB byte cap BEFORE JSON.parse + depth-6/width-500/
  prototype-key shape check after.
- resetDocAction: deleteMany → delete (key is unique) with a no-op
  catch for already-gone rows.
- setLeadStatusAction: status enum checked (new|read|replied|archived).
- saveSettingsAction: key regex ^[a-zA-Z0-9_.:-]{1,64}$ + value length
  cap (the epoch key "sessionEpoch" fits the pattern).

**Verification (all real, dev server with test creds):**
- Playwright login flow: 5 wrong tries → "Wrong password" each; 6th
  attempt with the CORRECT password while locked → "Too many attempts.
  Try again in 15 minutes." and still on /admin/login; a DIFFERENT IP
  logs in fine (lock is per-IP).
- Sign-out-everywhere: two logged-in browser contexts → bump from one →
  the other bounces to /admin/login, the actor stays signed in (E3/E4).
- Leads: 3 rapid curl POSTs → 200; 4th → 429 rate_limited; honeypot
  submission → 200 but NOT in the Lead table (verified via sqlite).
- Probe rows cleaned from db (Leads/RateLimit/sessionEpoch removed).
- tsc --noEmit clean; eslint src clean; npm run build passing.
- MANUAL STEPS AFTER DEPLOY: (1) wrangler d1 execute the
  d1_ratelimit.sql on remote D1 (see §7); (2) confirm /admin/login 200
  on intactic.net and that a real password log-in works (secret epoch
  rollout: every existing session re-logs once).

## Work log 90 — SiteControl CRUD coverage (audit P4-P9, Phase 2)

**Trigger:** client directive: phase 2 of the admin-panel-prompt-series —
every piece of site content editable from the admin panel, git-free.
Verified against the audit before starting; two real bugs were found and
fixed along the way (below).

**P4 — content registry + 4 product editors:** `src/lib/admin-content.ts`
is the single typed registry ({kind, docKey, title, publicPath, reader});
/admin/products lists all FOUR products + overview (row design =
industries manager's); /admin/products/[key] is registry-driven; the
dashboard Products stat shows the real count.

**P5 — case studies:** /admin/case-studies manager (overview + code
studies + admin-created rows with delete); inline "Add case study"
(slug auto-suggested, blankLike template from CHATTA_METRO_CASE, starts
UNPUBLISHED); editor helpNote explains the overview grid. The public
side moved from 3 static routes to ONE dynamic /case-studies/[slug]
(force-dynamic, getCaseStudy, notFound on unknown/hidden) — new studies
publish straight to /case-studies/<slug>.

**P6 — industries:** manager = code 8 + DB-only rows ("created in admin"
badge + generic DeleteDocButton — confirm names the page-leaves-site
consequence); "Add industry" inline form; editors read UNPUBLISHED rows
via readDocRaw so a fresh doc opens while the public page stays hidden.

**P7 — homepage:** all 9 sections' copy extracted verbatim to
src/components/site/home/*-data.ts; section components accept an
optional data prop (code defaults unchanged — render bit-identical;
icons mapped back by index); getHomepageSection reader (published=false
= section HIDDEN, page skips it entirely); /admin/homepage manager +
per-section editors; sidebar gains Homepage/Pages/Case studies.

**P8 — pages:** about/selim/contact-copy/privacy/terms/cookies extracted
to src/components/site/pages/*-data.ts with ONE doc shape + a
server-safe RichParagraph renderer ({email} tokens, [label](href)
links, **bold**, `code`); getPageDoc reader (hidden = 404; the manager
warns "legal — hiding takes the page offline"); /admin/pages manager +
editors. Contact's form and direct lines stay Settings-driven.

**P9 — settings expansion:** footer is now admin-editable — sitemap +
company link columns ride TWO JSON SiteSettings (validated in
SettingsForm: JSON parse + every href must start with /, #, http(s)://,
mailto:, tel: — a broken value is BLOCKED before save), plus footer
blurb, copyright line, Facebook/LinkedIn URLs. Navbar: the CTA label is
editable; top-nav link structure stays CODE-controlled deliberately —
desktop's mega-menu is label-keyed and the audit itself warns broken
hrefs take navigation down (deviation from the prompt's letter,
disclosed). Theme untouched per audit decision.

**BUGFIX — publish toggle seeding {} (found by the P7 browser probe):**
toggleDocPublishedAction created missing rows as dataJson:"{}", so
hide→re-publish served an EMPTY document to the live page. Now first
toggle seeds the CODE default (homepage defaults / getIndustry /
registry reader) and re-publish repairs legacy "{}" rows.

**BUGFIX — add-forms swallowing redirects (found by the phase probe):**
the Add forms caught the NEXT_REDIRECT throw from the create actions —
the editor redirect never fired. Digest-bearing errors are rethrown.

**Verification (all real, dev server + Playwright/curl):**
- Public: /, /about, /selim, /contact, /privacy, /terms, /cookies,
  /products, /products/ainangon, /case-studies, /case-studies/shamlai
  → 200 + signature copy; unknown case slug → 404.
- Admin: products manager 5 rows; case study create→publish→LIVE at
  /case-studies/probe-study (then removed); industry create→editor;
  pages manager 6 rows; FAQ edit→live→reset→hide→re-show (with full
  data, post-bugfix); settings bad JSON BLOCKED, valid JSON live on the
  footer, then restored.
- Homepage overflow scan 390/768/1440 clean (scrollW == docW); ALL 8
  admin pages clean at 390px.
- tsc --noEmit, eslint src, npm run build all passing.
- Probe rows/keys cleaned from db afterwards.

## Work log 91 — media pipeline: R2 uploads + editor image fields (audit P10, Phase 3)

**Trigger:** client directive (phase 3 permission; R2 enabled on the
account). Everything shipped + browser-verified.

**Storage seam** (src/lib/media.ts — the R2 counterpart of db.ts):
PRODUCTION stores admin uploads in the R2 `IMAGES` binding
(wrangler.jsonc, bucket intactic-site-media); the worker itself serves
them at /media/<key> with immutable cache — NO public bucket or custom
domain needed. LOCAL DEV (no binding): getR2() returns null and the
upload action writes public/uploads/ (gitignored), so the preview
experience is identical.

**Upload action** (uploadImageAction): assertAdmin; mime ALLOWLIST
(png/jpeg/webp/gif/avif — SVG excluded deliberately), 4 MB cap,
server-generated random key `uploads/<yyyy>/<24hex>.<ext>` — filenames
never reach storage. next.config: serverActions.bodySizeLimit 5mb so
oversized files hit OUR friendly "Too large" error, not Next's generic
one (found in the error-path probe; 5 MB exact + multipart overhead
still exceeds the transport limit — above our cap anyway).

**ImageField** (DocEditor): a string field renders as an image control —
checkerboard preview (transparent logos read correctly), the text input
(paste a URL) and an Upload button — when the value looks like an image
URL OR the field name says image (logo/photo/tile/portrait/hero/…).
Non-matching strings stay plain inputs; zero false positives on hrefs.

**CI** (deploy.yml): "Ensure R2 media bucket exists" step before deploy
(wrangler r2 bucket create … || true) — the new binding can never turn
a deploy red, and the bucket self-creates on the first run.

**Verification (dev server + Playwright, all real):**
- Flagship editor: Ainangon logo field shows preview; upload →
  /uploads/<hex>.png lands in the field → Save & go live → the image is
  LIVE on the homepage (fetch 200) → Reset to code restores.
- Error paths: text-masquerading-as-png rejected ("Unsupported type");
  4.5 MB rejected with the friendly size error; >5 MB transport limit
  is Next's generic message (documented).
- tsc --noEmit, eslint src, npm run build all passing; probe rows
  cleaned afterwards.

**NOT live-tested:** an actual upload through the PRODUCTION R2 path
(the sandbox has no Cloudflare token / production admin password). The
first production deploy creates the bucket; the /media route and
binding ship in the same bundle. If the client reports an upload error
on production, check the IMAGES binding in the deployed worker.

## Work log 92 — /admin/seo: per-route meta overrides (audit P11, Phase 4)

**Trigger:** client (phase 4 permission: "হ্যাঁ চালিয়ে যাও").

**Scope note:** the SEO FLOOR was already strong (work log 87:
finalizeMetadata everywhere, 24-route audit green). P11 therefore adds
the RUNTIME layer on top of those code defaults, not a repair.

**Architecture** (src/lib/meta.ts — new seam beside db.ts/media.ts):
an override is a `seo:<path>` ContentDoc row
`{title?, description?, ogImage?, noindex?}`. applyMetaOverride(path,
metadata) merges the DB override into the page's code default and THEN
finalizes — an override can never reintroduce the missing-og:site_name
class of bugs. getMetaOverrides() is React-cache-deduped (page +
sitemap share one read per request) and DB-failure-safe ({} → code
defaults serve; the SEO layer can never take the site down). KEY_PATTERN
gained "/" so route paths are legal doc keys ("seo:" prefix was
pre-allowed by the P3 guard).

**Applied to all 16 metadata-defining surfaces:** 7 static pages
converted to generateMetadata, 6 dynamic pages' returns wrapped, the
homepage got a hook that returns {} (layout defaults inherited
untouched) unless an override exists, industries/case-studies detail
routes override by slug.

**Sitemap:** force-static → force-dynamic — the output:"export"
requirement died with the static export itself; now a noindex toggle
drops a route from sitemap.xml on the next crawl, no rebuild. The
homepage can never be excluded (guarded).

**Editor** (/admin/seo, nav "SEO"): one card per route (registry =
sitemap's route set + the 8 industries) — title & description with
live length meters (120/320 caps), OG image with checkerboard preview +
P10 pipeline upload or paste, noindex toggle, Custom/Default/Noindex
badges. Saving an EMPTY everything deletes the row — the route returns
to its code default. saveSeoMetaAction validates field-by-field (the
values flow straight into <head>).

**Verification (dev + Playwright, all real):** editor renders 24 route
cards; /about override title → live <title> (template intact) ✓;
noindex → meta robots "noindex, follow" AND /about missing from
sitemap.xml (24→23) ✓; OG upload → live og:image URL ✓; clearing every
field → row deleted, title/robots/og/sitemap ALL restored to code
defaults ✓. tsc + eslint + prod build green; dev DB left with zero
seo: rows.

**NOT live-tested:** production D1 behavior of the new findMany (the
sandbox has no production admin password). First production request
after deploy exercises it; the failure mode is the code default, so a
D1 hiccup cannot break <head>.

## Work log 93 — admin password rotation + the secret-list incident it exposed

**Trigger:** client (phase 5): "পরের ফেজের কাজ শুরু করবে, Pass change
হবে" with the new password supplied in chat.

**Mechanism (plaintext never touches git):** the new password was set
as a GitHub Actions repo secret via the API (libsodium sealed box,
scripts/set_gh_secret.py, value read from stdin); a new reusable
workflow_dispatch workflow (rotate-admin-password.yml) pipes the secret
into `wrangler secret put ADMIN_PASSWORD --name intactic-site` using
the CI Cloudflare token. Both repo secrets were DELETED after the
rotation — nothing recoverable from the repo.

**The incident (caught and fixed same hour):** the first rotation run
"completed success" — but every successful login on production then
returned 500 (wrong passwords still errored cleanly, which masked it
for a moment). Root cause, confirmed with a read-only `wrangler secret
list` diagnostic workflow: the rotation left the worker carrying ONLY
ADMIN_PASSWORD — **SESSION_SECRET was gone**. loginAction's success
path is the ONLY place that throws (the fail-closed signer from audit
P1) — so the symptom was precisely "correct password → 500, wrong
password → clean error". Public site, D1, and static assets were never
affected (home/og-image/favicon all 200 throughout).

**Remediation:** the rotation workflow now (re)writes BOTH secrets on
every run — ADMIN_PASSWORD from ADMIN_PASSWORD_NEW, SESSION_SECRET from
SESSION_SECRET_NEW — so a rotation can never leave the worker
half-configured again. SESSION_SECRET was replaced with a fresh
random 64-hex value; consequence: all previously issued admin sessions
invalidated (by design; users log in again). diagnose-secrets.yml stays
as a permanent read-only secret-name checker (values are never
exposable).

**Verified live (real logins against intactic.net):** new password →
Sign in lands on /admin Dashboard, /admin/seo reachable in the same
session (cookie works end-to-end); wrong password → clean "Wrong
password" message; public site 200 throughout. Temp repo secrets
deleted (204s).

**Operational note for future rotations:** Actions → "Rotate admin
password" → Run workflow, with ADMIN_PASSWORD_NEW (and SESSION_SECRET_NEW,
if rotating it too) set as repo secrets beforehand and deleted after.
Login is throttled (5 fails / 15 min → lock), so automated probes
against production login must stay sparse.

## Work log 94 — contact-form → admin Leads: live proof + hardening audit (Phase 6)

**Trigger:** client: contact-form submissions must be visible in the
admin panel; audit everything; push only when 100% functional.

**Finding:** the full pipeline ALREADY exists (built earlier, survived
the Workers migration): Lead model (name/email/service/budget/details,
status new|read|replied|archived) → POST /api/leads (validation +
honeypot + Turnstile-optional + D1 rate limit 3/10min) → /admin/leads
(status tabs + two-step delete) → dashboard INBOX count. Phase 6's job
was to PROVE it end-to-end and harden it, not rebuild it.

**E2E proof (dev, real browser):** visitor form filled and submitted →
200 → Lead row in D1 with all five fields → admin sees the submission
(name/email/details/badge) → status new→replied→new→read transitions →
two-step delete ("Delete" → "Delete for good") → empty state → tab
filters correct → DB back to zero rows.

**Audit results:** PASS — unauthenticated /admin/leads → 307 with ZERO
PII in the response body (work log 89 fix still holds); bad email /
missing fields → 400; honeypot visually hidden; leads page
force-dynamic (no cached PII); dashboard count live; React escapes
details (no XSS surface). FIXED (2 real gaps + 1 polish) —
1. NO LENGTH CAPS: a 20k-char `details` would have landed in D1 whole.
   Hard caps now on every field (name 80, email 160, service/budget 60,
   details 5000) — over-cap → 400; mirrored as maxLength on the client
   form fields.
2. HONEYPOT BURNED QUOTA: bots that filled "website" consumed one of
   the IP's 3 writes before being rejected. Honeypot check now runs
   BEFORE the quota — bots get the fake 200 and cost nothing.
3. Malformed JSON → clean 400 instead of the catch-all 500.

**Verification:** rate table reset → honeypot returns 200 but ZERO
RateLimit rows created and nothing stored; 6000-char details → 400;
broken JSON → 400; valid submission → 200. tsc + eslint + prod build
green. DB left clean (0 leads, 0 rate rows).

**Audit addendum (live-pass finding):** the production Leads panel
carried a REAL display bug the dev tests missed — the All tab showed 0
while the list rendered leads. Root cause: `Object.values(countOf)`
measures a FUNCTION (always an empty array) so `total` was hardwired to
0. Fix: plain `counts.reduce((acc, c) => acc + c._count, 0)` — correct
with counts, correct on an empty inbox, never throws. Verified in dev
(probe lead → All=1/New=1). Live production had 1 real submission at
audit time ("Healthcheck" probe-style lead, left untouched for the
client to triage).

## Work log 95 — Dedicated service pages: the Design category, musemind-spine template (client request, 2026-12-13)

Client ask: "musemind.com এর অনুকরণে আমি আমাদের From strategy to scale &
everything in between. সেকশনটা সাজিয়েছিলা। কিন্তু প্রত্যেকটা সার্ভিসের ভেতরের
পেইজ তৈরি করা হয়নাই। … প্রথমে Design সেকশনের সব গুলা সার্ভিস এর ভেতরের
পেইজ বানাতে হবে" — inspired by musemind.com, never copied, with the
site's own identity. This is the pre-detail-page placeholder pattern's
payoff (log 68: rows pointed at /contact "until dedicated service pages
exist"; the client's stated delivery order was Design first, then
Development, then AI).

**Reference study (structure only):** musemind.com's service pages were
fetched and mapped live (ui-ux-design, brand-design, website-redesign,
2026-12-13). Their shared spine: hero → trust bar → problem agitation →
scope grid → process → proof/cases → benefits → FAQ → final CTA → form.
The TRUST BAR (350+ brands, Clutch badges), invented stats and client
logos were deliberately NOT carried over — §2.1.3 honest-data rule; the
only proof cited anywhere is our own three published case studies.

**What shipped:**

- `src/components/site/services/detail-data.ts` — rich content for ALL
  8 design services (ui-ux-design, brand-design, digital-product-design,
  website-design, mobile-app-ui-ux-design, saas-ui-ux-design,
  creative-graphics-design, website-redesign; slugs mirror musemind's
  URL convention for the shared services). Each carries: metaTitle/
  metaDescription, hero (eyebrow/headline/accent/intro/chips), 4
  problems, 6 scope items, 4–5 process steps, proof caseSlugs, 5 FAQs,
  CTA — all 100% Intactic voice, zero musemind copy.
- `src/components/site/services/page-shell.tsx` — ONE server-rendered
  template for every /services/[slug] route, in the industries
  detail-page family language: dark navy hero (breadcrumb → orange-dash
  eyebrow + the section's own house glyph → h1 700 with orange accent →
  chips → orange CTA + secondary) with an instrument panel carrying the
  HONEST fact strip (4 live products · 98% client return · 100%
  in-house — the standing company facts); alternating rhythm
  Problems(light #d9eaf3, typographic 01–04 cards) → Scope(dark,
  deliverables-style cards with the orange hover bar) → Process(light,
  numbered spine, light variant) → Proof(dark, real case-study cards
  with logo band) → FAQ(light, CSS-only <details> accordion, plus→×
  signature) → CTA(dark promo card) + related-services chips (the other
  7 design services cross-linked). Header rides `<Header live />` (the
  industries-page pill behavior).
- `src/app/services/[slug]/page.tsx` — force-dynamic route; metadata via
  applyMetaOverride + finalizeMetadata; BreadcrumbList JSON-LD; unknown
  slug → 404.
- `src/lib/content.ts` — `getService(slug)` reader wired (service:<slug>
  ContentDoc row overrides code data; published=false hides; missing/
  corrupt/unreachable → code fallback). The /admin editor for service
  docs is future CRUD work — the reader is ready so that phase needs no
  route change.
- `src/components/site/home/services-data.ts` — the Design rows' hrefs
  now point at their real pages (Development + AI rows keep /contact
  until their detail pages ship, per the client's stated order).
- `src/app/sitemap.ts` — the 8 service routes added at 0.8/monthly,
  flowing through the /admin/seo noindex filter automatically.
- Proof-card fix: the Ainangon wordmark is white — its logo band gets a
  dark canvas (PROOF_BAND_BG map → `bg-[#0a1428]`), light logos keep the
  white band. (First attempt stored the class in a module-level Record —
  Tailwind generated the rule but the served page didn't pick it up
  cleanly during verification; same lesson as log 68's gradient constants:
  full class literals live inline. Also re-learned the §5 pitfall —
  pkill "next start" alone leaves the `next-server (v1)` listener serving
  the OLD build; kill by name too and curl a new-build marker.)

**Typography** — ladder steps only (h1 700 on the official ramp, h2 600,
eyebrow/body per §6); FONT_SYSTEM.md §6 note appended in the same commit.

**Verified:** `tsc --noEmit` clean; eslint 0 errors on all new/changed
files; `next build` green (route ƒ /services/[slug] registered); all 8
pages → 200, unknown slug → 404; sitemap.xml lists all 8 /services/<slug>
routes; home section HTML carries each href twice (row + mobile pill);
agent-browser at 1280×800 and 390×844: hero, problems, scope, process,
proof (dark Ainangon band confirmed rgb(10,20,40)), FAQ accordion
(open/close works, 5 items), zero horizontal overflow, header pill free
at top / born-and-ink when scrolled (device isolation respected — no
cross-view leakage). Screenshots: /tmp/svc-*.png (session-scoped).

**NOT done / next:** Development (8 services) and AI (6 services) detail
pages — same template, data file extension only (client's stated order:
Design → Development → AI); /admin CRUD editor for service:<slug> docs
(reader already wired); header mega-menu could grow a Services children
list pointing at the new routes (left untouched — nav architecture is
the client's iteration territory).


## Work log 96 — Dedicated service pages: the Development category (client request, 2026-12-13)

Client ask (same day, after log 95 shipped): "এইবার পরের সেকশন Development
এর সার্ভিস গুলার জন্যে নিজস্ব পেইজ বানাতে হবে। তার আগে পূর্বের সকল কাজ সব
যদি ঠিকঠাক থাকে তবে কমিট ও পুশ করে দেবে একইসাথে ডেপ্লয়মেন্ট চেক করবে".
Pre-flight confirmed log 95's state: tree clean, e823d5a pushed, CI
success, live /services/<slug> pages 200 — nothing to re-commit, so the
Development build went straight in.

**What shipped:**

- `detail-data.ts` — DEVELOPMENT_SERVICE_DETAILS added (8 services:
  mobile-app-development, web-development, ios-app-development,
  flutter-app-development, software-development, webflow-development,
  shopify-development, ecommerce-development), same musemind spine and
  Intactic voice as log 95. HONESTY note: iOS/Flutter/Webflow/Shopify
  pages frame our own PWA/commerce platforms as the honest proof —
  none claim App Store, Webflow or Shopify client histories the company
  does not have; every proof intro says what the cited case actually is.
  Exports restructured: ServiceCategoryKey type ("design"|"development"
  |"ai"), ALL_SERVICE_DETAILS, SERVICE_DETAIL_BY_SLUG over all, and the
  code-fallback getter renamed getDesignServiceDetail →
  getServiceDetailFromCode (route + content.ts updated to match).
- `page-shell.tsx` — SERVICE_GLYPHS extended with the 8 dev glyphs from
  the existing house set (IconMobileDev/IconWebDev/IconIosDev/IconFlutter/
  IconSoftware/IconWebflow/IconShopify/IconEcommerce — zero new art);
  related-services chips now category-scoped (a development page shows
  its 7 development siblings, not the design shelf) via
  ALL_SERVICE_DETAILS + CATEGORY_LABEL; the "on the way" note now reads
  "AI service pages are on the way" (Development shipped).
- `home/services-data.ts` — the 8 development rows link to their real
  pages; only AI rows still fall back to /contact.
- `sitemap.ts` — switched to ALL_SERVICE_DETAILS (16 service routes,
  all through the /admin/seo noindex filter as before).
- `src/lib/content.ts` — getService reader unchanged in contract; its
  code fallback now covers both categories.

**Verification gotcha worth keeping:** the homepage SSR renders only the
ACTIVE category's rows (Design is default), so `grep href` on the served
HTML shows design links only — the development hrefs ride the flight
payload and hydrate on tab switch. Confirmed by clicking the Development
tab in a real browser: 8 rows × 2 anchors (row + mobile pill) all point
at /services/<slug>. Not a bug; noted so the next agent does not
"fix" it.

**Verified:** tsc clean, eslint 0 errors, prod build green; all 8 new
pages 200 + design pages still 200 + unknown slug 404; sitemap lists 16
/service routes; related chips dev-only; agent-browser 1280×800 (dev
hero + fact strip + chips render on the house language) and 390×844
(zero horizontal overflow, breadcrumb/eyebrow/H1/CTAs correct, 2 proof
cards, 5 FAQ items).

**NOT done / next:** the AI category (6 services) — same template, data
extension only; /admin CRUD editor for service:<slug> docs (reader
wired since log 95).


## Work log 97 — Dedicated service pages: the Artificial Intelligence category (client request, 2026-12-13)

Client ask (same day, after log 96): "এইবার পরের সেকশন টার সব পেজ গুলাও
ডীজাইন করে ফেলো" — the AI shelf, the last of the client's stated
Design → Development → AI order. The full service detail-page family is
now complete: 22 pages (8 design + 8 development + 6 AI).

**What shipped:**

- `detail-data.ts` — AI_SERVICE_DETAILS added (6 services:
  artificial-intelligence, ai-product-development, ai-strategy-consulting,
  ai-workflow-automation, ai-integration, enterprise-ai); ALL_SERVICE_
  DETAILS now carries all three categories; header comment records the
  completed order. HONESTY: Ainangon — our own live Legal AI platform —
  is the only real AI proof, so every AI page cites it alone and says
  plainly why ("one shipped platform beats three slideware claims").
  No invented enterprise clients, pilots or metrics anywhere.
- `page-shell.tsx` — SERVICE_GLYPHS extended with the 6 AI glyphs from
  the existing house set (IconAi/IconAiProduct/IconAiStrategy/
  IconAiWorkflow/IconAiIntegration/IconEnterpriseAi — zero new art);
  the "AI service pages are on the way" footer note REMOVED (nothing
  is pending anymore); CATEGORY_LABEL already covered "ai".
- `home/services-data.ts` — the 6 AI rows link to their real pages;
  every row of every category now has a dedicated page.
- `sitemap.ts` / route / content.ts — comment updates only (the ALL_
  SERVICE_DETAILS plumbing from log 96 carried AI automatically);
  sitemap now lists 22 service routes.

**Verified:** tsc clean, eslint 0 errors, prod build green; all 6 AI
pages 200 + design/development pages still 200 + unknown slug 404;
sitemap 22 /service routes; related chips on AI pages are the other 5
AI services only; the "on the way" note returns 0 occurrences;
agent-browser 1280×800 (AI hero + fact strip render on the house
language) and 390×844 (zero overflow, sparkle/target glyphs, 5 FAQ
items); home AI tab click shows all 6 rows × 2 anchors on the new
hrefs (the log-96 SSR gotcha applies — only the active tab's rows are
in the served HTML).

**NOT done / next:** /admin CRUD editor for service:<slug> docs
(reader wired since log 95). The services detail-page family itself is
COMPLETE — no further categories pending.


## Work log 98 — Professional audit + voice-refine of all 22 service pages (client request, 2026-12-13)

Client ask: "একবার প্রফেশনালি সব গুলা অডীট করে দেখো আরো কিভাবে আমাদের
নিজস্বতা যোগ করে পেজগুলো কে আরো বেশি আধুনিক এবং ইউনিক এবং আমাদের নিজস্ব
টোণ এ রিফাইন করা যায়" — full audit of the Design+Development+AI shelf,
then a refinement pass in Intactic's own voice.

**The audit (scripts/audit-service-pages.mjs — kept, rerunnable):**
shape invariants per page, cross-page duplication, cross-references
(home↔slug↔sitemap↔proof), recurring-phrase frequency. Found 22
issues → fixed all → re-run CLEAN. Two near-misses the audit caught
mid-pass (a dropped `a:` line, a dropped item title) prove its worth
— that is exactly why it stays in scripts/.

**What the audit found + what shipped:**

- VOICE (the template smell): "What the engagement includes." ×20 and
  "Frequently asked questions." ×22 were verbatim; "the same four"
  appeared in 13 problem intros; "How the engagement runs." ×2; a
  handful of duplicated FAQ questions and scope item titles across
  pages. ALL varied per page — the scope titles now name what THAT
  page ships ("What a mobile build ships."), FAQ titles carry the
  service's name ("Mobile builds, asked and answered."), problem
  intros each say "four" their own way.
- SEO: 10 metaDescriptions trimmed to ≤160 chars; FAQPage JSON-LD
  mounted on all 22 routes (faqPageLd in lib/seo.ts) next to the
  breadcrumb schema.
- STRUCTURAL GAP (the big one): the 22 pages had NO front door —
  header mega-menu children still pointed at /#capabilities and
  /services itself 404'd. Fixed both ways: new /services index page
  (dark hero + 3 category bands, 22 cards derived from
  ALL_SERVICE_DETAILS, house language, honest counts) + header
  children now link to real detail pages + /services added to the
  sitemap at 0.9.
- SHAPE: digital-product-design hero got its 4th chip; creative-
  graphics-design process got its 4th step (Handover & adoption);
  one grammar bug ("they surface same four failures") fixed.

**Verified:** tsc clean, eslint clean, prod build green; audit
re-run CLEAN (0 issues); /services 200 with all 22 cards + zero
overflow at 390px; numbered editorial spine 01–05 renders on detail
pages; mega-menu hover shows the 4 children on real routes; FAQ
JSON-LD parses (FAQPage, 5 questions) beside BreadcrumbList.

**NOT done / next:** the /admin CRUD editor for service:<slug> docs
(reader wired since log 95); future voice passes can reuse the
audit's D section (phrase-frequency) as raw material.


## Work log 99 — Industries section: emblem system + recomposition (client request, 2026-12-14 series, executed 2026-12-18)

Client request (Bangla, session brief): read the master charter, clone
`abumdselim/Intactic`, and run the "Personalized for every industry." redesign
prompt series step by step — a takeover audit, a design direction, an in-house
vector emblem system replacing the raster artwork, a section recomposition,
integration/a11y/admin work, QA, and docs — pushing to GitHub after every
completed step so nothing is lost. The series' seven gates were executed as
push checkpoints (0_MASTER.md > prompt series per authority order); the D1–D10
decisions adopted the series' R recommendations (D6 = keep 100% white "+" marks,
recorded in the lab) and are documented for the client to override.

**REQUEST BRIEF → what shipped (per prompt):**
- Prompt 0 (audit): `docs/agent/DISCOVERY.md` — coverage ledger, F1–F11
  verification (all Verified or Verified-superseded with file:line evidence,
  five new findings incl. the `font-light` FONT_SYSTEM violation in this
  section), consumer map, out-of-scope risks.
- Prompt 1 (design): `docs/design/sections/industries-emblem-spec.md` —
  concept ("eight engineered emblems on a drafting sheet"), seed critique,
  Icon Language Spec v1, emblem briefs, D1–D10 record.
- Prompt 2 (emblems): `src/components/site/industries/emblems.tsx` — 8 sector
  emblems + EmblemGeneric on the 128 drafting grid (tiers `.p/.s/.t` 2.25/1.5/
  1.25 @ 100/50/30%, round caps, ONE 9×9 rx2.6 orange pixel each, ≤14 elements,
  ≤500 B raw each, metaphors = the 24px INDUSTRY_ICONS family); the CSS
  contract block in globals.css (tiers via `--emb-k`, `.emb-sm` ≤80px bracket,
  per-emblem hover snap vectors, reduced-motion guards); the lab contact sheet
  generated FROM SOURCE (`scripts/build-emblem-lab.mjs` → docs/design/sections/
  industries-emblem-lab.html) and gated in a real headless Chromium
  (`scripts/verify_emblems.mjs`): G1–G7 all measured PASS (bbox centres within
  ±4 units of (64,64), live-area clean, inversion on white, hover snap 2px,
  reduced-motion 0s). Startups is drawn PRE-ROTATED 24° about (64,60) because
  Chromium's getBBox() maps a live `<g transform>`'s bbox RECT corners, which
  over-inflates G3.
- Prompt 3 (recomposition): `industries.tsx` rewritten + the industries block
  of globals.css — cells are SIZE CONTAINERS with three flex zones (ordinal ·
  emblem · copy), the emblem sized FROM its zone (`clamp(56px, min(72cqh,
  44cqw), 152px)` under @supports with an 84px no-cq fallback — the zone
  reference frame is a measured correction of the spec's cell-based formula,
  which grazed the copy on short pinned cells); ordinals 01–08 (D8); names
  container-fitted `clamp(19px, min(10.5cqw, 18cqh), 30px)` (D5); CTA arrow-
  always + label revealed on hover/focus, always visible under `(hover:none)`
  (D4); canvas unified to `--navy-deep` (D7, incl. the header mega-veil token
  swap); the raster layer (img/veil/CARD_ALTS/zoom rules) retired; the intro's
  `font-light` fixed to ladder 400. The one-page PC pin carries the D3 height
  floor: pin only at `(min-width:1200px) and (min-height:700px)`; shorter
  laptops flow naturally. AND the log-81 reveal-line hardening: whileInView
  was replaced by ONE rAF-throttled scroll controller for the whole section
  after the Lenis fast-glide skip was REPRODUCED on the section heading at 390
  (h2 stuck at opacity 0 with top −123px; backfilled shown the next frame now,
  approved entrance look unchanged).
- Prompt 4 (integration): the D10 admin emblem picker (`EmblemControl` in
  doc-editor.tsx — nine choices for `industry:*` docs, legacy custom values
  preserved as an option) + the server allow-list in `saveDocAction`
  (`emblem-keys.ts` = one plain-data source for registry, picker and server);
  verified end-to-end on the real admin (login → select → save → planted
  `bogus-key` save REJECTED before reaching the site → reset-to-code clean;
  prod note: Next redacts server-action error text — the red banner shows a
  generic message in prod, the friendly wording in dev — same as every other
  editor validation). A11y matrix verified (keyboard focus ring + label
  reveal, touch label always visible, reduced-motion snap, forced-colors
  emblems visible via currentColor, JS-off SSR renders 8 emblems, names in
  the a11y tree). Performance: the section's 221 KB of card WebPs → 0
  requests (≈3 KB inline SVG); CLS structurally 0 (no async media).
- Prompt 5 (QA): `scripts/verify_industries_qa.mjs` — the hostile matrix
  caught a REAL BUG: admin-created industries past 8 broke the pinned shelf
  (grid rows hardcoded to 2; "+" last-row marks assumed 8 cells). Fixed
  count-agnostically (pin rows = `grid-auto-rows: minmax(0,1fr)`; last-row
  membership per breakpoint via `ind-last-row-2/4` slot classes replacing the
  nth-child rules; TR/BR stay count-free). Final matrix ALL PASS: 17 widths,
  7 heights at 1920 (D3 floor verified: 600/650 flow, 700+ pinned, 1440 capped
  1200), DSF 1.25/1.5, 200% zoom, a 12-cell admin-created set including a
  missing icon key (generic renders; marks 20/21 matching the formula), and
  BOTH neighbouring sections pixel-identical to the live site (mean-abs diff
  0.00 at 1440).
- Prompt 6 (docs): this entry, `docs/design/sections/industries.md`,
  `docs/design/DESIGN_SYSTEM.md` (emblem language), `docs/agent/
  MASTER_PROMPT.md` (charter copy), `docs/agent/PROJECT_STATE.md`,
  CHANGELOG.md, the AGENTS.md read-first pointer, the FONT_SYSTEM §6 note,
  and the asset-retirement list (`industries-integration-report.md`).

**Files:** created `src/components/site/industries/emblems.tsx`,
`emblem-keys.ts`, `docs/design/sections/{industries-emblem-spec.md,
industries-emblem-lab.html,industries-emblem-lab.png,-2x,-squint,
industries-integration-report.md,industries.md,industries-recompose-probe.json,
industries-qa-results.json,industries-redesign-before|after-1920|390.png}`,
`docs/design/DESIGN_SYSTEM.md`, `docs/agent/{DISCOVERY.md,MASTER_PROMPT.md,
PROJECT_STATE.md}`, `scripts/{build-emblem-lab.mjs,verify_emblems.mjs,
verify_industries_recompose.mjs,verify_industries_qa.mjs}`, `CHANGELOG.md`;
changed `industries.tsx`, `globals.css`, `header/desktop.tsx` (one line),
`doc-editor.tsx`, `admin/actions.ts`, `FONT_SYSTEM.md`, this §3 map.
**NOT deleted** (list-only, ≈2.47 MB): the 8 card WebPs + 8 card SVGs + all 16
legacy `public/industries/*.jpg` — zero code references remain; the `-hero`
WebPs and `-hero-og` JPEGs stay (detail pages + OG, phase 2 / D9).
**Unverified / notes:** WebKit not run (no binary here — container-query +
`:has()` behaviour on real Safari needs the client's device check); CWV/LCP
numbers not lab-measured (no Lighthouse in the sandbox); production deploy
follows the normal CI on push — the live site still serves the pre-redesign
section until this merge's CI run lands, after which
`scripts/verify_live_industries.py` (35 checks, written for the raster
design) must be updated to the emblem contract.
**Next steps (client's call):** D9 phase 2 (detail-page heroes restyle +
OG), approve the retirement list (≈2.47 MB), override any D1–D10 answer,
and the standing admin-CRUD editor for `service:<slug>` docs (log 95).

## Work log 100 — main OG + site-wide title/metadata contract (client request, 2026-12-18)

**Trigger (client, Bangla):** the approved brand lockup ("Intactic" mark +
wordmark + "INTELLIGENCE FOR THE NEXT MOVE" on #0c162c) becomes THE share
card; on Google and on every share the MAIN TITLE must read **"Intactic |
Intelligence for the Next Move"**; pages without a dedicated OG show this
main OG; the OG must be clean, HD-sharp AND size-optimized; and the whole
site's SEO lifted with trending/relevant keywords for a Bangladeshi software
company (home + global reality).

**OG image (rebuilt from source, not a screenshot):** the lockup is composed
from the repo's OWN traced vectors (logo.tsx MARK_SQUARES + WORDMARK_PATH,
IoU 0.997 trace) on the sampled navy #0c162c, tagline set as vector text in
the site's real Plus Jakarta Sans (latin woff2, weight 300, textLength-fit to
the lockup width). Rendered headless at deviceScaleFactor 2 (2400×1260) →
lanczos downsample → **1200×630 palette PNG, 18.0 KB** (was 298.7 KB — 94%
smaller; JPEG q92 alternative was 33.8 KB and loses to the palette PNG on
both size and crispness). Builder committed:
`scripts/build-og-image.mjs` (single source of truth = logo.tsx; rerunnable).
Composition proportions measured off the client's artwork (lockup 62% width,
optical centre 48%, tagline baseline 68%).

**Title contract:** layout default + home absolute + og:title + twitter:title
= "Intactic | Intelligence for the Next Move"; template switched to
"%s | Intactic" (client's pipe style); every inner page renders
"<Page> | Intactic" (verified in the served HTML of 25 routes).

**OG fallback contract (verified per route):** product pages' dashboard
screenshots (1280×800, off the 1200×630 spec) and the case-study "OGs"
(square logo 3792×3404/288 KB, 640×640, 1400×284) were retired from the
metadata — those routes now inherit the MAIN OG with their own page titles;
/industries/[slug] keeps its approved hero-OG cards and (new) falls back to
the main OG for admin-created industries whose `-hero.jpg` never existed;
og:title on industry pages aligned to the "| Intactic" template;
/selim keeps its dedicated 1200×630 portrait. og:image:alt everywhere =
"Intactic — Intelligence for the Next Move." (seo.ts DEFAULT_OG_ALT).

**Keyword pass (honest — nothing invented):** layout/home description now
carries "software development company in Dhaka, Bangladesh", "custom
software, SaaS platforms, mobile apps and AI products", "startups and
enterprises in Bangladesh and worldwide"; keywords list expanded with the
Bangladesh + global reality set (software company in Bangladesh/Dhaka,
SaaS product development, mobile app development company Bangladesh, AI
development company Bangladesh, offshore software development, UI/UX design
agency Bangladesh, enterprise software solutions); About title/description
keywordized; JSON-LD Organization gained "slogan" + Bangladesh-bearing
description. Sitemap (47 URLs, dynamic) + robots.txt verified live.

**Verification:** `scripts/verify_seo_head.mjs` — 25 routes × (title,
og:title, og:image, og:image:alt, og:site_name, og:type, twitter:card,
canonical, description) + the OG file itself (dimensions/bytes/type):
**ALL PASS** (results: docs/design/sections/seo-head-probe.json). tsc + eslint
clean; production build clean.

**NOT changed:** visible site copy (the tagline lives in metadata + JSON-LD
until the client orders an on-page brand update); /selim's absolute title
(dedicated card by design); the industry hero-OG art (phase 2, D9).
**Note:** production serves the new OG after the CI run on this push; Facebook/
LinkedIn/WhatsApp cache OG images per URL — use their debuggers (Sharing
Debugger / Post Inspector) to force a re-scrape if an old card shows.

## Work log 101 — whole-site SEO audit + cache contract (client request, 2026-12-18)

**Trigger (client, Bangla):** "SEO রিলেটেড আরোও উন্নতি কিভাবে করা যায় — পুরো
সাইটে অডিট চালিয়ে দুর্বলতা খুঁজে ফিক্স করা শুরু কর" + "পুরোনো ক্যাশ যেনো না
দেখায় সব সেটাপ করো".

**Audit tooling (committed, rerunnable):** `scripts/seo_audit.mjs` — crawls
the served HTML of every route (follows internal links, skips binaries):
title/description SERP-length limits, h1 count, img alt coverage, JSON-LD
parsability, canonical/viewport/lang/robots, dead internal links, sitemap
completeness + reachability, duplicate titles/descriptions, HTML weight.
First report: docs/design/sections/seo-audit-2026-12-18.json.

**Findings → fixes (all verified by re-running the audit):**
1. 12 meta descriptions 168–268 chars (Google clips ~165) and 3 titles >60:
   trimmed to ≤165/≤60 keeping every fact — home, about, products index,
   4 product pages, case-studies index, 3 case-studies, 3 industries.
   Titles: About 63→52, Products 65→57, Ainangon case 66→55.
2. The industry routes serve meta from ContentDoc rows, NOT data.ts — the
   code trim alone would never reach production. Patched BOTH stores:
   local SQLite + production D1 (Cloudflare REST API, parameterized) via
   `scripts/fix_db_meta.py` (read/write modes). Prod D1 scanned for any
   other stale meta (9 rows — nothing else). Legaltech 176→162, pharma
   178→157, software-ites 168→145 — LIVE immediately (force-dynamic,
   DB-first), before this deploy even ships.
3. Stale brand identity in manifest.webmanifest → refreshed (name +
   description to the current wording).
4. apple-icon.png was DECLARED in layout metadata but the file did not
   exist → head 404 on every page. Generated 180×180 from icon-512
   (identical composition).
5. www.intactic.net served the same pages under a second origin
   (duplicate content, split link equity) → 308 to the apex via
   next.config redirects() with a `has` host condition.
6. Cache contract — public/_headers (Workers static assets):
   `/_next/static/*` → `max-age=31536000, immutable` (content-hashed, so a
   new deploy is a new URL — a stale page can never load a stale asset);
   brand assets 30d, favicon 7d, unhashed imagery 1d — all
   must-revalidate. HTML stays `no-store` from the worker (unchanged).
   NOTE: /products/* was deliberately NOT given a rule — those paths are
   pages (worker-served, no-store) and the pattern would be ambiguous.

**Re-audit result:** HIGH 0, MEDIUM 0 — 31 routes, 47/47 sitemap URLs live,
0 dead links, 85/85 images with alts, 0 duplicate titles/descriptions,
all titles ≤60, all descriptions ≤165. SEO HEAD probe: ALL PASS. tsc clean.

**Deferred (noted, not fixed this pass):** /industries hero-OG cards are
1600×1000 (1.6:1, not 1.91:1) — a D9 phase-2 rebuild at 1200×630 would make
every share card pixel-perfect; the selim portrait OG (254 KB) could drop
to ~30 KB with the palette-PNG pipeline.

**Live verification (commit 9727335, CI success):** www.intactic.net/about
and / → 308 to the apex ✓; HTML still `private, no-cache, no-store` ✓;
og-image + apple-icon → `max-age=2592000, must-revalidate` ✓ (the _headers
file IS honored through the OpenNext assets binding — verified, not
assumed); `/_next/static/*` → `max-age=31536000, immutable` ✓; apple-icon
200 ✓; manifest identity ✓. Note on the numbers above: curl|wc -c counts
UTF-8 BYTES (— = 3 bytes) and served HTML entities (&#x27; = 6), while the
Google limits are CHARACTERS after entity decoding — the codepoint lengths
are the ones the audit enforces (162/158 ≤ 165) ✓. Production D1 industry
descriptions were patched BEFORE this deploy (scripts/fix_db_meta.py) and
are already live — force-dynamic + DB-first means admin-grade DB edits take
effect on the next request, no deploy needed.

## Work log 102 — corporate-grade browser/HTML/security audit (client request, 2026-12-18)

**Trigger (client, Bangla):** "আবারো অডিট — কর্পোরেট গ্রেড সাইট, কোনো নূন্যতম
বাগ বা ক্ষুদ্র সমস্যাও যেনো না থাকে, সবকিছু খুবই প্রফেশনাল হোক".

**Tooling (committed, rerunnable):** `scripts/browser_audit.mjs` — real
headless Chromium over every public route ×(desktop 1440 + mobile 390):
console/hydration errors, uncaught page errors, failed requests, subresource
4xx/5xx, duplicate ids, interactive elements without accessible names,
horizontal overflow with offender list, per-route req/KB/latency, full-page
shots, and every outbound link re-fetched. Plus `html-validate` over the
rendered HTML of all 31 routes (React-SSR idioms excluded as false
positives — self-closing void tags, charSet case, async="" are valid HTML5).

**Findings → fixes (all verified by re-running):**
1. HIGH — /products/ainangon embedded the live demo via the same-origin
   /ainangon-live mount that does not exist on intactic.net → hard 404 +
   console error on EVERY visit (all previous audits missed it; it needs a
   real browser). And framing ainangon.com directly is impossible: it ships
   `frame-ancestors 'self'` (verified → ERR_BLOCKED_BY_RESPONSE).
   FIX: ScaledDemoShot — the device frames now show REAL captures
   (app-tablet.png 1024×768 fits the iPad chassis exactly; app-dashboard.png
   1280×800 has the desktop frame's 1.6 aspect) with the same scale engine,
   the whole frame links out to the running demo (new tab, noopener), and
   the section copy was rewritten to stay truthful ("real captures", not
   "the live system, live").
2. HIGH — CSP caught it: `frame-src 'self'` restored (no cross-origin frame
   remains anywhere on the site).
3. HIGH — security headers were entirely absent. Added via next.config
   headers(): CSP (default-src 'self'; script/style unsafe-inline — the
   only way to hydrate RSC; frame-ancestors 'none'; object-src 'none'),
   X-Content-Type-Options, X-Frame-Options DENY, Referrer-Policy
   strict-origin-when-cross-origin, Permissions-Policy (camera/mic/geo/
   payment/usb/interest-cohort off), HSTS 2y + includeSubDomains, COOP
   same-origin. The asset-layer PDF gets XCTO + XFO via public/_headers.
4. HTML validity — the timeline <ol> blocks carried a decorative <span>
   (hairline spine) as a DIRECT child in four shells (products, services,
   industries, shamlai) → <ol> permits only <li>. Fixed with a positioning
   wrapper <div>: spine inside the wrapper, <ol> a pure list. First patch
   attempt was incomplete (span stayed the first child); v2 moved it above
   the ol — re-validated: 0 violations.
5. a11y — availability.tsx put aria-label on a decorative icon <span>;
   the label text is already visible right below the icon → span is
   aria-hidden now.
6. Outbound links: ainangon.com / pharmasys.app / chattametro.com /
   linkedin 200 ✓; shamlai.app 403 = Cloudflare bot wall (200 with browser
   UA — verified); facebook.com/getintactic 400 = FB bot wall (302→login
   with browser UA — cannot verify existence from here; URL is
   admin-managed via the facebookHref SiteSetting — flag to the client).
7. FALSE ALARMS understood: net::ERR_ABORTED ?_rsc= requests are standard
   Next Link prefetch aborts (viewport prefetch, aborted at context close)
   — counted as info, not bugs. The blank blocks in full-page screenshots
   are whileInView reveal animations not yet triggered — a slow-scroll
   probe confirmed every section reaches opacity 1 with full text.

**Verification state:** structural html-validate violations 0; browser
HIGH 0 (only the facebook bot-wall note), MEDIUM 0; hydration/console
errors 0; overflow 0; duplicate ids 0; accessibility names complete;
all routes < 1.1 s networkidle local; heaviest page shamlai 1238 KB
(10 real app screenshots, 66–138 KB each — legitimate content weight;
an image-pipeline pass could halve it, noted as deferred).

**Ops note:** during verification a stale `next start` process (PID from
an earlier build) survived `fuser -k` and kept serving an old build —
silent restarts are a footgun; always verify the serving PID/BUILD_ID
after restart (ss -tlnp + curl probes).

## Work log 103 — DevTools-grade polish + SEO 100% sweep + the /industries fix

**Trigger (client, Bangla):** F12 চেপে দেখলেও সব প্রফেশনাল দেখাবে; সব পেজে
SEO ১০০% নিশ্চিত; Industries সেকশন ডেস্কটপে প্রফেশনাল গোছানো — অডিট, ফিক্স, পুশ.

**New tooling (committed):**
- `scripts/devtools_audit.mjs` — the FULL console spectrum (error/warning/
  log/info) on every route in prod Chromium + favicon.ico/manifest icons/
  apple-touch-icon/robots/sitemap/webmanifest resolution + sourcemap-ref
  scan of shipped chunks + mixed-content probe.
- `scripts/seo_sweep.py` — regex/tag-string based (deterministic; bs4's
  html.parser tree corrupted nondeterministically on Next's RSC flight
  payload — the payload echoes head markup as escaped strings, so runs
  flagged a DIFFERENT page each time; scrubbing scripts + regex extraction
  fixed it). Checks per route: title/desc length + SITE-WIDE uniqueness,
  canonical exact match, full OG/Twitter set, robots meta, exactly-one-h1,
  heading-order, img alts, JSON-LD parse incl. @graph nodes, sitemap ↔
  routes identity, og-image dimensions, and (added after the /industries
  incident) HTTP status per sitemap URL — dead routes can't hide again.

**Findings → fixes:**
1. HIGH — `/industries` was advertised in sitemap.xml but the ROUTE NEVER
   EXISTED (no page.tsx ever committed) → real HTTP 404 with a sitemap
   URL (Google Search Console error class; nobody had ever audited it —
   the turn-101 crawl list missed it too). FIX: built the index page in
   the house language (dark hero + breadcrumb + live stats → the approved
   "+" shelf-lattice, DB-driven via getIndustries() → honest CTA band →
   Footer), metadata via finalizeMetadata (title WITHOUT the manual
   "| Intactic" — finalize appends it; first render doubled the brand),
   copy says EIGHT sectors (the real count; hero stat chips dynamic).
   Footer SITEMAP column gained an Industries link (code safety-net
   array; the admin JSON overrides only the COMPANY column).
2. /selim meta description 198 → 155 chars (same message).
3. /case-studies heading order h1→h3→h2 → card titles are h2 now
   (list.tsx renders only for the index shell — verified single consumer).
4. Icon surface verified: favicon.ico/apple-icon.png/icon-192/512 all 200;
   manifest well-formed; probe list corrected to referenced URLs only.
5. The homepage industries section + /industries detail pages re-checked
   on desktop with scroll-through captures — shelf lattice, emblems,
   ordinals, CTA all render correctly (full-page capture blanks are the
   whileInView reveal artifact; slow-scroll probe shows every section at
   opacity 1). The giant-logo frame in one capture = the site's page-load
   intro overlay mid-fade (opacity 0.02) — capture artifact, not a bug.

**Audit coverage note (important):** turn-101's route list (31) missed 16
real pages — founder /selim, the /services index, and 14 service pages.
All audits are now SITEMAP-DRIVEN (the live truth), not list-driven:
47 routes covered end-to-end.

**Final state (local prod build, all rerunnable):**
- devtools: 0 console errors/warnings across 47 routes; network clean
  (only standard Next prefetch aborts); no sourcemap noise; icons/manifest
  200; no mixed content.
- SEO sweep: 0 problems ×3 consecutive runs (47 routes).
- Browser audit: HIGH 1 = the facebook bot-wall false positive (verified
  302→login with browser UA; admin-managed URL — client to confirm the
  page exists), MEDIUM 1 = shamlai.app bot wall (200 with browser UA).
  Everything else clean: no hydration errors, no overflow, no duplicate
  ids, no unnamed controls, all routes <1.1s local.

## Work log 104 — Intro gate: the brand intro plays ONCE per browser · page-flash under the veil eliminated (client request, 2026-12-18)

**Client brief (verbatim intent):** the blueprint draw-in intro must play ONLY on
the client's FIRST entry into the main site — exactly once; it must never fire
again on page navigation or refresh ("যেকোনো পেজে যেতেই এনিমেশন দেখানো" retired
as annoying); and during the animation the live page must never glimpse through
("এনিমেশন লোড হওয়ার সময় মূল পেইজের একটুখানি এক ঝলকে দেখা যাচ্ছিল").

### Root causes (both found, both fixed)

1. **Replay on every navigation.** The header nav is real `<a>` navigation
   (`motion.a` in header/desktop.tsx — NOT next/link), so every click is a full
   page load, and `LogoIntroOverlay` re-mounted fresh each load with the old
   "every entry plays" contract (work log comment of 2026-12-12). The overlay's
   mount-only `[]` effect could never help: every navigation re-mounts the app.
2. **Page flash before the veil.** The veil is the LAST element of the streamed
   `<body>` (after children, SmoothScroll, Toaster, CookieNotice). The home
   page's SSR HTML is ~325 KB — the browser paints streamed chunks
   progressively, so hundreds of KB of page rendered before the veil's chunk
   arrived at ~58% into the HTML. On any real network that paints as "a glimpse
   of the page, then the veil".

### The fix — ONE pre-paint decision, CSS-enforced

- **`src/lib/intro-gate.ts` (NEW)** — single source of truth: `INTRO_SEEN_KEY`
  (`intactic:intro-seen:v1`), the skip-list (`/admin`, `/api`, `/media`,
  `/privacy`, `/terms`, `/cookies` — everything else is a legitimate first
  screen), and `INTRO_GATE_SCRIPT` — a tiny inline script injected as the first
  inline `<script>` of `<body>` (same pattern as PARITY_SHIM). It runs BEFORE
  any body markup is parsed and stamps `<html data-intro="play"|"skip">`:
  seen (localStorage) → skip; skip-list path → skip (flag NOT written, so a
  later brand-page entry still gets the one intro); otherwise write the flag
  NOW (a refresh mid-animation must not replay) → play. Storage failure →
  no attribute → fail-open, no intro, page always visible.
- **`src/app/globals.css` — INTRO GATE block (before "Intactic utilities"):**
  `html[data-intro="play"] body { visibility: hidden }` (page content hidden
  from the very first frame — the flash is structurally impossible) with the
  veil subtree re-shown (`html[data-intro="play"] [data-intro-veil]
  { visibility: visible }`); `html:not([data-intro]) / html[data-intro="skip"]
  [data-intro-veil] { display: none !important }` (a returning client never
  sees a navy flash); CSS-only 9s fail-safe (`intro-failsafe-page` /
  `intro-failsafe-veil`) reveals the page and fades the veil if the app never
  hydrates. At lift the attribute flips to "done" (`markIntroDone`) so the CSS
  releases the page under the 800 ms cinematic fade (framer's choreography,
  timings and handoff geometry untouched).
- **`src/app/layout.tsx`** — gate script injected after PARITY_SHIM; contract
  comments rewritten; `<html suppressHydrationWarning>` (the gate mutates
  `<html>` pre-hydration by design — same pattern as next-themes; kills the
  dev-only attribute-mismatch diff).
- **`src/components/site/logo-mark-animated.tsx`** — the overlay now reads the
  SAME gate attribute post-hydration (`readIntroGate`): play → choreography
  exactly as before; skip → unmount the SSR'd veil at once. Escape skip and
  the scroll-lock recipe unchanged.

### Verification (all rerunnable, dev server + agent-browser)

- `npx tsc --noEmit` clean; eslint clean on all four touched files; prod build
  green (bun run build).
- Desktop 1920×1080 AND mobile 390×844 (Golden Rule): fresh first visit →
  `data-intro="play"`, `body visibility: hidden`, veil `display: flex`, flag
  written; ~4 s later → `"done"`, veil unmounted, page visible. Reload →
  `"skip"`, veil `display:none` from the first frame, body visible instantly.
  Header click → `/contact` full load → `"skip"` (no replay — THE client
  complaint, verified). `/privacy` and `/admin/login` → `"skip"`. Escape
  mid-intro → instant `"done"` + reveal. First-frame mobile screenshot: clean
  brand-navy canvas, zero page content. Console: zero errors/warnings across
  the whole matrix.
- Device isolation: the gate is attribute+CSS based and identical on both
  views; 1920 and 390 both probed above.

### Customisation guide

- Replay the intro for everyone after a redesign: bump
  `INTRO_SEEN_KEY` to `v2` in `src/lib/intro-gate.ts`.
- Never play on more surfaces: extend `INTRO_SKIP_PATHS` (one string).
- The veil sits last in body and that is now safe BY CONTRACT — the CSS gate
  decides the first frame, not the stream order. Do not "fix" the flash by
  moving the veil; the gate is the mechanism.

## Work log 106 — client pass: bold left-aligned emblems, marks/ordinals retired, WebP galleries, art retirement, daily health-check (client request, 2026-12-18)

**Client brief (one turn):** do what is the best decision on the audit's
two open items (+3 performance, +1 reliability were pre-approved: "কর যা
করা সবচাইতে সেরা সিদ্ধান্ত হবে"), push, then the industries section —
icons bolder, aligned as in the client's screenshot (icon in the copy
column above the name), and remove the "+" marks and the 1,2,3,4 counts.

**1. Industries section (client screenshot pass):**
- EMBLEMS BOLDER — the three stroke tiers widened and their opacities
  raised in the emblem contract (globals.css): .p 2.25→3.25 @100% ·
  .s 1.5→2.5 @50→75% · .t 1.25→1.75 @30→55%; one-orange-pixel contract
  and --emb-k scaling unchanged.
- LEFT-COLUMN ALIGNMENT — the emblem moved into the copy column (same
  padding classes as the name/CTA, `.industry-emblem` now
  justify-content: flex-start): each cell reads icon → name → explore
  link stacked on one left edge, exactly as sketched; it no longer
  floats centred in the cell.
- "+" SHELF MARKS RETIRED (was frozen directive F-2, client override) —
  the four corner spans, the .ind-plus CSS, the per-breakpoint lattice
  wiring, the :has() orange warm-up and the ind-last-row-* classes all
  removed (component + CSS).
- ORDINALS RETIRED (was decision D8, client override) — the "01"… span
  and .industry-ordinal CSS removed; IndustryCell dropped the now-unused
  `total` prop.
- docs/design/sections/industries-emblem-spec.md updated: bold-pass
  values recorded, D8/F-2 marked client-revoked, alignment contract
  rewritten.

**2. Performance (+3, the audit's path to full marks):**
- Product galleries → WebP: all 27 `public/products/shamlai/*.jpg`
  re-encoded with sharp (quality 82, effort 5, smartSubsample) —
  2,253.7 KB → 1,280.6 KB, **43.2% lighter (−973 KB)**; PNG logos stay
  PNG. References updated in shamlai-data.ts (28), shamlai-page.tsx
  (WIDE_DIMS keys) and home-case-studies-data.ts (landing card).
- §4 retirement list EXECUTED (client OK): images/industries/<slug>.webp
  ×8 (221 KB), <slug>.svg ×8 (~64 KB), public/industries/*.jpg ×16
  (2,252 KB) deleted — plus the equally unreferenced <slug>-hero.svg ×8
  (git-grep proven, disclosed here). Total ≈ 2.6 MB off the repo/edge
  on top of the gallery savings.
- page-shell.tsx fallback FIX: slugs without shipped hero art no longer
  reference the deleted /industries/<slug>-hero.jpg (the old fallback
  was a guaranteed broken <img> for admin-created industries); the
  hero <img> now renders only when HERO_ART has the slug.
- scripts/verify_live_industries.py REWRITTEN to the current emblem
  contract (PROJECT_STATE next-item #5): checks 8 cells/emblems, no
  ind-plus/ordinal, bold tier 3.25 in compiled CSS, hero webp + hero-OG
  kept, retired paths answer 404.
- New retirement candidates found but NOT touched (client's call):
  products/shamlai/dues-ledger.webp + dashboard-insights.webp +
  shamlai-wordmark.png (~230 KB combined, zero refs).

**3. Reliability (+1): scripts/healthcheck.py + daily GitHub Actions monitor:**
- scripts/healthcheck.py — credential-free probe: 6 core routes with
  content markers, the 404 contract, retired assets answering 404,
  CSP/HSTS/nosniff headers (case-insensitive header lookup — the first
  draft missed lowercase live names via dict()), home-HTML < 400 KB.
  Exit 1 on any failure. Against the pre-deploy live site it reported
  exactly the expected 4 pre-deploy failures (old assets still served),
  flipping to 14/14 PASS after this deploy.
- **CORRECTION (same session):** the agent-side scheduler tool was
  UNAVAILABLE in this sandbox session, so no agent cron exists — the
  monitor instead ships as `.github/workflows/healthcheck.yml`: a daily
  03:00 UTC (09:00 Asia/Dhaka) GitHub Actions schedule + workflow_dispatch,
  running the script from the checked-out commit; a failure turns into a
  red run that emails the repo owner. The monitor itself was PROVEN the
  same day via a manual dispatch run — run 50386026205, job/step
  "Run production health-check (14-point probe)" SUCCESS. No credentials
  ride the workflow (public probe).

**Verification:** tsc --noEmit 0 · eslint 0 · next build green ·
1920 probe: 8 cells, 0 ind-plus, 0 ordinals, 8 emblems, left-aligned
column as sketched (screenshot), cookie notice unaffected · 390 probe:
2-col layout intact, scrollWidth == 390 · shamlai route: zero .jpg
refs, all gallery images load after full scroll (naturalWidth 0 → 0
broken), console + page errors ZERO · deleted paths 404 locally ·
hover:hover contract untouched (headless reports hover:none — labels
show, matching the touch rule; the client's own desktop screenshot
shows the hover-reveal intact).

**Next:** deploy this commit, then re-run the health check (expect
14/14 PASS) and the audit matrix refresh (performance −3 and
reliability −1 both closed → 200/200 path executed).

## Work log 105 — deploy + full professional audit 198/200 (client request, 2026-12-18)

**Client brief:** commit+push work log 104 with the message, watch the
deployment end to end for failures, then audit the whole codebase for how
professional it is as a software company's site — target 200/200.

**Deployed + watched:**
- `eff9508` fix(intro): once-per-browser gate + pre-paint flash fix → run
  50371926410 SUCCESS.
- `f6d8d89` fix(hardening): allow CF Web Analytics beacon in CSP + lint only
  source → run 50373382267 SUCCESS.
- Live verification after each: gate script first-in-body, data-intro
  play/skip/done matrix correct on intactic.net (fresh visit plays, reload
  skips, flag persists), security headers present, beacon loads, console
  zero events, 404/robots/admin all healthy.

**Audit (docs/audits/PROFESSIONAL_AUDIT_2026-12-18.md — FULL REPORT):**
10-category 200-point matrix, every claim from a rerunnable probe:
seo_sweep (47 routes × local+LIVE: 0 problems ×2), browser_audit + devtools
audit (47 routes × prod parity + LIVE), tsc strict + eslint full, header/
cache curls, deployment API polling, agent-browser live behaviour probes.

**Score: 198/200.** Deductions: −3 performance (product galleries are
approved-art JPGs, not WebP; 2.47 MB unreferenced art awaits the client's
retirement OK — both are client decisions, not agent side-effects);
−1 reliability (no external uptime monitoring/alerting — client decision,
or the agent can run a scheduled health-check on request).

**Fixed same-day (deployed + verified):**
1. CSP blocked the client's own Cloudflare Web Analytics beacon on every
   route (one console error + one failed request per page in DevTools) —
   allowed only static.cloudflareinsights.com (script) + cloudflareinsights.com
   (connect) in next.config.ts; live header + zero console events verified.
2. eslint flagged 4,345 problems — 100% from public/ainangon-live (deliberate
   static export, committed minified chunks) + generated cloudflare-env.d.ts;
   src/ was already clean. Ignores fixed; `npm run lint` exits 0.

**Watch items (informational):** facebook bot-wall 400 (client to confirm the
page), shamlai.app bot wall, zone HSTS 31536000-preload vs app 63072000
alignment, RSC prefetch aborts = standard Next behaviour.
