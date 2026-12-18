#!/usr/bin/env python3
"""Work log 102 v2 — completes the timeline fix (the first pass wrapped the
<ol> but left the spine <span> as its first child, still invalid HTML5).
Now the spine moves ABOVE the <ol>, inside the positioning wrapper, and the
services shell (navy gradient variant) gets the full wrapper treatment too.
"""
import re

def swap_span_before_ol(path, ol_open_old, ol_open_new, span_block, label):
    """moves the spine block from after the <ol> to before it"""
    s = open(path).read()
    # remove: <ol ...>\n<spine block>   →   <spine block>\n<ol ...>
    old = ol_open_old + "\n" + span_block
    new = span_block + "\n" + ol_open_new
    assert s.count(old) == 1, f"{path}: anchor ×{s.count(old)} ({label})"
    open(path, "w").write(s.replace(old, new))
    print(f"  ✓ {label}")

SPINE_W = '''          {/* hairline spine on the left of the steps */}
          <span
            aria-hidden="true"
            className="absolute bottom-4 left-[19px] top-4 w-px bg-gradient-to-b from-white/25 via-white/12 to-transparent md:left-[23px]"
          />'''

# 1. products + industries (already wrapped by fix_html_validity.py — span swaps)
for f, lbl in [("src/components/site/products/page-shell.tsx", "products: spine out of ol"),
               ("src/components/site/industries/page-shell.tsx", "industries: spine out of ol")]:
    swap_span_before_ol(f,
        '          <ol className="flex flex-col gap-10 md:gap-12">',
        '          <ol className="flex flex-col gap-10 md:gap-12">',
        SPINE_W, lbl)

# 2. shamlai (different indent + wrapper already added)
SPINE_S = '''            {/* hairline spine on the left of the steps */}
            <span
              aria-hidden="true"
              className="absolute bottom-4 left-[19px] top-4 w-px bg-gradient-to-b from-white/25 via-white/12 to-transparent md:left-[23px]"
            />'''
swap_span_before_ol("src/components/site/products/shamlai-page.tsx",
    '            <ol className="flex flex-col gap-10 md:gap-12">',
    '            <ol className="flex flex-col gap-10 md:gap-12">',
    SPINE_S, "shamlai: spine out of ol")

# 3. services/page-shell.tsx — full wrap (was missed by the first pass)
p = "src/components/site/services/page-shell.tsx"; s = open(p).read()
SPINE_N = '''          {/* hairline spine on the left of the steps */}
          <span
            aria-hidden="true"
            className="absolute bottom-4 left-[19px] top-4 w-px bg-gradient-to-b from-navy/25 via-navy/12 to-transparent md:left-[23px]"
          />'''
old = '<ol className="relative mt-12 flex max-w-[860px] flex-col gap-10 md:mt-16 md:gap-12 lg:ml-[calc((100%-860px)/2)]">\n' + SPINE_N
new = '<div className="relative mt-12 max-w-[860px] md:mt-16 lg:ml-[calc((100%-860px)/2)]">\n' + SPINE_N + '\n          <ol className="flex flex-col gap-10 md:gap-12">'
assert s.count(old) == 1, f"services opening ×{s.count(old)}"
s = s.replace(old, new)
m = re.search(r"          \)\)\}\n(          </ol>)", s)
assert m, "services closing anchor"
s = s[:m.start()] + "          )}\n          </ol>\n        </div>" + s[m.end():]
open(p, "w").write(s)
print("  ✓ services: ol → wrapper+spine+list")
print("done")
