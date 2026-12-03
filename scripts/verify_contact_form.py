"""Log 43 verification: professional contact-form refinement on /contact.

Checks (1280x800, 390x844, 360x800, 320x700):
- structure: two numbered groups (01 About you / 02 The project, hairline
  between), labels wired htmlFor->id, company marked (optional), clearer
  select placeholders, privacy microcopy, full-width CTA on phones only
- invalid flow: empty submit -> 5 role=alert errors, first-invalid (name)
  focused, aria-invalid + aria-describedby wiring on the name input
- focus ring: amber (245,165,36) box-shadow on a focused control
- success flow: valid submit -> role=status panel with check icon, button
  relabels to "Open the email draft", data-mailto composes correctly
- zero horizontal overflow, zero console errors at every width
Screenshots -> download/screenshots/contact-form-*.
"""
import asyncio
from playwright.async_api import async_playwright

URL = "http://localhost:3000/contact"
SHOTS = "/home/z/my-project/download/screenshots"

STATIC = """() => {
  const form = document.querySelector('form[data-mailto]');
  const btn = form ? form.querySelector('button[type="submit"]') : null;
  const labels = form ? [...form.querySelectorAll('label')] : [];
  const wired = {};
  for (const l of labels) {
    const forId = l.getAttribute('for');
    wired[l.textContent.trim()] = !!(forId && document.getElementById(forId));
  }
  const selects = form ? [...form.querySelectorAll('select')] : [];
  const txt = form ? form.textContent || '' : '';
  const btnBox = btn ? btn.getBoundingClientRect() : null;
  const formBox = form ? form.getBoundingClientRect() : null;
  return {
    formPresent: !!form,
    groups: {
      g1: txt.includes('01') && txt.includes('About you'),
      g2: txt.includes('02') && txt.includes('The project'),
    },
    optionalCompany: labels.some(l => (l.textContent||'').includes('(optional)')),
    selectsPlaceholders: selects.map(s =>
      s.querySelector('option[value=""]').textContent),
    privacyLine: txt.includes('Nothing is sent from this page'),
    inputCount: form ? form.querySelectorAll('input').length : 0,
    selectCount: selects.length,
    textareaCount: form ? form.querySelectorAll('textarea').length : 0,
    wired,
    btnText: btn ? btn.textContent.trim() : null,
    btnFullWidth: btnBox && formBox
      ? Math.abs(btnBox.width - (formBox.width - 48)) < 8 : null,
    btnW: btnBox ? Math.round(btnBox.width) : null,
    overflow: document.documentElement.scrollWidth > window.innerWidth,
  };
}"""

INVALID = """() => {
  const form = document.querySelector('form[data-mailto]');
  const alerts = form ? [...form.querySelectorAll('[role="alert"]')].filter(
    a => (a.textContent||'').trim().length > 0) : [];
  const name = document.getElementById('f-name');
  const active = document.activeElement;
  return {
    alertCount: alerts.length,
    alertTexts: alerts.map(a => a.textContent.trim()),
    nameFocused: active === name,
    nameAriaInvalid: name ? name.getAttribute('aria-invalid') : null,
    nameDescribedBy: name ? name.getAttribute('aria-describedby') : null,
    nameErrExists: !!(document.getElementById('f-name-err')),
    btnText: form.querySelector('button[type="submit"]').textContent.trim(),
  };
}"""

RING = """() => {
  const email = document.getElementById('f-email');
  email.focus();
  return email.id;
}"""

RING_SETTLED = """() => {
  const email = document.getElementById('f-email');
  const cs = getComputedStyle(email);
  return {
    // 4th shadow layer = --tw-ring-shadow: amber #f5a524 @25%, 3px spread
    ringSet: cs.boxShadow.includes('0px 0px 0px 3px') &&
             cs.boxShadow.includes('0.25'),
    borderColor: cs.borderColor,  // amber/70 after the 200ms transition
  };
}"""

FILL = """(vals) => {
  document.getElementById('f-name').value = vals.name;
  document.getElementById('f-name').dispatchEvent(new Event('input', {bubbles: true}));
  document.getElementById('f-email').value = vals.email;
  document.getElementById('f-email').dispatchEvent(new Event('input', {bubbles: true}));
  const svc = document.getElementById('f-service');
  svc.value = vals.service;
  svc.dispatchEvent(new Event('change', {bubbles: true}));
  const bud = document.getElementById('f-budget');
  bud.value = vals.budget;
  bud.dispatchEvent(new Event('change', {bubbles: true}));
  const det = document.getElementById('f-details');
  det.value = vals.details;
  det.dispatchEvent(new Event('input', {bubbles: true}));
}"""

