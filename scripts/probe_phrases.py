"""Log 42 pre-work: (A) wrap probe for hero phrase candidates — builds an
exact replica of the hero h1 (same font classes, same word/nbsp box
structure, same container measure) and counts wrapped lines for every
candidate at 10 widths; the 4 existing phrases must reproduce the
documented invariant (3 lines <640, 2 lines >=640) to validate the rig,
then the new phrase must match. (B) captures the CURRENT (pre-change)
headline geometry at 390/1280 for the before/after rise comparison.
"""
import asyncio
from playwright.async_api import async_playwright

URL = "http://localhost:3000"

H1_CLASSES = ("font-heading max-w-[13ch] text-[13.5vw] font-semibold "
              "leading-[1.04] tracking-[-0.02em] text-white sm:text-[10.3vw] "
              "md:text-[9.6vw] lg:text-[6.3rem] xl:text-[7rem]")

EXISTING = [
    "Software, crafted end to end.",
    "Design, led from first sketch.",
    "Code, engineered to scale.",
    "Products, shipped with care.",
]
CANDIDATES = [
    "Ideas, turned into impact.",
    "Partners, trusted from day one.",
    "Concepts, launched with intent.",
    "Brands, built for what's next.",
]

WIDTHS = [320, 360, 390, 639, 640, 768, 1024, 1280, 1440, 1920]

RIG = """(payload) => {
  const { phrase, h1Classes } = payload;
  // replica of the hero container chain: max-w-1400 + px-5 / md:px-10
  const wrap = document.createElement('div');
  wrap.style.cssText = 'max-width:1400px;padding:0 20px;';
  if (window.innerWidth >= 768) wrap.style.padding = '0 40px';
  const h1 = document.createElement('h1');
  h1.className = h1Classes;
  const span = document.createElement('span');
  span.style.display = 'block';
  const words = phrase.split(' ');
  words.forEach((w, wi) => {
    const ws = document.createElement('span');
    ws.className = 'inline-block whitespace-nowrap';
    ws.textContent = w;
    span.appendChild(ws);
    if (wi < words.length - 1) {
      const sp = document.createElement('span');
      sp.className = 'inline-block';
      sp.innerHTML = '&nbsp;';
      span.appendChild(sp);
    }
  });
  h1.appendChild(span);
  wrap.appendChild(h1);
  document.body.appendChild(wrap);
  const lh = parseFloat(getComputedStyle(h1).lineHeight);
  const lines = Math.round(h1.getBoundingClientRect().height / lh);
  const fs = getComputedStyle(h1).fontSize;
  const box = h1.getBoundingClientRect();
  wrap.remove();
  return { lines, fs: fs, w: Math.round(box.width), lh: Math.round(lh) };
}"""


async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch()

        print("=== A. wrap rig validation (existing 4 phrases) ===")
        page = await browser.new_page()
        await page.goto(URL, wait_until="networkidle")  # need the site stylesheet
        results = {}
        for w in WIDTHS:
            await page.set_viewport_size({"width": w, "height": 800})
            row = []
            for ph in EXISTING:
                r = await page.evaluate(RIG, {"phrase": ph, "h1Classes": H1_CLASSES})
                row.append(r["lines"])
                results.setdefault(ph, {})[w] = r
            print(f"  {w:>4}px: {row}")
        await page.close()

        print("=== A2. candidates ===")
        page = await browser.new_page()
        await page.goto(URL, wait_until="networkidle")
        for w in WIDTHS:
            await page.set_viewport_size({"width": w, "height": 800})
            row = []
            for ph in CANDIDATES:
                r = await page.evaluate(RIG, {"phrase": ph, "h1Classes": H1_CLASSES})
                row.append(r["lines"])
                results.setdefault(ph, {})[w] = r
            print(f"  {w:>4}px: {row}")
        await page.close()

        print("=== B. before-geometry (live hero) ===")
        for w, h in [(390, 844), (1280, 800)]:
            page = await browser.new_page(viewport={"width": w, "height": h})
            await page.goto(URL, wait_until="networkidle")
            await page.wait_for_timeout(800)
            g = await page.evaluate("""() => {
              const h1 = document.querySelector('h1');
              const talk = [...document.querySelectorAll('a')].filter(a =>
                a.textContent.trim().includes('Talk to us') &&
                a.getBoundingClientRect().height > 0)[0];
              const meta = [...document.querySelectorAll('span')].find(s =>
                (s.textContent||'').includes('Globally based'));
              return {
                h1Top: Math.round(h1.getBoundingClientRect().top),
                h1Height: Math.round(h1.getBoundingClientRect().height),
                talkTop: talk ? Math.round(talk.getBoundingClientRect().top) : null,
                globallyVisible: meta ? getComputedStyle(meta).display !== 'none' : false,
                heroH: document.querySelector('#top').offsetHeight,
                innerH: window.innerHeight,
              };
            }""")
            print(f"  {w}x{h}:", g)
            await page.close()
        await browser.close()


asyncio.run(main())
