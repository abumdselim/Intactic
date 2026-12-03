"""Footer before/after verification: geometry probes + screenshots on
both devices (1280x800 PC + 390x844 mobile), home page.
Usage: python3 scripts/verify_footer.py <tag>   (tag = before|after)
"""
import asyncio
import sys
from playwright.async_api import async_playwright

URL = "http://localhost:3000"
TAG = sys.argv[1] if len(sys.argv) > 1 else "shot"
OUT = "/tmp/render"


async def probe_footer(page, label):
    """DOM-level geometry probes of the footer."""
    data = await page.evaluate(
        """() => {
            const f = document.querySelector('footer');
            const headings = [...f.querySelectorAll('p')].filter(p => {
                const t = (p.textContent || '').trim().toUpperCase();
                return ['SITEMAP', 'COMPANY', 'GET IN TOUCH'].includes(t);
            });
            const out = {
                footerBg: getComputedStyle(f).backgroundColor,
                headingCount: headings.length,
                headings: headings.map(h => {
                    const cs = getComputedStyle(h);
                    return {
                        text: h.textContent.trim(),
                        fontSize: cs.fontSize,
                        fontWeight: cs.fontWeight,
                        letterSpacing: cs.letterSpacing,
                        transform: cs.transform,
                    };
                }),
                // gradient dash spans (bg-gradient-brand h-px w-4)
                dashCount: f.querySelectorAll('span.bg-gradient-brand.h-px.w-4').length,
                // any element still carrying a gradient background-image
                gradients: [...f.querySelectorAll('*')].filter(el => {
                    const bi = getComputedStyle(el).backgroundImage;
                    return bi && bi !== 'none';
                }).length,
                horizontalOverflow:
                    document.documentElement.scrollWidth > window.innerWidth,
            };
            return out;
        }"""
    )
    print(f"[{label}]", data)
    return data


async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        errors = []

        # ── Desktop 1280x800 ────────────────────────────────
        d = await browser.new_page(viewport={"width": 1280, "height": 800})
        d.on("console", lambda msg: errors.append(msg.text) if msg.type == "error" else None)
        await d.goto(URL, wait_until="networkidle")
        await d.wait_for_timeout(2200)
        await d.evaluate("document.querySelector('footer').scrollIntoView(false)")
        await d.wait_for_timeout(1500)
        await probe_footer(d, "desktop")
        await d.screenshot(path=f"{OUT}/footer-{TAG}-desktop.png")

        # ── Mobile 390x844 ──────────────────────────────────
        m = await browser.new_page(viewport={"width": 390, "height": 844})
        m.on("console", lambda msg: errors.append(msg.text) if msg.type == "error" else None)
        await m.goto(URL, wait_until="networkidle")
        await m.wait_for_timeout(2200)
        await m.evaluate("document.querySelector('footer').scrollIntoView(false)")
        await m.wait_for_timeout(1500)
        await probe_footer(m, "mobile")
        await m.screenshot(path=f"{OUT}/footer-{TAG}-mobile.png")

        # official page footer too (light canvas above footer)
        o = await browser.new_page(viewport={"width": 1280, "height": 800})
        o.on("console", lambda msg: errors.append(msg.text) if msg.type == "error" else None)
        await o.goto(URL + "/about", wait_until="networkidle")
        await o.wait_for_timeout(2000)
        await o.evaluate("document.querySelector('footer').scrollIntoView(false)")
        await o.wait_for_timeout(1200)
        await o.screenshot(path=f"{OUT}/footer-{TAG}-about-desktop.png")

        print("console errors:", errors if errors else "none")
        await browser.close()


asyncio.run(main())
