#!/bin/bash
# Admin panel responsive sweep: login once, then sweep admin routes x 3 viewports.
OUT=/home/z/my-project/project-i/scripts/audit-admin-report.txt
SCAN="$(cat /home/z/my-project/project-i/scripts/overflow-scan.js)"
: > "$OUT"
agent-browser set viewport 1440 900 >/dev/null 2>&1
agent-browser open "http://localhost:3000/admin/login" --wait 2500 >/dev/null 2>&1
agent-browser eval "(() => { const i = document.getElementById('admin-password'); const set = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype,'value').set; set.call(i,process.env.ADMIN_PASSWORD); i.dispatchEvent(new Event('input',{bubbles:true})); return 1; })()" >/dev/null 2>&1
agent-browser eval "(() => { document.querySelector('form button[type=submit]').click(); return 1; })()" >/dev/null 2>&1
sleep 2.5
for vp in "390 844" "768 1024" "1440 900"; do
  w=$(echo "$vp" | cut -d' ' -f1)
  agent-browser set viewport "$w" 900 >/dev/null 2>&1
  for r in /admin /admin/leads /admin/industries /admin/industries/edtech /admin/products /admin/products/shamlai /admin/settings /admin/login; do
    agent-browser open "http://localhost:3000$r" --wait 2600 >/dev/null 2>&1
    RES=$(agent-browser eval "$SCAN" 2>/dev/null | tail -1)
    echo "[$w] $r => $RES" >> "$OUT"
  done
done
echo DONE >> "$OUT"
grep -c "overflow\":true\|clipped\":\[" "$OUT" || true
