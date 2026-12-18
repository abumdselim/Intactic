#!/usr/bin/env python3
"""Work log 102 — the ainangon live-demo embed, fixed honestly.

Audit findings (scripts/browser_audit.mjs):
  1. demoSrc pointed at the same-origin /ainangon-live mount, which does not
     exist on intactic.net → hard 404 subresource + console error per visit.
  2. Pointing it at ainangon.com instead is ALSO impossible: ainangon.com
     ships frame-ancestors 'self', so cross-origin framing is refused
     (ERR_BLOCKED_BY_RESPONSE).

Fix: the device frames render REAL captures (app-tablet.png 1024×768 fits
the iPad chassis exactly; app-dashboard.png 1280×800 has the desktop
frame's 1.6 aspect) with the same scale engine, and the whole frame links
out to the running demo at ainangon.com. Copy updated to stay truthful,
CSP frame-src tightened back to 'self'.
"""
import re

PAGE = "src/components/site/products/ainangon-page.tsx"
DATA = "src/components/site/products/ainangon-data.ts"

s = open(PAGE).read()

# 1. swap the component (comment → return end, up to the Device frames marker)
start = "/* ── ScaledLivePreview — the live-app iframe engine"
end = "/* ── Device frames — the hardware stage"
i, j = s.index(start), s.index(end)
new_component = '''/* ── ScaledDemoShot — the demo showcase (work log 102) ──────────────────
   Was ScaledLivePreview: an iframe to the same-origin /ainangon-live mount.
   The corporate browser audit caught two hard problems: that mount does not
   exist on intactic.net (404 on every visit), and ainangon.com refuses
   cross-origin framing (frame-ancestors 'self' → ERR_BLOCKED_BY_RESPONSE).
   The showcase now renders REAL captures of the demo chamber at the device's
   native viewport with the identical scale engine, and the whole frame is
   one click from the running system at ainangon.com (new tab, noopener).
   origin-top-left scale → never a horizontal scrollbar; reserved height =
   nativeHeight × scale → nothing below ever jumps. */

function ScaledDemoShot({
  image,
  href,
  nativeWidth,
  nativeHeight,
  title,
}: {
  image: string;
  href: string;
  nativeWidth: number;
  nativeHeight: number;
  title: string;
}) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const [scale, setScale] = React.useState(1);

  React.useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const updateScale = () => {
      const w = el.clientWidth;
      if (w > 0) setScale(w / nativeWidth);
    };
    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(el);
    return () => observer.disconnect();
  }, [nativeWidth]);

  return (
    <div
      ref={containerRef}
      className="relative w-full overflow-hidden bg-white"
      style={{ height: `${Math.round(nativeHeight * scale)}px` }}
    >
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="group absolute left-0 top-0 block origin-top-left"
        style={{
          width: `${nativeWidth}px`,
          height: `${nativeHeight}px`,
          transform: `scale(${scale})`,
          transformOrigin: "top left",
        }}
        title="Open the live demo at ainangon.com (opens in a new tab)"
      >
        <img
          src={image}
          alt={title}
          width={nativeWidth}
          height={nativeHeight}
          loading="lazy"
        />
        <span className="bg-orange-brand absolute bottom-5 right-5 flex items-center gap-2 rounded-full px-4 py-2 text-[12px] font-semibold text-white opacity-0 shadow-lg transition-opacity duration-300 group-hover:opacity-100 focus-within:opacity-100 max-sm:opacity-100">
          Open live demo ↗
        </span>
      </a>
    </div>
  );
}

'''
s = s[:i] + new_component + s[j:]

# 2. the two call sites
old = """          <ScaledLivePreview
            src={DEMO_SRC}
            nativeWidth={1024}
            nativeHeight={768}
            title="Ainangon panel — live tablet view"
          />"""
