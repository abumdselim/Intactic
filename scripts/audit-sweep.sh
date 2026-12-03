#!/bin/bash
# Full-site responsive sweep: every route x 3 viewports.
# Reports horizontal overflow, offending elements, clipped text, page errors.
ROUTES=(/ /about /contact /privacy /cookies /terms /products /products/shamlai \
  /industries/startups /industries/edtech /industries/ecommerce /industries/legaltech \
  /industries/pharma /industries/telecom /industries/retail /industries/software-ites)
VIEWPORTS=("390 844" "768 1024" "1440 900")
SCAN="$(cat /home/z/my-project/project-i/scripts/overflow-scan.js)"
OUT=/home/z/my-project/project-i/scripts/audit-report.txt
: > "$OUT"
for vp in "${VIEWPORTS[@]}"; do
  w=$(echo "$vp" | cut -d' ' -f1); h=$(echo "$vp" | cut -d' ' -f2)
  agent-browser set viewport "$w" "$h" >/dev/null 2>&1
  for r in "${ROUTES[@]}"; do
    agent-browser open "http://localhost:3000$r" --wait 2200 >/dev/null 2>&1
    RES=$(agent-browser eval "$SCAN" 2>/dev/null | tail -1)
    ERR=$(agent-browser errors 2>/dev/null | grep -v "^No errors\|^$" | head -1 | cut -c1-90)
    echo "[$w] $r => $RES ${ERR:+ ERROR:$ERR}" >> "$OUT"
  done
done
echo DONE >> "$OUT"
wc -l "$OUT"
