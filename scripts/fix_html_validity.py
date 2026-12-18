#!/usr/bin/env python3
"""Work log 102 — HTML5 validity fixes found by html-validate.

1. Timeline <ol> blocks carried a decorative <span> (the hairline spine) as
   a DIRECT child — <ol> permits only <li> (and script/template). The spine
   moves to a positioning wrapper <div>; the <ol> stays a pure list.
   Same pattern in three shells: products, industries, shamlai.
2. availability.tsx put aria-label on a decorative icon <span> — the label
   text is already VISIBLE right below the icon (line: {w ? meta.label : …}),
   so the span becomes aria-hidden (decoration), the valid markup.

Verified afterwards: html-validate over all 31 routes → zero violations.
"""
import sys

def patch(path, old, new, label):
    s = open(path).read()
    assert s.count(old) == 1, f"{path}: anchor not unique ({s.count(old)}×) for {label}"
    open(path, "w").write(s.replace(old, new))
    print(f"  ✓ {label}")

# 1a. products/page-shell.tsx — opening + closing
patch("src/components/site/products/page-shell.tsx",
      '<ol className="relative mt-12 flex max-w-[860px] flex-col gap-10 md:mt-16 md:gap-12 lg:ml-[calc((100%-860px)/2)]">',
      '<div className="relative mt-12 max-w-[860px] md:mt-16 lg:ml-[calc((100%-860px)/2)]">\n'
      '          <ol className="flex flex-col gap-10 md:gap-12">',
      "products: ol → wrapper+list (opening)")
patch("src/components/site/products/page-shell.tsx",
      "          ))}\n        </ol>",
      "          ))}\n        </ol>\n        </div>",
      "products: ol → wrapper+list (closing)")

# 1b. industries/page-shell.tsx
patch("src/components/site/industries/page-shell.tsx",
      '<ol className="relative mt-12 flex max-w-[860px] flex-col gap-10 md:mt-16 md:gap-12 lg:ml-[calc((100%-860px)/2)]">',
      '<div className="relative mt-12 max-w-[860px] md:mt-16 lg:ml-[calc((100%-860px)/2)]">\n'
      '          <ol className="flex flex-col gap-10 md:gap-12">',
      "industries: ol → wrapper+list (opening)")
patch("src/components/site/industries/page-shell.tsx",
      "          ))}\n        </ol>",
      "          ))}\n        </ol>\n        </div>",
      "industries: ol → wrapper+list (closing)")

# 1c. shamlai-page.tsx (grid column variant, different indent)
patch("src/components/site/products/shamlai-page.tsx",
      '<ol className="relative flex flex-col gap-10 md:gap-12">',
      '<div className="relative">\n            <ol className="flex flex-col gap-10 md:gap-12">',
      "shamlai: ol → wrapper+list (opening)")
patch("src/components/site/products/shamlai-page.tsx",
      "            ))}\n          </ol>",
      "            ))}\n          </ol>\n          </div>",
      "shamlai: ol → wrapper+list (closing)")

# 2. availability icon span — visible label already on screen
patch("src/components/site/contact/availability.tsx",
      'aria-label={meta.label}',
      'aria-hidden="true"',
      "availability: decorative icon span → aria-hidden")
print("done")
