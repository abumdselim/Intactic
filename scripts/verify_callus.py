"""Log 41 verification: single hotline next to the GET IN TOUCH heading
(phone icon + +880 1410 788786, side by side on mobile too), the old
two-number "Call us" row and the "Based in" row REMOVED.
Probes: 1280x800 / 1920x1080 / 390x844 / 360x800 / 320x700 on /, plus
/about at 390. Screenshots -> download/screenshots/footer-callus-*.
"""
import asyncio
from playwright.async_api import async_playwright

URL = "http://localhost:3000"
SHOTS = "/home/z/my-project/download/screenshots"

PROBE = """() => {
  const f = document.querySelector('footer');
  const txt = f.textContent || '';
  const headings = [...f.querySelectorAll('p')].filter(p =>
    ['SITEMAP','COMPANY','GET IN TOUCH'].includes((p.textContent||'').trim().toUpperCase()));
  const git = headings.find(h => h.textContent.trim().toUpperCase() === 'GET IN TOUCH');
  const tel = f.querySelector('a[href="tel:+8801410788786"]');
  const old1 = f.querySelector('a[href="tel:+8809678791213"]');
  const old2 = f.querySelector('a[href="tel:+8801410177888"]');
  const mail = f.querySelector('a[href="mailto:hello@intactic.net"]');
  const convo = [...f.querySelectorAll('a')].find(a =>
    (a.textContent||'').includes('Start a conversation'));
  const out = {
    telPresent: !!tel,
    telText: tel ? tel.textContent.trim() : null,
    telIcon: tel ? !!tel.querySelector('svg') : false,
    telIconFirst: tel ? !!(tel.firstElementChild &&
      tel.firstElementChild.tagName.toLowerCase() === 'svg') : false,
    oldHotlinesLeft: [!!old1, !!old2].filter(Boolean).length,
    basedInGone: !txt.includes('Based in') && !txt.includes('Dhaka') &&
                 !txt.includes('Singapore') && !txt.includes('Serving clients globally'),
    emailRow: !!mail,
    convoRow: !!convo,
    headingCount: headings.length,
    overflow: document.documentElement.scrollWidth > window.innerWidth,
    sameRow: null, rightOfHeading: null, centersAligned: null,
    gitSize: null, gitWeight: null, gitTracking: null,
    telSize: null, telWeight: null, telColor: null,
  };
  if (git && tel) {
    const g = git.getBoundingClientRect();
    const t = tel.getBoundingClientRect();
    const cg = getComputedStyle(git), ct = getComputedStyle(tel);
    out.gitSize = cg.fontSize; out.gitWeight = cg.fontWeight; out.gitTracking = cg.letterSpacing;
    out.telSize = ct.fontSize; out.telWeight = ct.fontWeight; out.telColor = ct.color;
    out.sameRow = t.top < g.bottom && t.bottom > g.top && t.left > g.right - 1;
    out.rightOfHeading = t.left >= g.right - 1;
    out.centersAligned = Math.abs((g.top + g.height/2) - (t.top + t.height/2)) < 2.5;
  }
  return out;
}"""

HERO = """() => {
  const h1 = document.querySelector('h1');
  return h1 ? {heroWeight: getComputedStyle(h1).fontWeight,
               heroColor: getComputedStyle(h1).color} : null;
}"""


async def run_page(browser, w, h, path, label, errors, shot=None):
    page = await browser.new_page(viewport={"width": w, "height": h})
    page.on("console", lambda m: errors.append(f"{label}: {m.text}") if m.type == "error" else None)
    await page.goto(URL + path, wait_until="networkidle")
    await page.wait_for_timeout(400)
    data = await page.evaluate(PROBE)
    print(f"[{label} {w}x{h}]", data)
    if path == "/":
        print(f"[{label} hero]", await page.evaluate(HERO))
    if shot:
        footer = page.locator("footer")
        await footer.screenshot(path=f"{SHOTS}/{shot}")
        print(f"[shot] {shot}")
    await page.close()
    return data


async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        errors = []
        await run_page(browser, 1280, 800, "/", "desktop", errors, "footer-callus-desktop.png")
        await run_page(browser, 1920, 1080, "/", "wide", errors, "footer-callus-wide.png")
        await run_page(browser, 390, 844, "/", "mobile", errors, "footer-callus-mobile.png")
        await run_page(browser, 360, 800, "/", "narrow360", errors)
        await run_page(browser, 320, 700, "/", "narrow320", errors)
        await run_page(browser, 390, 844, "/about", "about-mobile", errors)
        await browser.close()
        print(f"\nconsole errors: {len(errors)}")
        for e in errors:
            print("  ", e)


asyncio.run(main())
