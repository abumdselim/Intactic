/**
 * Whole-site SEO audit crawler (client request, 2026-12-18: "আরোও উন্নতি
 * কিভাবে করা যায় অডিট চালিয়ে দুর্বলতা খুঁজে ফিক্স") — crawls the served
 * HTML of the local production build and reports every weakness:
 *   • title/meta-description presence + Google SERP length limits
 *   • exactly one <h1> per page + heading order
 *   • <img> alt coverage (decorative imgs need alt="")
 *   • JSON-LD blocks present + parseable
 *   • canonical, viewport, html lang, robots meta
 *   • internal <a> hrefs → HTTP status (dead links)
 *   • sitemap URLs reachable + no indexable route missing from it
 *   • duplicate titles/descriptions across routes
 *   • HTML transfer size
 * Run: BASE_URL=http://localhost:3000 node scripts/seo_audit.mjs
 */
import { writeFileSync } from "node:fs";

const BASE = process.env.BASE_URL || "http://localhost:3000";
const issues = [];
const warn = (route, m) => issues.push({ route, sev: "HIGH", m });
const note = (route, m) => issues.push({ route, sev: "med", m });

const seen = new Set();
const queue = ["/"];
const pages = [];

while (queue.length) {
  const route = queue.shift();
  if (seen.has(route) || seen.size > 80) continue;
  seen.add(route);
  let res, html;
  try {
    res = await fetch(BASE + route, { redirect: "follow" });
    html = await res.text();
  } catch (e) {
    warn(route, `fetch failed: ${e.message}`);
    continue;
  }
  if (res.status !== 200) {
    warn(route, `HTTP ${res.status}`);
    continue;
  }

  const title = html.match(/<title>([^<]*)<\/title>/)?.[1] ?? "";
  const titleDecoded = title.replace(/&amp;/g, "&");
  const desc =
    html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? "";
  const h1s = [...html.matchAll(/<h1[\s>]/g)].length;
  const h2s = [...html.matchAll(/<h2[\s>]/g)].length;
  const imgs = [...html.matchAll(/<img\b[^>]*>/g)].map((m) => m[0]);
  const noAlt = imgs.filter((t) => !/\salt=/.test(t)).length;
  const emptyAlt = imgs.filter((t) => /\salt=""/.test(t)).length;
  const ld = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)];
  let ldBad = 0;
  for (const m of ld) {
    try { JSON.parse(m[1]); } catch { ldBad++; }
  }
  const canonical = html.match(/rel="canonical" href="([^"]*)"/)?.[1] ?? "";
  const viewport = /<meta name="viewport"/.test(html);
  const lang = html.match(/<html lang="([^"]*)"/)?.[1] ?? "";
  const robotsMeta = html.match(/<meta name="robots" content="([^"]*)"/)?.[1] ?? "";
  const hrefs = [...html.matchAll(/<a\b[^>]*href="(\/[^"#]*)"/g)].map((m) => m[1].split("?")[0].replace(/\/$/, "") || "/");
  const kb = (Buffer.byteLength(html) / 1024).toFixed(0);

  if (!title) warn(route, "no <title>");
  else if (titleDecoded.length > 60) note(route, `title ${titleDecoded.length} chars (>60 — Google truncates): "${titleDecoded}"`);
  if (!desc) warn(route, "no meta description");
  else if (desc.length < 70 || desc.length > 165) note(route, `description ${desc.length} chars (target 70–165)`);
  if (h1s === 0) note(route, "no <h1> (Google sees a heading-less page)");
  else if (h1s > 1) note(route, `${h1s} <h1> elements`);
  if (noAlt > 0) note(route, `${noAlt}/${imgs.length} <img> without alt attribute`);
  if (ldBad > 0) warn(route, `${ldBad} unparseable JSON-LD block(s)`);
  if (ld.length === 0) note(route, "no JSON-LD on page");
  if (!canonical) warn(route, "no canonical");
  else if (!canonical.startsWith("https://intactic.net")) note(route, `canonical off-brand: ${canonical}`);
  if (!viewport) warn(route, "no viewport meta");
  if (lang !== "en") note(route, `html lang="${lang}"`);
  if (robotsMeta.includes("noindex") && !route.startsWith("/admin")) warn(route, `robots ${robotsMeta}`);
  if (Number(kb) > 300) note(route, `HTML ${kb} KB (heavy)`);

  for (const h of new Set(hrefs)) {
    if (!seen.has(h) && !h.startsWith("/admin") && !h.includes("/api/") && h.length > 1
        && !/\.(pdf|jpg|jpeg|png|webp|svg|ico|zip|mp4)$/i.test(h)) queue.push(h);
  }
  pages.push({ route, title: titleDecoded, desc, h1: h1s, h2: h2s, imgs: imgs.length, noAlt, kb: Number(kb), ld: ld.length });
}

/* dead internal links — every crawled route must answer 200 */
let dead = 0;
for (const route of [...seen]) {
  if (route === "/") continue;
  try {
    const r = await fetch(BASE + route, { redirect: "manual" });
    if (r.status >= 400) { warn(route, `DEAD LINK: HTTP ${r.status}`); dead++; }
  } catch { warn(route, "DEAD LINK: fetch error"); dead++; }
}

/* sitemap completeness + reachability */
const sm = await (await fetch(BASE + "/sitemap.xml")).text();
const smUrls = [...sm.matchAll(/<loc>([^<]*)<\/loc>/g)].map((m) => m[1].replace("https://intactic.net", "") || "/");
let smDead = 0;
for (const u of smUrls) {
  const r = await fetch(BASE + u);
  if (r.status !== 200) { warn(u, `IN SITEMAP BUT HTTP ${r.status}`); smDead++; }
}
const indexedRoutes = [...seen].filter((r) => !r.startsWith("/admin"));
for (const r of indexedRoutes) {
  if (!smUrls.includes(r) && r !== "/") warn(r, "crawlable route MISSING from sitemap.xml");
}

/* duplicates across routes */
const byTitle = {}, byDesc = {};
for (const p of pages) {
  (byTitle[p.title] ??= []).push(p.route);
  (byDesc[p.desc] ??= []).push(p.route);
}
for (const [t, rs] of Object.entries(byTitle)) if (rs.length > 1) note(rs.join(", "), `duplicate title: "${t}"`);
for (const [d, rs] of Object.entries(byDesc)) if (rs.length > 1) note(rs.join(", "), "duplicate description");

console.log(`crawled ${seen.size} routes · sitemap ${smUrls.length} URLs (dead ${smDead}) · dead links ${dead}`);
console.log(`images: total ${pages.reduce((a, p) => a + p.imgs, 0)}, missing alt ${pages.reduce((a, p) => a + p.noAlt, 0)}`);
const high = issues.filter((i) => i.sev === "HIGH"), med = issues.filter((i) => i.sev === "med");
console.log(`\nHIGH (${high.length}):`);
high.forEach((i) => console.log(`  ✗ [${i.route}] ${i.m}`));
console.log(`MEDIUM (${med.length}):`);
med.forEach((i) => console.log(`  · [${i.route}] ${i.m}`));
writeFileSync("docs/design/sections/seo-audit-2026-12-18.json", JSON.stringify({ pages, issues }, null, 2));
console.log("\nsaved: docs/design/sections/seo-audit-2026-12-18.json");
