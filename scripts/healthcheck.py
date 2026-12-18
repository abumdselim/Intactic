#!/usr/bin/env python3
"""Intactic production health-check — the daily probe (work log 106).

Closes the audit's -1 Reliability deduction (2026-12-18): deploy success
was verified manually, nobody noticed if the site went dark between
deploys. This script is the standing probe — safe to run from anywhere
(no credentials, read-only GETs against the live site):

    python3 scripts/healthcheck.py            # PROD (default)
    python3 scripts/healthcheck.py <base-url> # any environment

Checks: core routes 200 with their content marker, the 404 contract,
retired assets answering 404, security headers present, and a home-HTML
weight sanity ceiling. Exits 1 on any failure so a scheduler/cron can
alert on the exit code.
"""
import sys
import urllib.error
import urllib.request

BASE = sys.argv[1] if len(sys.argv) > 1 else "https://intactic.net"
UA = {"User-Agent": "Mozilla/5.0 (X11; Linux x86_64) intactic-healthcheck"}

PASS, FAIL = [], []


def get(path, method="GET"):
    req = urllib.request.Request(BASE + path, headers=UA, method=method)
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            # keep the email.message.Message object — its .get() is
            # case-insensitive; dict() would make lookups case-sensitive
            # and miss the lowercase live header names
            return r.status, r.headers, r.read()
    except urllib.error.HTTPError as e:
        return e.code, e.headers, e.read()


def check(name, ok, detail=""):
    (PASS if ok else FAIL).append(name)
    print(f"{'PASS' if ok else 'FAIL'}  {name}" + (f"  [{detail}]" if detail else ""))


# 1. core routes + content marker
for path, marker in [
    ("/", "Personalized for"),
    ("/industries/edtech", "images/industries/edtech-hero.webp"),
    ("/products", "Shamlai"),
    ("/products/shamlai", "products/shamlai/dashboard.webp"),
    ("/contact", "intactic"),
    ("/privacy", "Privacy"),
]:
    try:
        st, _, body = get(path)
        ok = st == 200 and marker in body.decode("utf-8", "replace")
        check(f"GET {path} 200 + marker", ok, f"status={st}")
    except Exception as e:  # noqa: BLE001 — a probe must never crash
        check(f"GET {path} 200 + marker", False, f"error={e!r}")

# 2. the 404 contract (correct status, not a soft 200)
try:
    st, _, _ = get("/this-route-does-not-exist")
    check("missing route answers 404", st == 404, f"status={st}")
except urllib.error.HTTPError as e:
    check("missing route answers 404", e.code == 404, f"status={e.code}")

# 3. retired assets stay retired (must answer 404, never 200)
for path in ["/images/industries/edtech.webp", "/industries/edtech.jpg",
             "/products/shamlai/dashboard.jpg"]:
    st, _, _ = get(path)
    check(f"retired asset 404: {path}", st == 404, f"status={st}")

# 4. security headers on the home page
st, hdrs, _ = get("/")
csp = hdrs.get("Content-Security-Policy", "")
check("CSP header present + frame-ancestors none",
      "frame-ancestors 'none'" in csp, f"len={len(csp)}")
check("HSTS header present", "max-age=" in hdrs.get("Strict-Transport-Security", ""))
check("nosniff present", hdrs.get("X-Content-Type-Options", "").lower() == "nosniff")

# 5. weight sanity — home HTML under the audit baseline (272 KB → 400 KB ceiling)
st, _, body = get("/")
kb = len(body) / 1024
check("home HTML < 400 KB", st == 200 and kb < 400, f"{kb:.0f} KB")

print()
print(f"TOTAL: {len(PASS)} passed, {len(FAIL)} failed  ·  target: {BASE}")
sys.exit(1 if FAIL else 0)
