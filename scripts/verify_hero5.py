"""Log 42 verification: 5 rotating phrases (wrap invariant), Explore our
products button (mobile: under Talk to us / PC: beside, equal height),
mobile hero lift, Globally-based removed on PC. Live probes + screenshots.
"""
import asyncio
from playwright.async_api import async_playwright

URL = "http://localhost:3000"
SHOTS = "/home/z/my-project/download/screenshots"
PHRASES = [
    "Software, crafted end to end.",
    "Design, led from first sketch.",
    "Code, engineered to scale.",
    "Products, shipped with care.",
    "Partners, trusted from day one.",
]


async def sample_rotation(page, seconds, expect_lines):
    """Sample the live headline: (phrase, lineCount) during stable holds."""
    seen = {}
    for _ in range(int(seconds / 0.4)):
        r = await page.evaluate("""() => {
          const h1 = document.querySelector('h1');
          const spans = h1.querySelectorAll(':scope > span');
          if (spans.length !== 1) return null;   // mid-transition, skip
          const words = [...spans[0].querySelectorAll('span')].filter(s =>
            (s.className || '').includes('whitespace-nowrap'));
          if (!words.length) return null;
          const tops = new Set(words.map(w => Math.round(w.getBoundingClientRect().top)));
          return { label: h1.getAttribute('aria-label'), lines: tops.size };
        }""")
        if r and r["label"]:
            seen[r["label"]] = r["lines"]
        await page.wait_for_timeout(400)
    return seen


async def run(browser, w, h, label, errors, shot=None, rotation=False,
              expect_lines=None):
    page = await browser.new_page(viewport={"width": w, "height": h})
    page.on("console", lambda m: errors.append(f"{label}: {m.text}") if m.type == "error" else None)
    await page.goto(URL, wait_until="networkidle")
    await page.wait_for_timeout(900)

    g = await page.evaluate("""() => {
      const h1 = document.querySelector('h1');
      const vis = a => a.getBoundingClientRect().height > 0;
      const talk = [...document.querySelectorAll('a')].filter(a =>
        a.textContent.trim() === 'Talk to us' && vis(a))[0];
      const exp = [...document.querySelectorAll('a')].filter(a =>
        a.textContent.trim().includes('Explore our products') && vis(a))[0];
      const meta = [...document.querySelectorAll('span')].find(s =>
        (s.textContent||'').includes('Globally based'));
      const group = h1.parentElement;
      const out = {
        h1Top: Math.round(h1.getBoundingClientRect().top),
        groupTransform: getComputedStyle(group).transform,
        heroH: document.querySelector('#top').offsetHeight,
        innerH: window.innerHeight,
        overflow: document.documentElement.scrollWidth > window.innerWidth,
        expHref: exp ? exp.getAttribute('href') : null,
        expBg: exp ? getComputedStyle(exp).backgroundImage.slice(0, 30) : null,
        globallyDisplay: meta ? getComputedStyle(meta).display : 'gone',
      };
      if (talk && exp) {
        const t = talk.getBoundingClientRect(), e = exp.getBoundingClientRect();
        out.talk = { top: Math.round(t.top), left: Math.round(t.left),
                     bottom: Math.round(t.bottom), h: Math.round(t.height) };
        out.exp = { top: Math.round(e.top), left: Math.round(e.left),
                    h: Math.round(e.height) };
        out.belowOnMobile = e.top >= t.bottom - 2;
        out.besideOnPC = e.left > t.right && Math.abs(e.top - t.top) < 2;
        out.equalHeight = Math.abs(e.height - t.height) < 1;
        out.leftAligned = Math.abs(e.left - t.left) < 2;
      }
      return out;
    }""")
    print(f"[{label} {w}x{h}]", g)

    if rotation:
        seen = await sample_rotation(page, 22, expect_lines)
        print(f"[{label} rotation]", seen)
        ok = set(seen.keys()) == set(PHRASES) and all(
            v == expect_lines for v in seen.values()) and len(seen) == 5
        print(f"[{label} rotation-{'PASS' if ok else 'FAIL'}]")
    if shot:
        await page.screenshot(path=f"{SHOTS}/{shot}")
        print(f"[shot] {shot}")
    await page.close()


async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        errors = []
        await run(browser, 390, 844, "mobile", errors, "hero-explore-mobile.png",
                  rotation=True, expect_lines=3)
        await run(browser, 1280, 800, "desktop", errors, "hero-explore-desktop.png",
                  rotation=True, expect_lines=2)
        await run(browser, 1920, 1080, "wide", errors, "hero-explore-wide.png")
        await run(browser, 320, 568, "tiny", errors)
        await run(browser, 360, 640, "narrow360", errors)
        await run(browser, 700, 800, "tablet", errors)  # Globally line kept sm-md
        await browser.close()
        print(f"\nconsole errors: {len(errors)}")
        for e in errors:
            print("  ", e)


asyncio.run(main())
