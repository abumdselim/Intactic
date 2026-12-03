"""Official-pages restyle verification (client request, 2026-12-03):
buttons #fffc00 + navy-deep contents · headings bold+bigger · links 15px.
Checks DOM computed styles on PC (1280) + mobile (390), plus home regression.
"""
import asyncio
from playwright.async_api import async_playwright

BASE = "http://localhost:3000"
OUT = "/tmp/render"


async def probe(page, url, label):
    await page.goto(BASE + url, wait_until="networkidle")
    await page.wait_for_timeout(1800)
    data = await page.evaluate(
        """() => {
            const h1 = document.querySelector('h1');
            const h1cs = h1 ? getComputedStyle(h1) : null;
            const buttons = [...document.querySelectorAll('a, button')].filter(el => {
                const cs = getComputedStyle(el);
                return cs.backgroundColor === 'rgb(255, 252, 0)';
            }).map(el => {
                const cs = getComputedStyle(el);
                const icon = el.querySelector('svg');
                return {
                    text: el.textContent.trim().slice(0, 32),
                    bg: cs.backgroundColor,
                    color: cs.color,
                    weight: cs.fontWeight,
                    iconColor: icon ? getComputedStyle(icon).color : null,
                };
            });
            // every inline link inside main content
            const links = [...document.querySelectorAll('main a')].filter(a =>
                a.textContent.trim() && !a.querySelector('svg') && !a.className.toString().includes('rounded-2xl')
            ).map(a => {
                const cs = getComputedStyle(a);
                const r = a.getBoundingClientRect();
                return { text: a.textContent.trim().slice(0, 28), fs: cs.fontSize, fw: cs.fontWeight };
            });
            const h2s = [...document.querySelectorAll('main h2')].map(h => {
                const cs = getComputedStyle(h);
                return { text: h.textContent.trim().slice(0, 26), fw: cs.fontWeight, fs: cs.fontSize };
            });
            return {
                h1: h1cs ? { fw: h1cs.fontWeight, fs: h1cs.fontSize, lh: h1cs.lineHeight } : null,
                buttons,
                links,
                h2s,
                overflow: document.documentElement.scrollWidth > window.innerWidth,
            };
        }"""
    )
    print(f"== {label} ==")
    print("  h1:", data["h1"])
    for b in data["buttons"]:
        print("  BUTTON:", b)
    for l in data["links"]:
        print("  link:", l)
    for h in data["h2s"]:
        print("  h2:", h)
    print("  overflow:", data["overflow"])
    return data


async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        errors = []

        d = await browser.new_page(viewport={"width": 1280, "height": 800})
        d.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
        await probe(d, "/contact", "CONTACT desktop")
        await d.evaluate("window.scrollTo(0, document.body.scrollHeight)")
        await d.wait_for_timeout(1200)
        await d.screenshot(path=f"{OUT}/official-restyle-contact-desktop.png")
        await probe(d, "/about", "ABOUT desktop")
        await d.screenshot(path=f"{OUT}/official-restyle-about-desktop.png")
        await probe(d, "/cookies", "COOKIES desktop")
        await d.screenshot(path=f"{OUT}/official-restyle-cookies-desktop.png")

        m = await browser.new_page(viewport={"width": 390, "height": 844})
        m.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
        await probe(m, "/contact", "CONTACT mobile")
        await m.evaluate("window.scrollTo(0, document.body.scrollHeight)")
        await m.wait_for_timeout(1200)
        await m.screenshot(path=f"{OUT}/official-restyle-contact-mobile.png")
        await probe(m, "/about", "ABOUT mobile")
        await m.screenshot(path=f"{OUT}/official-restyle-about-mobile.png")

        # ── HOME regression: hero h1 600, home CTAs keep gradient ──
        h = await browser.new_page(viewport={"width": 1280, "height": 800})
        h.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
        await h.goto(BASE, wait_until="networkidle")
        await h.wait_for_timeout(2200)
        home = await h.evaluate(
            """() => {
                const h1 = document.querySelector('h1');
                const cta = [...document.querySelectorAll('a')].find(a => a.textContent.includes('Talk to us'));
                const capCta = [...document.querySelectorAll('a')].find(a => a.textContent.includes('Explore our services'));
                return {
                    heroH1: h1 ? { fw: getComputedStyle(h1).fontWeight, fs: getComputedStyle(h1).fontSize } : null,
                    talkToUs: cta ? getComputedStyle(cta).backgroundColor : null,
                    exploreCta: capCta ? getComputedStyle(capCta).backgroundImage.slice(0, 60) : null,
                };
            }"""
        )
        print("== HOME regression ==", home)

        print("console errors:", errors if errors else "none")
        await browser.close()


asyncio.run(main())
