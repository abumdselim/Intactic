import asyncio
from playwright.async_api import async_playwright

URL = "http://localhost:3000"

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        errors = []

        # standard mobile 390x844
        m = await browser.new_page(viewport={"width": 390, "height": 844})
        m.on("console", lambda msg: errors.append(msg.text) if msg.type == "error" else None)
        await m.goto(URL, wait_until="networkidle")
        await m.wait_for_timeout(2200)
        await m.screenshot(path="/tmp/render/v-mobile-hero.png")

        # check hero fills exactly one viewport (no capabilities peeking)
        fit = await m.evaluate(
            "() => { const s = document.querySelector('#top'); return { h: s.offsetHeight, vh: window.innerHeight }; }"
        )
        print("hero height vs viewport:", fit)

        # small phone 360x640
        s = await browser.new_page(viewport={"width": 360, "height": 640})
        s.on("console", lambda msg: errors.append(msg.text) if msg.type == "error" else None)
        await s.goto(URL, wait_until="networkidle")
        await s.wait_for_timeout(2000)
        await s.screenshot(path="/tmp/render/v-small-hero.png")
        fit2 = await s.evaluate(
            "() => { const s = document.querySelector('#top'); return { h: s.offsetHeight, vh: window.innerHeight }; }"
        )
        print("small hero height vs viewport:", fit2)

        # tiny phone 320x568
        t = await browser.new_page(viewport={"width": 320, "height": 568})
        await t.goto(URL, wait_until="networkidle")
        await t.wait_for_timeout(2000)
        await t.screenshot(path="/tmp/render/v-tiny-hero.png")
        fit3 = await t.evaluate(
            "() => { const s = document.querySelector('#top'); return { h: s.offsetHeight, vh: window.innerHeight }; }"
        )
        print("tiny hero height vs viewport:", fit3)

        # capabilities light section (mobile)
        await m.evaluate("document.querySelector('#capabilities').scrollIntoView()")
        await m.wait_for_timeout(1800)
        await m.screenshot(path="/tmp/render/v-mobile-caps.png")

        # desktop caps + footer
        d = await browser.new_page(viewport={"width": 1600, "height": 900})
        d.on("console", lambda msg: errors.append(msg.text) if msg.type == "error" else None)
        await d.goto(URL, wait_until="networkidle")
        await d.wait_for_timeout(2200)
        await d.evaluate("document.querySelector('#capabilities').scrollIntoView()")
        await d.wait_for_timeout(1800)
        await d.screenshot(path="/tmp/render/v-desktop-caps.png")
        await d.evaluate("document.querySelector('footer').scrollIntoView(false)")
        await d.wait_for_timeout(1500)
        await d.screenshot(path="/tmp/render/v-desktop-footer.png")

        # mobile footer
        await m.evaluate("document.querySelector('footer').scrollIntoView(false)")
        await m.wait_for_timeout(1500)
        await m.screenshot(path="/tmp/render/v-mobile-footer.png")

        # menu still opens fine
        await m.evaluate("window.scrollTo(0,0)")
        await m.wait_for_timeout(500)
        await m.click("button[aria-label='Open menu']")
        await m.wait_for_timeout(1000)
        await m.screenshot(path="/tmp/render/v-mobile-menu.png")

        print("console errors:", errors if errors else "none")
        await browser.close()

asyncio.run(main())
