/* ==================================================================
   INTRO GATE — the pre-paint decision for the brand intro overlay
   (src/components/site/logo-mark-animated.tsx, rendered by the root
   layout on every route).

   CLIENT REQUEST, 2026-12-18 ("শুধু প্রথমবার, একবার"):
     • The blueprint draw-in intro plays exactly ONCE per browser —
       the client's first entry into the public site, on the very
       first screen they land on (full-page veil, handoff choreography
       untouched).
     • It NEVER replays: not on refresh, not on any navigation (the
       header nav is real <a> navigation, so every page change is a
       full load — the old "every entry plays" contract fired the
       intro on every click, retired as annoying), not on return
       visits.
     • It never plays on internal/utility surfaces: /admin*, /privacy,
       /terms, /cookies (and the non-page /api, /media prefixes).

   HOW the decision is made BEFORE THE FIRST PAINT:
     INTRO_GATE_SCRIPT is injected as the first inline <script> of
     <body> (same pattern as PARITY_SHIM). It runs before any body
     markup is parsed, so nothing can flash before the decision:
       • seen (localStorage INTRO_SEEN_KEY)  → data-intro="skip"
       • skip-list path                      → data-intro="skip"
       • otherwise: write the seen flag NOW (a refresh mid-animation
         must not replay) and set data-intro="play".
     globals.css reads the attribute at the CSS level:
       • "play"  → page content is pre-paint-hidden behind the veil
                   (no glimpse of the page under the animation — the
                   "এক ঝলকে পেজ দেখা" bug is structurally impossible)
       • "skip"  → the SSR'd veil is display:none from the first
                   frame (returning clients never see a navy flash)
       • absent  → gate script blocked (hardened browser / storage
                   throws) → fail-open: no intro, page always visible.
     LogoIntroOverlay reads the SAME attribute after hydration
     (single source of truth — no second decision to disagree).

   Fail-safe: if the app never hydrates (JS blocked/crashed), the
   CSS-only 9s failsafe in globals.css reveals the page and fades
   the veil on its own — the site can never be stuck behind the
   navy canvas.

   REPLAY AFTERCARE: bump the KEY version (v1 → v2) to re-run the
   intro once for every returning client after a future redesign.
   ================================================================== */

/** localStorage flag — "this browser has seen the intro". Versioned:
 *  bump to v2 to give every returning client the (redesigned) intro
 *  exactly once more. */
export const INTRO_SEEN_KEY = "intactic:intro-seen:v1";

/** Surfaces that never carry the brand intro: the internal admin tool,
 *  the legal/utility pages, and the non-page prefixes. Everything else
 *  (home, services, industries, products, case studies, /selim, 404…)
 *  is a legitimate first screen. Narrow this list if the intro should
 *  ever be restricted to specific routes instead. */
const INTRO_SKIP_PATHS = "/(admin|api|media|privacy|terms|cookies)(/|$)";

/** The exact inline script injected by the root layout (see above).
 *  Runs pre-paint; on the play path it stamps data-intro="play" on
 *  <html> and records the seen flag immediately (so a refresh or a
 *  second tab mid-animation can never replay the intro). */
export const INTRO_GATE_SCRIPT = `(function(){try{
var d=document.documentElement,k="${INTRO_SEEN_KEY}";
if(localStorage.getItem(k)){d.setAttribute("data-intro","skip");return}
if(new RegExp("^${INTRO_SKIP_PATHS}").test(location.pathname)){d.setAttribute("data-intro","skip");return}
localStorage.setItem(k,String(Date.now()));
d.setAttribute("data-intro","play");
}catch(e){}})();`;

/** The post-hydration read. The overlay plays only when the pre-paint
 *  gate said "play"; every other value (or an absent attribute — gate
 *  script never ran) means skip. SSR returns "skip" so the decision
 *  always belongs to the browser. */
export function readIntroGate(): "play" | "skip" {
  if (typeof document === "undefined") return "skip";
  return document.documentElement.getAttribute("data-intro") === "play"
    ? "play"
    : "skip";
}

/** The intro is handing the canvas back to the page (timed lift or
 *  Escape): switch the gate attribute so the pre-paint CSS releases
 *  the page content and the veil fades over the LIVE page, while the
 *  9s fail-safe rules stand down. */
export function markIntroDone(): void {
  document.documentElement.setAttribute("data-intro", "done");
}
