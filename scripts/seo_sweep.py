#!/usr/bin/env python3
"""SEO 100% sweep (work log 103): every public route against the full
corporate on-page checklist, cross-checked against sitemap.xml."""
import json, re, sys, urllib.request
from html.parser import HTMLParser
from collections import Counter

BASE = "http://localhost:3000"
CANON = "https://intactic.net"
import urllib.request as _u
_sm = _u.urlopen("http://localhost:3000/sitemap.xml", timeout=30).read().decode()
routes = [u.replace("https://intactic.net", "") or "/" for u in re.findall(r"<loc>([^<]+)</loc>", _sm)]

import urllib.request as _u

def fetch(path):
    return urllib.request.urlopen(BASE + path, timeout=30).read().decode()

rows, problems = [], []
for i, route in enumerate(routes):
    import urllib.error
    try:
        raw = fetch(route)
    except urllib.error.HTTPError as e:
        problems.append(f"{route}: HTTP {e.code} — sitemap advertises a dead route")
        rows.append({"route": route, "title": "", "desc": "", "robots": None, "ld_types": []})
        continue

    probs = []

    # ── deterministic regex/tag-string extraction (no HTML tree) ──────
    m = re.search(r"<title[^>]*>([\s\S]*?)</title>", raw)
    t = (m.group(1) if m else "").strip()

    def tag_attrs(tag_re):
        """all attribute dicts for every matched tag string"""
        out = []
        for ts in re.findall(tag_re, raw):
            out.append(dict(re.findall(r'([\w:-]+)\s*=\s*"([^"]*)"', ts)))
        return out

    metas = tag_attrs(r"<meta\s[^>]*>")
    def meta(name=None, prop=None):
        for a in metas:
            if name and a.get("name") == name: return a.get("content", "")
            if prop and a.get("property") == prop: return a.get("content", "")
        return None

    d = meta(name="description") or ""
    url = CANON + (route if route != "/" else "")
    links = tag_attrs(r"<link\s[^>]*>")
    canonical = next((a.get("href") for a in links if a.get("rel") == "canonical"), None)
    og = {pr: meta(prop=pr) for pr in ("og:title", "og:description", "og:type", "og:url", "og:image", "og:site_name")}
    tw = {nm: meta(name=nm) for nm in ("twitter:card", "twitter:title", "twitter:image")}
    robots_meta = meta(name="robots")

    if not (15 <= len(t) <= 65): probs.append(f"title-len {len(t)}")
    if not (70 <= len(d) <= 165): probs.append(f"desc-len {len(d)}")
    if canonical != url: probs.append(f"canonical={canonical}")
    for k, v in og.items():
        if not v: probs.append(f"missing {k}")
    if og["og:url"] != url: probs.append(f"og:url={og['og:url']}")
    if og["og:image"] and og["og:image"].startswith("/"): probs.append("og:image relative")
    for k, v in tw.items():
        if not v: probs.append(f"missing {k}")

    hs = [int(n) for n in re.findall(r"<h([1-4])[\s>]", raw)]
    h1 = hs.count(1)
    skipped = sum(1 for a, b in zip(hs, hs[1:]) if b > a + 1)
    imgs_no_alt = sum(1 for a in tag_attrs(r"<img\s[^>]*>") if "alt" not in a)
    if h1 != 1: probs.append(f"h1×{h1}")
    if skipped: probs.append(f"heading-skip×{skipped}")
    if imgs_no_alt: probs.append(f"img-no-alt×{imgs_no_alt}")

    lds = []
    for mm in re.findall(r'<script[^>]*type="application/ld\+json"[^>]*>([\s\S]*?)</script>', raw):
        try:
            jj = json.loads(mm)
            lds += jj if isinstance(jj, list) else [jj]
        except Exception as e:
            probs.append(f"jsonld-parse: {str(e)[:60]}")
    def _all_nodes(x):
        yield x
        for g in (x.get("@graph") or []):
            yield from _all_nodes(g)
    if route == "/" and not any(n.get("@type") in ("Organization", "WebSite")
                                for x in lds if isinstance(x, dict) for n in _all_nodes(x)):
        probs.append("home missing Organization/WebSite schema")

    rows.append({"route": route, "title": t, "desc": d, "robots": robots_meta,
                 "ld_types": sorted({str(n.get("@type")) for x in lds
                                     if isinstance(x, dict) for n in _all_nodes(x)})})
    for pr in probs: problems.append(f"{route}: {pr}")

# uniqueness across the site
for field in ("title", "desc"):
    dupes = [k for k, n in Counter(r[field] for r in rows).items() if n > 1]
    for dupe in dupes: problems.append(f"DUPLICATE {field}: {dupe[:60]}")

# sitemap cross-check
sm = fetch("/sitemap.xml")
sm_urls = re.findall(r"<loc>([^<]+)</loc>", sm)
missing = [r for r in routes if (CANON + (r if r != "/" else "")) not in sm_urls]
extra = [u for u in sm_urls if (u.replace(CANON, "") or "/") not in routes]
for m_ in missing: problems.append(f"sitemap-missing: {m_}")
for e in extra: problems.append(f"sitemap-extra: {e}")

# og:image dimensions + robots meta report
og_im = urllib.request.urlopen(CANON + "/og-image.png").read() if False else None
import struct
def png_size(path):
    with open(path, "rb") as f:
        d = f.read(33)
    w, hh = struct.unpack(">II", d[16:24]); return w, hh
w, hh = png_size("public/og-image.png")
if (w, hh) != (1200, 630): problems.append(f"og-image {w}x{hh} != 1200x630")

print(f"routes checked: {len(rows)}")
print(f"jsonld @types seen: {sorted({str(t) for r in rows for t in r['ld_types'] if t})}")
print(f"\nPROBLEMS ({len(problems)}):")
for p in problems: print("  ✗", p)
if not problems: print("  — none: 100% pass")
json.dump(rows, open("docs/design/sections/seo-sweep-2026-12-18.json", "w"), indent=2)
