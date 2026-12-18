#!/usr/bin/env python3
"""Live verification of the industries design — run on the client's behalf.

Updated to the CURRENT emblem contract (2026-12-18; the retired raster
card design of PR #1 is long gone, and the 2026-12-18 client pass
removed the "+" marks and drafting ordinals, moved the emblem into the
copy column and widened the stroke tiers):

- home: 200, 8 industry cells, 8 emblem SVGs, 8 Explore-more links,
  heading present, NO "+" shelf marks (ind-plus), NO ordinals
  (industry-ordinal)
- compiled CSS: emblem contract present with the BOLD tiers (.emb .p
  at 3.25), .industry-emblem left-aligned (flex-start), and the retired
  mark/ordinal rules absent
- detail pages: 200 + shipped v2 hero WebP + hero-OG JPEG (kept assets)
- retired assets: the deleted groups answer 404
  (images/industries/<slug>.webp, /industries/<slug>.jpg)
- untouched pages: /products, /contact 200
"""
import re
import sys
import urllib.error
import urllib.request

BASES = [
    ("PROD", "https://intactic.net"),
    # intactic-site.standby-app.workers.dev (CANARY) is NOT in this repo's
    # deploy pipeline — it serves a stale standby build from an earlier
    # experiment and misleads the probe; removed 2026-12-18 (work log 106).
]
SLUGS = ["edtech", "ecommerce", "legaltech", "pharma", "telecom", "retail", "software-ites", "startups"]
DETAILS = ["edtech", "telecom", "startups"]

PASS, FAIL = [], []


def get(url):
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (X11; Linux x86_64) live-verify"})
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.status, r.headers.get("content-type", ""), r.read()


def check(name, ok, detail=""):
    (PASS if ok else FAIL).append(name)
    print(f"{'PASS' if ok else 'FAIL'}  {name}" + (f"  [{detail}]" if detail else ""))


for tag, base in BASES:
    # ---------- home ----------
    st, ct, body = get(base + "/")
    html = body.decode("utf-8", "replace")
    check(f"[{tag}] home 200", st == 200, f"status={st} type={ct}")
    cells = html.count("industry-cell")
    check(f"[{tag}] 8 industry cells", cells == 8, f"count={cells}")
    emblems = html.count('class="emb')
    check(f"[{tag}] 8 emblem SVGs", emblems == 8, f"count={emblems}")
    explore = html.count("Explore more")
    check(f"[{tag}] 8 Explore-more links", explore == 8, f"count={explore}")
    check(f"[{tag}] section heading present", "Personalized for" in html and "every industry." in html)
    check(f"[{tag}] + marks removed", "ind-plus" not in html)
    check(f"[{tag}] ordinals removed", "industry-ordinal" not in html)

    # ---------- compiled CSS: the emblem contract ----------
    css_urls = re.findall(r'href="(/_next/static/(?:css|chunks)/[^"]+\.css)"', html)
    css = ""
    for u in css_urls:
        _, _, b = get(base + u)
        css += b.decode("utf-8", "replace")
    check(f"[{tag}] CSS: .industry-emblem rule present", ".industry-emblem" in css)
    check(f"[{tag}] CSS: emblem zone left-aligned", "justify-content:flex-start" in css.replace(" ", ""))
    check(f"[{tag}] CSS: bold primary tier 3.25",
          # minified CSS is de-spaced first, so ".emb .p" becomes ".emb.p"
          bool(re.search(r"\.emb\.p\{[^}]*stroke-width:calc\(3\.25", css.replace(" ", ""))),
          f"css_files={len(css_urls)}")
    check(f"[{tag}] CSS: retired mark rules absent", ".ind-plus" not in css)
    check(f"[{tag}] CSS: retired ordinal rule absent", ".industry-ordinal" not in css)

    # ---------- retired assets answer 404 ----------
    for path in ["/images/industries/edtech.webp", "/industries/edtech.jpg"]:
        try:
            st, _, _ = get(base + path)
        except urllib.error.HTTPError as e:
            st = e.code
        check(f"[{tag}] retired asset 404: {path}", st == 404, f"status={st}")

    if tag == "PROD":
        # ---------- detail pages (kept hero assets) ----------
        for slug in DETAILS:
            st, _, db = get(f"{base}/industries/{slug}")
            h = db.decode("utf-8", "replace")
            check(f"[PROD] /industries/{slug} 200 + hero webp",
                  st == 200 and f"images/industries/{slug}-hero.webp" in h, f"status={st}")
            check(f"[PROD] /industries/{slug} hero-OG present",
                  f"images/industries/{slug}-hero-og.jpg" in h)
        # ---------- untouched pages ----------
        for p in ["/products", "/contact"]:
            st, _, _ = get(base + p)
            check(f"[PROD] {p} 200 (untouched)", st == 200, f"status={st}")

print()
print(f"TOTAL: {len(PASS)} passed, {len(FAIL)} failed")
if FAIL:
    print("FAILED:", *FAIL, sep="\n  - ")
    sys.exit(1)
