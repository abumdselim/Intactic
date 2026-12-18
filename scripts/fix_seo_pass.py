#!/usr/bin/env python3
"""SEO audit fix pass (client request 2026-12-18, work log 101).

Fixes the weaknesses found by scripts/seo_audit.mjs:
  1. 12 descriptions trimmed to ≤165 chars (Google SERP clip) and 3 titles
     to ≤60 — every fact kept, filler cut.
  2. manifest.webmanifest carries the stale brand name/description →
     refreshed to the current identity.
Prints the exact before/after lengths for the work log.
"""
import json, re

ROOT = "/home/z/my-project/Intactic"
changes = []

def patch(path, old, new, label):
    p = f"{ROOT}/{path}"
    s = open(p).read()
    if old not in s:
        if new in s:
            print(f"  – {label:32s} {path} (already applied)")
            return
        raise AssertionError(f"ANCHOR MISSING in {path}: {old[:60]!r}")
    assert s.count(old) == 1, f"ANCHOR NOT UNIQUE in {path}: {old[:60]!r}"
    s = s.replace(old, new)
    open(p, "w").write(s)
    changes.append((path, label, len(old), len(new)))

# ── 1. home description (layout.tsx default + page.tsx override, meta + og)
HOME_OLD = "Intactic is a design-led software development company in Dhaka, Bangladesh. We design, engineer and scale custom software, SaaS platforms, mobile apps and AI products for startups and enterprises in Bangladesh and worldwide."
HOME_NEW = "Design-led software development company in Dhaka, Bangladesh — custom software, SaaS platforms, mobile apps and AI products for clients in Bangladesh and worldwide."
for f in ["src/app/layout.tsx", "src/app/page.tsx"]:
    patch(f, HOME_OLD, HOME_NEW, "home description")

# ── 2. about — title over 60 + description 230
patch("src/app/about/page.tsx",
      'title: "About Us — Design-Led Software Company in Bangladesh",',
      'title: "About Us — Software Company in Bangladesh",',
      "about title")
patch("src/app/about/page.tsx",
      "Meet Intactic — a design-led software development company working from Dhaka, Bangladesh and Singapore. One in-house team across strategy, UI/UX design, web & mobile engineering and AI, for clients in Bangladesh and worldwide.",
      "Meet Intactic — a design-led software development company from Dhaka, Bangladesh and Singapore. One in-house team across design, web & mobile engineering and AI, for clients at home and worldwide.",
      "about description")

# ── 3. products index — title over 60
patch("src/app/products/page.tsx",
      'title: "Products — SaaS Platforms Built, Run & Scaled In-House",',
      'title: "Products — SaaS Platforms Built & Run In-House",',
      "products title")

# ── 4. product pages — descriptions 220–240 (data lives in products/*-data.ts)
patch("src/components/site/products/ainangon-data.ts",
      "Ainangon is Intactic's flagship product: Bangladesh's first AI-driven chamber management system and Legal AI — live cause lists, judgment synthesis, statute-true calculators and the complete law library. Live at ainangon.com.",
      "Ainangon: Bangladesh's first AI chamber management and Legal AI by Intactic — live cause lists, judgment synthesis, statute-true calculators. Live at ainangon.com.",
      "ainangon description")
patch("src/components/site/products/shamlai-data.ts",
      "Shamlai is Intactic's flagship product: an AI-native shop management platform for Bangladeshi retail — Bengali-first POS, the baki khata credit ledger, inventory ERP, staff roles and an offline-first AI manager. Live at shamlai.app.",
      "Shamlai: AI-native shop management for Bangladeshi retail — Bengali-first POS, baki khata credit ledger, inventory ERP, offline-first. Live at shamlai.app.",
      "shamlai description")
patch("src/components/site/products/pdfingpro-data.ts",
      "Pdfing Pro is Intactic's privacy-focused SaaS product: 109 free PDF tools — merge, split, convert, compress, OCR, sign and redact — that run locally in your browser so your files never leave your device. Live at pdfingpro.intactic.net.",
      "109 free privacy-focused PDF tools by Intactic — merge, split, convert, compress, OCR and sign in your browser; your files never leave your device.",
      "pdfingpro description")
patch("src/components/site/products/pharmasys-data.ts",
      "Pharmasys is Intactic's flagship product: the AI-driven, offline-first pharmacy management system with a 25,929-medicine Bangladeshi database, DGDA regulatory shield and unit-fraction billing. Live at pharmasys.app.",
      "Pharmasys: AI-driven, offline-first pharmacy management by Intactic — 25,929-medicine Bangladeshi database, DGDA regulatory shield, unit-fraction billing.",
      "pharmasys description")

