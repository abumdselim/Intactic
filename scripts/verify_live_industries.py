#!/usr/bin/env python3
"""Live verification of the industries redesign — run on the client's behalf.

Checks the DEPLOYED Cloudflare Workers site after the PR #1 merge:
- home: 200, 8 industry cards, 8 card WebPs, 8 Explore-more pills,
  refined blurb/pill classes, compiled CSS carries the solid-white
  pill wipe + var(--navy) + white card border + no glow shadow
- detail pages: 200 + v2 hero WebP
- card image asset: 200 + image/webp
- untouched pages: /products, /contact 200
"""
import re
import sys
import urllib.request

BASES = [
    ("PROD", "https://intactic.tech"),
    ("CANARY", "https://intactic-site.standby-app.workers.dev"),
]
SLUGS = ["edtech", "ecommerce", "legaltech", "pharma", "telecom", "retail", "software-ites", "startups"]
DETAILS = ["edtech", "telecom", "startups"]
BLURB_CLASS = "line-clamp-2 max-w-[30ch] text-[13px] font-normal leading-[1.5] text-white"

PASS, FAIL = [], []


def get(url):
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (X11; Linux x86_64) live-verify"})
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.status, r.headers.get("content-type", ""), r.read()


def check(name, ok, detail=""):
    (PASS if ok else FAIL).append(name)
    print(f"{'PASS' if ok else 'FAIL'}  {name}" + (f"  [{detail}]" if detail else ""))


WHITE_WIPE = re.compile(r"linear-gradient\(93deg,\s*#[fF]{3,6}\s*,\s*#[fF]{3,6}\)")

for tag, base in BASES:
    # ---------- home ----------
    st, ct, body = get(base + "/")
    html = body.decode("utf-8", "replace")
    check(f"[{tag}] home 200", st == 200, f"status={st} type={ct}")
    cards = html.count("industry-card")
    check(f"[{tag}] 8 industry cards", cards == 8, f"count={cards}")
    webps = set(re.findall(r"images/industries/([a-z-]+)\.webp", html)) & set(SLUGS)
    check(f"[{tag}] all 8 card WebPs referenced", webps == set(SLUGS), f"found={sorted(webps)}")
    explore = html.count("Explore more")
    check(f"[{tag}] 8 Explore-more pills", explore == 8, f"count={explore}")
    check(f"[{tag}] blurb class: regular 400 + bright white", BLURB_CLASS in html)
    pill_border = html.count("border-white/35")
    check(f"[{tag}] pill border white/35 on all 8", pill_border == 8, f"count={pill_border}")
    check(f"[{tag}] section heading present", "Personalized for" in html and "every industry." in html)

    # ---------- compiled CSS: the client refinements ----------
    css_urls = re.findall(r'href="(/_next/static/(?:css|chunks)/[^"]+\.css)"', html)
    css = ""
    for u in css_urls:
        _, _, b = get(base + u)
        css += b.decode("utf-8", "replace")
    check(f"[{tag}] CSS: .explore-pill rule present", ".explore-pill" in css)
    check(f"[{tag}] CSS: pill hover wipe = solid WHITE gradient",
          bool(WHITE_WIPE.search(css)),
          f"css_files={len(css_urls)}")
    check(f"[{tag}] CSS: pill text uses var(--navy)", "var(--navy)" in css)
    check(f"[{tag}] CSS: --navy defined as #0c162c",
          bool(re.search(r"--navy:\s*#0c162c", css)))
    icard = css.split(".industry-card")[1][:500] if ".industry-card" in css else ""
    check(f"[{tag}] CSS: card border is white",
          "border" in icard and ("#fff" in icard or "#FFF" in icard),
          icard[:80].replace("\n", " "))
    check(f"[{tag}] CSS: card no box-shadow at rest", "box-shadow" not in icard)
    check(f"[{tag}] CSS: old accent glow removed everywhere",
          "0 20px 60px" not in css)

    # ---------- card image asset ----------
    st, ct, b = get(base + "/images/industries/edtech.webp")
    check(f"[{tag}] card image edtech.webp", st == 200 and "image/webp" in ct and len(b) > 10000,
          f"status={st} type={ct} bytes={len(b)}")

    if tag == "PROD":
        # ---------- detail pages (v2 heroes) ----------
        for slug in DETAILS:
            st, _, db = get(f"{base}/industries/{slug}")
            h = db.decode("utf-8", "replace")
            check(f"[PROD] /industries/{slug} 200 + v2 hero",
                  st == 200 and f"images/industries/{slug}-hero.webp" in h, f"status={st}")
        # ---------- untouched pages ----------
        for p in ["/products", "/contact"]:
            st, _, _ = get(base + p)
            check(f"[PROD] {p} 200 (untouched)", st == 200, f"status={st}")

print()
print(f"TOTAL: {len(PASS)} passed, {len(FAIL)} failed")
if FAIL:
    print("FAILED:", *FAIL, sep="\n  - ")
    sys.exit(1)
