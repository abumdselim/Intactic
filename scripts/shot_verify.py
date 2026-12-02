import asyncio
from playwright.async_api import async_playwright

URL = "http://localhost:3000"

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        # desktop
        page = await browser.new_page(viewport={"width": 1600, "height": 900})
        errors = []
        page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
        await page.goto(URL, wait_until="networkidle")
        await page.wait_for_timeout(2500)
        await page.screenshot(path="/tmp/render/i-desktop-hero.png")

        # capabilities section
        await page.evaluate("document.querySelector('#capabilities').scrollIntoView()")
        await page.wait_for_timeout(1800)
        await page.screenshot(path="/tmp/render/i-desktop-caps.png")

        # mega menu open
        await page.evaluate("window.scrollTo(0,0)")
        await page.wait_for_timeout(600)
        await page.click("button[aria-label='Open menu']")
        await page.wait_for_timeout(1200)
        await page.screenshot(path="/tmp/render/i-desktop-menu.png")
        await page.click("button[aria-label='Close menu']")
        await page.wait_for_timeout(600)

        # mobile
        m = await browser.new_page(viewport={"width": 390, "height": 844})
        await m.goto(URL, wait_until="networkidle")
        await m.wait_for_timeout(2200)
        await m.screenshot(path="/tmp/render/i-mobile-hero.png")
        await m.evaluate("document.querySelector('#capabilities').scrollIntoView()")
        await m.wait_for_timeout(1500)
        await m.screenshot(path="/tmp/render/i-mobile-caps.png")

        print("console errors:", errors if errors else "none")
        await browser.close()

asyncio.run(main())

async def menu_shot():
    from playwright.async_api import async_playwright
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        m = await browser.new_page(viewport={"width": 390, "height": 844})
        await m.goto(URL, wait_until="networkidle")
        await m.wait_for_timeout(1500)
        await m.click("button[aria-label='Open menu']")
        await m.wait_for_timeout(1200)
        await m.screenshot(path="/tmp/render/i-mobile-menu.png")
        await browser.close()

import asyncio
asyncio.run(menu_shot())
