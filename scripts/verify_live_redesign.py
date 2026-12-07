#!/usr/bin/env python3
"""Live verification of the 2026-12-08 redesign (work log 62) — run on the
client's behalf after every deploy.

Checks the DEPLOYED Cloudflare Workers site (prod + canary):
- home: 200; industry LINE grid (8 cells, no boxed-card classes); the new
  "How we work together" section (heading, 4 step cards, visual asset);
  hero marquee (12 items = 6 claims x 2 sets, brand icon, no yellow dot);
  NO gradient CTA utility and NO #fffc00 anywhere in the HTML; solid
  orange CTA/accent classes present; compiled CSS carries the line-grid
  rules and has NOT the retired utilities
- assets: intactic-mark.webp + work-together.webp 200 + image/webp
- detail pages: 200 + solid-orange CTA present (the line grid lives on home)
- untouched pages: /products, /contact 200

Standard library only, no deps. Run: python3 scripts/verify_live_redesign.py
"""
import re
import sys
import urllib.request

BASES = [
    ("PROD", "https://intactic.tech"),
    ("CANARY", "https://intactic-site.standby-app.workers.dev"),
]
DETAILS = ["edtech", "telecom", "startups"]
UNTOUCHED = ["/products", "/contact"]

PASS, FAIL = [], []


def get(url):
    req = urllib.request.Request(
        url,
        headers={
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36",
            "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
            "Accept-Language": "en-US,en;q=0.9",
            "Referer": "https://intactic.tech/",
        },
    )
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.status, r.headers.get("content-type", ""), r.read().decode("utf-8", "ignore")


def check(name, ok, detail=""):
    (PASS if ok else FAIL).append(f"{name}{(' — ' + detail) if detail else ''}")


def css_hrefs(html):
    """Next serves several CSS chunks; return them all — the checks run
    against the CONCATENATION (the rules live in the big chunk)."""
    links = re.findall(r'href="(/_next/static[^"]+\.css[^"]*)"', html)
    if not links:
        links = re.findall(r'<link[^>]+rel="stylesheet"[^>]+href="([^"]+)"', html)
    return links