new = """          <ScaledDemoShot
            image={AINANGON_PRODUCT.demoShotTablet}
            href={DEMO_SRC}
            nativeWidth={1024}
            nativeHeight={768}
            title="Ainangon panel — real tablet capture"
          />"""
assert old in s; s = s.replace(old, new)

old = """        <ScaledLivePreview
          src={DEMO_SRC}
          nativeWidth={1440}
          nativeHeight={900}
          title="Ainangon panel — live desktop view"
        />"""
new = """        <ScaledDemoShot
          image={AINANGON_PRODUCT.demoShotDesktop}
          href={DEMO_SRC}
          nativeWidth={1280}
          nativeHeight={800}
          title="Ainangon panel — real desktop capture"
        />"""
assert old in s; s = s.replace(old, new)
open(PAGE, "w").write(s)

# 3. data: shot fields + honest copy
d = open(DATA).read()
old = """  /* Corporate browser audit (work log 102): the live demo app is served
   * by ainangon.com (verified 200) — the old same-origin path assumed a
   * /ainangon-live mount on intactic.net that does not exist, so the iPad
   * frame embeded a hard 404 (console error on every visit). Cross-origin
   * is safe here: the sandbox's allow-same-origin applies to the FRAME's
   * own origin, which can no longer touch intactic.net's DOM/storage. */
  demoSrc: "https://ainangon.com/ainangon-live/app?preview=demo&theme=light","""
new = """  /* Live-demo URL (work log 102): served by ainangon.com (verified 200).
   * The old same-origin /ainangon-live path was a hard 404, and a direct
   * embed is impossible anyway — ainangon.com ships frame-ancestors 'self',
   * so the device frames show REAL captures (below) and link out here. */
  demoSrc: "https://ainangon.com/ainangon-live/app?preview=demo&theme=light",
  demoShotTablet: "/products/ainangon/app-tablet.png",
  demoShotDesktop: "/products/ainangon/app-dashboard.png","""
assert old in d; d = d.replace(old, new)

old = '''  demoTitle: "Not a screenshot —",
  demoAccent: "the running system.",
  demoIntro:
    "The frames below host Ainangon exactly as an advocate meets it: the courtroom iPad in the morning, the chamber PC in the afternoon. Both run the real system, live — the same build that serves ainangon.com, on a demo walkthrough session with synthetic data.",
  demoNote:
    "Switch the view below; the app renders at the device's true CSS width, so what you see is the genuine interface — real dockets, real Noto Serif Bengali typography, never an imitation.",'''
new = '''  demoTitle: "The running system —",
  demoAccent: "in real captures.",
  demoIntro:
    "The frames below show Ainangon exactly as an advocate meets it: the courtroom iPad in the morning, the chamber PC in the afternoon. Both are real captures from the same build that serves ainangon.com, running a demo walkthrough session with synthetic data — and one tap on a frame opens the live demo in a new tab.",
  demoNote:
    "Switch the view below; each frame renders the genuine interface at the device's true proportions — real dockets, real Noto Serif Bengali typography, never an imitation. The badge inside a frame opens the live demo at ainangon.com.",'''
assert old in d; d = d.replace(old, new)

old = "The frames above carry the rest of the system, live.\","
new = "The device frames above carry the rest of the system as real captures — the live demo is one click from each.\","
assert old in d; d = d.replace(old, new)
open(DATA, "w").write(d)

# 4. CSP: no cross-origin frame remains → tighten frame-src
n = open("next.config.ts").read()
old = '''      // ainangon.com: the iPad live-demo embed (products/ainangon) is the
      // only cross-origin frame on the site.
      "frame-src 'self' https://ainangon.com",'''
new = '''      // No cross-origin frames remain: the ainangon demo is screenshots +
      // a link-out (work log 102 — ainangon.com refuses framing anyway).
      "frame-src 'self'",'''
assert old in n; n = n.replace(old, new)
open("next.config.ts", "w").write(n)
print("✓ ScaledDemoShot + call sites + data + copy + CSP all patched")