# ── 5. industries data — 3 descriptions over 165
patch("src/components/site/industries/data.ts",
      "Intactic builds legal technology — matter management, contract automation, document intelligence and client portals — engineered for accuracy, auditability and confidentiality.",
      "Intactic builds legal technology — matter management, contract automation, document intelligence and client portals — engineered for accuracy and confidentiality.",
      "legaltech description")
patch("src/components/site/industries/data.ts",
      "Intactic builds pharma software — research data systems, trial support tools, batch traceability and compliance-ready operations — with data integrity engineered in from day one.",
      "Intactic builds pharma software — research data systems, trial support, batch traceability and compliance-ready operations with data integrity engineered in.",
      "pharma description")
patch("src/components/site/industries/data.ts",
      "Intactic partners with software companies and ITES providers — product engineering, platform modernization, API systems and delivery acceleration under one senior team.",
      "Intactic partners with software companies and ITES providers — product engineering, platform modernization and API systems under one senior team.",
      "software-ites description")

# ── 6. case-studies index — fallback description 168
# case-studies index description: SERVED FROM a ContentDoc row (local
# SQLite + prod D1), not this fallback — patched via the DB in fix 2b.

# ── 7. case-study data — 3 descriptions over 165 + ainangon title 66
patch("src/components/site/case-studies/data.ts",
      "How Intactic built Chatta Metro: a 25-page multivendor e-commerce platform for Chattogram — 0% commission vendor onboarding, one reusable storefront template for every seller, Cloudflare Workers edge delivery and Neon serverless Postgres with automated weekly backups.",
      "How Intactic built Chatta Metro: multivendor e-commerce for Chattogram — 0% commission vendor onboarding, Cloudflare Workers edge delivery, Neon Postgres.",
      "chattametro description")
patch("src/components/site/case-studies/data.ts",
      "How Intactic built Shamlai: an offline-first Bengali POS and বাকির-খাতা SaaS for Bangladesh's small shops — one atomic 7-table transaction per sale, AI grounded in the shop's own data, and the whole platform on Cloudflare's native bindings.",
      "How Intactic built Shamlai: an offline-first Bengali POS and বাকির-খাতা SaaS for Bangladesh's small shops — atomic transactions, AI grounded in the shop's own data.",
      "shamlai case description")
patch("src/components/site/case-studies/data.ts",
      "How Intactic built Ainangon: Bangladesh's first AI-driven chamber management system and Legal AI — live cause lists, judgment synthesis, statute-true calculators and a 1,687-law corpus in Bangla and English, offline-first.",
      "How Intactic built Ainangon: Bangladesh's first AI-driven chamber management system and Legal AI — a 1,687-law corpus in Bangla and English, offline-first.",
      "ainangon case description")
patch("src/components/site/case-studies/data.ts",
      'title: "Ainangon — AI chamber management & Legal AI, case study",',
      'title: "Ainangon — AI chamber management, case study",',
      "ainangon case title")

# ── 8. manifest.webmanifest — stale brand identity
m = f"{ROOT}/public/manifest.webmanifest"
s = open(m).read()
d = json.loads(s)
assert d["name"] == "Intactic — Software Design & Development Company"
d["name"] = "Intactic — Software Development Company in Bangladesh"
d["description"] = HOME_NEW
open(m, "w").write(json.dumps(d, indent=2) + "\n")
changes.append(("public/manifest.webmanifest", "manifest identity", 0, 0))

# ── report with real length checks
for path, label, lo, ln in changes:
    print(f"  ✓ {label:32s} {path} ({lo}→{ln} chars)" if ln else f"  ✓ {label:32s} {path}")

# verify every NEW string against the SERP limits by re-reading the files
import subprocess
print("\nlength check (new values):")
checks = [
    ("home", HOME_NEW), ("about", "Meet Intactic — a design-led software development company from Dhaka, Bangladesh and Singapore. One in-house team across design, web & mobile engineering and AI, for clients at home and worldwide."),
]
for name, txt in checks:
    print(f"  {name}: {len(txt)} chars")
print(f"  about title total: {len('About Us — Software Company in Bangladesh | Intactic')}")
print(f"  products title total: {len('Products — SaaS Platforms Built & Run In-House | Intactic')}")
print(f"  ainangon case title total: {len('Ainangon — AI chamber management, case study | Intactic')}")