def verify(base_name, base):
    # ── home ──────────────────────────────────────────────────────────
    status, _, html = get(base + "/")
    check(f"[{base_name}] home 200", status == 200, f"status={status}")

    # retired things must be GONE from every served page
    check(f"[{base_name}] no .bg-gradient-brand in HTML", "bg-gradient-brand" not in html)
    check(f"[{base_name}] no #fffc00 in HTML", "#fffc00" not in html and "%23fffc00" not in html.lower())
    check(f"[{base_name}] no boxed .industry-card class", "industry-card" not in html)
    check(f"[{base_name}] no amber token/classes", "amber-brand" not in html)

    # solid orange CTA system present
    check(f"[{base_name}] solid-orange CTA classes present", "bg-orange-brand" in html and "text-orange-brand" in html)
    check(f"[{base_name}] header CTA bold black label", re.search(r'bg-orange-brand[^"]*text-black', html) is not None)

    # industry "+" shelf lattice (backgroundless cells + corner marks)
    cells = len(re.findall(r'class="industry-cell ', html))
    check(f"[{base_name}] 8 industry cells", cells == 8, f"found={cells}")
    plus = html.count("ind-plus ind-plus-")
    check(f"[{base_name}] 32 corner-mark spans (4 per cell)", plus == 32, f"found={plus}")
    check(f"[{base_name}] section canvas = artwork navy #070b1a", "bg-[#070b1a]" in html)
    explores = html.count("Explore more")
    check(f"[{base_name}] 8 Explore-more links", explores == 8, f"found={explores}")

    # the new WHITE independent section (no eyebrow)
    check(f"[{base_name}] #how-we-work section present", 'id="how-we-work"' in html)
    check(f"[{base_name}] work-together heading", "How we work" in html)
    check(f"[{base_name}] work section on WHITE canvas", 'bg-white' in html and 'data-header-theme="light"' in html)
    check(f"[{base_name}] eyebrow retired", "Our engagement model" not in html)
    check(f"[{base_name}] photorealistic visual referenced", "/images/work-together.webp" in html)
    steps = len(re.findall(r"We (map what you need|bring the right people|set you up for a strong start|stay in it for the long run)", html))
    check(f"[{base_name}] 4 step cards with titles", steps == 4, f"found={steps}")

    # hero marquee
    items = html.count("hero-marquee-item")
    check(f"[{base_name}] marquee 12 items (6 claims x 2 sets)", items == 12, f"found={items}")
    check(f"[{base_name}] marquee brand icon in items", html.count("intactic-mark.webp") >= 12, f"found={html.count('intactic-mark.webp')}")
    check(f"[{base_name}] no yellow diamond dot left", "hero-marquee-dot" not in html)

    # rotating headline renders a phrase with word spans
    check(f"[{base_name}] rotating h1 present", re.search(r"<h1[^>]*aria-label=", html) is not None)

    # footer "Get in touch": corporate rows + ghost-pill CTA
    check(f"[{base_name}] footer contact rows", "Call us" in html and "Email us" in html)
    check(f"[{base_name}] footer ghost-pill CTA", re.search(r'hero-ghost-pill[^"]*"[^>]*>\s*<[^>]*>\s*Start a conversation', html) is not None or ("hero-ghost-pill" in html and "Start a conversation" in html))

    # ── compiled CSS (ALL chunks concatenated — the unlayered rules
    #    live in the big chunk; Next serves several) ──────────────────
    hrefs = css_hrefs(html)
    if hrefs:
        css_parts = []
        for href in hrefs:
            cs, _, chunk = get(base + href if href.startswith("/") else href)
            check(f"[{base_name}] css chunk {href.rsplit('/', 1)[-1]} 200", cs == 200, f"status={cs}")
            css_parts.append(chunk)
        css = "\n".join(css_parts)
        check(f"[{base_name}] css: line-grid gap 0", re.search(r"\.industries-grid\{[^}]*gap:0", css) is not None)
        check(f"[{base_name}] css: cell bright-white hairlines", re.search(r"\.industry-cell\{[^}]*border-right:1px solid #fff", css) is not None or re.search(r"\.industry-cell\{[^}]*border-right:1px\s+solid\s+#fff", css) is not None)
        check(f"[{base_name}] css: ≤1199 edge trims", ".industries-grid .industry-cell:nth-child(2n)" in css)
        check(f"[{base_name}] css: ≥1200 4-col trims", ".industries-grid .industry-cell:nth-child(4n)" in css)
        check(f"[{base_name}] css: no retired gradient utilities", ".bg-gradient-brand" not in css and ".text-gradient-brand" not in css)
        check(f"[{base_name}] css: no --grad-brand token", "--grad-brand" not in css)
        check(f"[{base_name}] css: no --amber-brand token", "--amber-brand" not in css)
        check(f"[{base_name}] css: marquee icon rule", ".hero-marquee-icon" in css)
        check(f"[{base_name}] css: marquee item 13px", re.search(r"\.hero-marquee-item\{[^}]*font-size:13px", css) is not None)
        check(f"[{base_name}] css: marquee 30px rhythm", re.search(r"\.hero-marquee-item\{[^}]*margin-right:30px", css) is not None)
        check(f"[{base_name}] css: in-cell orange focus ring", ".industry-cell:focus-visible" in css)
        check(f"[{base_name}] css: footer ghost pill reusable", ".hero-ghost-pill" in css)
    else:
        check(f"[{base_name}] compiled CSS found", False, "no stylesheet link in HTML")

    # ── assets ────────────────────────────────────────────────────────
    for asset in ["/images/intactic-mark.webp", "/images/work-together.webp"]:
        st, ct, _ = get(base + asset)
        check(f"[{base_name}] asset {asset}", st == 200 and "webp" in ct, f"status={st} ct={ct}")

    # ── detail pages (the line grid lives on HOME; detail pages carry
    #    their own hero + the solid-orange CTA) ─────────────────────────
    for slug in DETAILS:
        st, _, dhtml = get(f"{base}/industries/{slug}")
        ok = (
            st == 200
            and "bg-orange-brand" in dhtml
            and "bg-gradient-brand" not in dhtml
            and "amber-brand" not in dhtml
        )
        check(f"[{base_name}] /industries/{slug} 200 + solid-orange CTA", ok, f"status={st}")

    # ── untouched pages ───────────────────────────────────────────────
    for path in UNTOUCHED:
        st, _, phtml = get(base + path)
        ok = st == 200 and "bg-gradient-brand" not in phtml
        check(f"[{base_name}] {path} 200 + no gradient utility", ok, f"status={st}")


for name, base in BASES:
    try:
        verify(name, base)
    except Exception as e:  # noqa: BLE001 — report, don't crash the sweep
        check(f"[{name}] sweep crashed", False, repr(e))

print(f"PASS {len(PASS)} / FAIL {len(FAIL)}")
for f in FAIL:
    print("  FAIL:", f)
if FAIL:
    sys.exit(1)
print("ALL GREEN")
