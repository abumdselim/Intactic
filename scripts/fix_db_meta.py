#!/usr/bin/env python3
"""Fix 2b (work log 101): the industry metaDescriptions that Google clips.

The audit (scripts/seo_audit.mjs) measured the SERVED descriptions:
legaltech 176, pharma 178, software-ites 168 chars — but these routes serve
their meta from ContentDoc rows (industry:<slug>), NOT the data.ts file, so
the data.ts trim alone never reaches production. This script patches the
same three strings in BOTH stores:
  • local SQLite (db/custom.db) — the dev source of truth
  • production Cloudflare D1 (the live source of truth) via the REST API

Reads credentials from upload/Intactic.txt without printing them.
Modes: read (default, prod read-only) | write (patch both stores).
"""
import json, sqlite3, sys, urllib.request

MODE = sys.argv[1] if len(sys.argv) > 1 else "read"

NEW = {
    "industry:legaltech": "Intactic builds legal technology — matter management, contract automation, document intelligence and client portals — engineered for accuracy and confidentiality.",
    "industry:pharma": "Intactic builds pharma software — research data systems, trial support, batch traceability and compliance-ready operations with data integrity engineered in.",
    "industry:software-ites": "Intactic partners with software companies and ITES providers — product engineering, platform modernization and API systems under one senior team.",
}

def patch_json(dj: str) -> tuple[str, str, str]:
    """returns (old_desc, new_desc, new_json) for one row — industry rows are
    flat (metaDescription at the top level; slug in the JSON, not the key)"""
    d = json.loads(dj)
    old = d["metaDescription"]
    new = NEW[f"industry:{d['slug']}"]
    d["metaDescription"] = new
    return old, new, json.dumps(d, ensure_ascii=False)

# ── local SQLite
db = sqlite3.connect("./db/custom.db")
for key, dj in db.execute("SELECT key, dataJson FROM ContentDoc WHERE key IN (?,?,?)",
                          tuple(NEW)):
    old, new, nj = patch_json(dj)
    print(f"LOCAL [{key}] {len(old)}→{len(new)}ch")
    if MODE == "write":
        db.execute("UPDATE ContentDoc SET dataJson=? WHERE key=?", (nj, key))
db.commit()
db.close()

# ── production D1 (credentials from upload/Intactic.txt — never printed)
# File format is label:value pairs: the account id sits on the line after
# "Account ID"; the API token is the line starting with cfat_.
lines = [l.strip() for l in open("/home/z/my-project/upload/Intactic.txt") if l.strip()]
token = next((l for l in lines if l.startswith("cfat_")), None)
account = None
for i, l in enumerate(lines):
    if l == "Account ID" and i + 1 < len(lines):
        account = lines[i + 1]
dbid = "c7100cff-3da1-4cae-a10a-f107ac5b4334"  # wrangler.jsonc d1_databases
assert token and account, "CF credentials not found in Intactic.txt"

def d1(sql, params=None):
    body = json.dumps({"sql": sql, "params": params or []}).encode()
    req = urllib.request.Request(
        f"https://api.cloudflare.com/client/v4/accounts/{account}/d1/database/{dbid}/query",
        data=body, method="POST",
        headers={"Authorization": f"Bearer {token}", "Content-Type": "application/json"})
    with urllib.request.urlopen(req) as r:
        out = json.loads(r.read())
    if not out.get("success"):
        raise RuntimeError(f"D1 API error: {out.get('errors')}")
    return out["result"][0]["results"]

rows = d1("SELECT key, dataJson FROM ContentDoc WHERE key IN (?,?,?)", list(NEW))
print(f"\nPROD D1 — {len(rows)} matching row(s)")
for row in rows:
    old, new, nj = patch_json(row["dataJson"])
    print(f"PROD  [{row['key']}] {len(old)}→{len(new)}ch")
    if MODE == "write":
        d1("UPDATE ContentDoc SET dataJson=? WHERE key=?", [nj, row["key"]])
        print(f"PROD  [{row['key']}] updated ✓")
missing = set(NEW) - {r["key"] for r in rows}
if missing:
    print(f"PROD D1 rows absent (code data.ts governs them): {missing}")
print(f"\nmode: {MODE} — run with 'write' to apply")