# React reads e.target.value — native setter needed for React to see it
FILL_REACT = """(vals) => {
  const setter = Object.getOwnPropertyDescriptor(
    window.HTMLInputElement.prototype, 'value').set;
  const tset = Object.getOwnPropertyDescriptor(
    window.HTMLTextAreaElement.prototype, 'value').set;
  const sset = Object.getOwnPropertyDescriptor(
    window.HTMLSelectElement.prototype, 'value').set;
  const fire = (el, v, set, ev) => { set.call(el, v);
    el.dispatchEvent(new Event(ev, {bubbles: true})); };
  fire(document.getElementById('f-name'), vals.name, setter, 'input');
  fire(document.getElementById('f-email'), vals.email, setter, 'input');
  fire(document.getElementById('f-service'), vals.service, sset, 'change');
  fire(document.getElementById('f-budget'), vals.budget, sset, 'change');
  fire(document.getElementById('f-details'), vals.details, tset, 'input');
}"""

SUCCESS = """() => {
  const form = document.querySelector('form[data-mailto]');
  const panel = form ? form.querySelector('[role="status"]') : null;
  const btn = form.querySelector('button[type="submit"]');
  const mailto = form.getAttribute('data-mailto');
  return {
    panelPresent: !!panel,
    panelTitle: panel ? panel.textContent.includes('Your email draft is ready.') : false,
    panelHasIcon: panel ? !!panel.querySelector('svg') : false,
    panelLink: panel ? !!panel.querySelector('a[href^="mailto:"]') : false,
    btnRelabel: btn.textContent.includes('Open the email draft'),
    mailtoOk: !!mailto && mailto.startsWith('mailto:hello@intactic.net?subject='),
    mailtoHasBody: !!mailto && mailto.includes('body='),
    alertsAfterSuccess: [...form.querySelectorAll('[role="alert"]')].filter(
      a => (a.textContent||'').trim().length > 0).length,
  };
}"""


async def main():
    errors = []
    async with async_playwright() as p:
        browser = await p.chromium.launch()

        # --- static structure at every width ---
        for w, h, label in [(1280, 800, "desktop"), (390, 844, "mobile"),
                            (360, 800, "mobile360"), (320, 700, "edge320")]:
            page = await browser.new_page(viewport={"width": w, "height": h})
            page.on("console", lambda m, l=label:
                    errors.append(f"{l}: {m.text}") if m.type == "error" else None)
            await page.goto(URL, wait_until="networkidle")
            await page.wait_for_timeout(400)
            data = await page.evaluate(STATIC)
            full = (w >= 640)
            expected_btn = "full" if not full else "auto"
            ok_btn = (data["btnFullWidth"] is True) if not full else (data["btnFullWidth"] is False)
            print(f"[static {w}x{h}] groups={data['groups']} optCo={data['optionalCompany']} "
                  f"placeholders={data['selectsPlaceholders']} privacy={data['privacyLine']} "
                  f"inputs={data['inputCount']}/{data['selectCount']}/{data['textareaCount']} "
                  f"btn={expected_btn}:{'OK' if ok_btn else 'FAIL'}({data['btnW']}px) "
                  f"overflow={data['overflow']}")
            bad_wiring = {k: v for k, v in data["wired"].items() if not v}
            print(f"  wiring: {'all OK' if not bad_wiring else bad_wiring}")

            if label == "desktop":
                form = page.locator("form[data-mailto]")
                await form.screenshot(path=f"{SHOTS}/contact-form-desktop.png")
                await page.evaluate(RING)
                await page.wait_for_timeout(400)  # settle the 200ms transition
                ring = await page.evaluate(RING_SETTLED)
                print(f"[ring 1280 settled] {ring}")
            if label == "mobile":
                form = page.locator("form[data-mailto]")
                await form.screenshot(path=f"{SHOTS}/contact-form-mobile.png")

            # --- invalid flow ---
            await page.click('button[type="submit"]')
            await page.wait_for_timeout(300)
            inv = await page.evaluate(INVALID)
            print(f"[invalid {w}x{h}] {inv}")
            await page.close()

        # --- full interaction flow at 390 and 1280 ---
        for w, h, label in [(390, 844, "mobile"), (1280, 800, "desktop")]:
            page = await browser.new_page(viewport={"width": w, "height": h})
            page.on("console", lambda m, l=label:
                    errors.append(f"{l}-flow: {m.text}") if m.type == "error" else None)
            await page.goto(URL, wait_until="networkidle")
            await page.wait_for_timeout(300)
            await page.evaluate(FILL_REACT, {
                "name": "Jane Rahman", "email": "jane@acme.com",
                "service": "Web & SaaS development", "budget": "$10,000 – $25,000",
                "details": "A B2B dashboard with heavy data tables; stuck on design."})
            await page.click('button[type="submit"]')
            await page.wait_for_timeout(600)
            succ = await page.evaluate(SUCCESS)
            print(f"[success {w}x{h}] {succ}")
            if label == "mobile" and succ["panelPresent"]:
                form = page.locator("form[data-mailto]")
                await form.screenshot(path=f"{SHOTS}/contact-form-success-mobile.png")
            await page.close()

        await browser.close()
    print(f"[console errors] {errors if errors else 'NONE'}")


asyncio.run(main())
