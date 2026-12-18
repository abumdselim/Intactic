/**
 * DevTools-grade audit (work log 103: "F12 চেপে দেখলেও সব প্রফেশনাল দেখাবে").
 * Captures the FULL console spectrum (error/warning/log/info/debug — not
 * just errors) on every public route in a production-grade Chromium, plus:
 *   • page errors, request failures, subresource ≥400, mixed-content (http://)
 *   • /favicon.ico (the browser's automatic request), manifest + its icons,
 *     apple-touch-icon — every URL a DevTools user sees resolving
 *   • sourcemap references in shipped JS (a broken .map URL = console noise)
 * Output: docs/design/sections/devtools-audit-2026-12-18.json + console log.
 * Run: BASE_URL=http://localhost:3000 node scripts/devtools_audit.mjs
 */
import { chromium } from "playwright";
import { writeFileSync } from "node:fs";

const BASE = process.env.BASE_URL || "http://localhost:3000";
/* routes = the live sitemap (work log 103): the audit list missed 16 real
   pages (founder /selim, /services index, 14 service pages) */
const sm = await (await fetch(BASE + "/sitemap.xml")).text();
const routes = [...new Set([...sm.matchAll(/<loc>([^<]+)<\/loc>/g)]
  .map((m) => m[1].replace("https://intactic.net", "") || "/"))];

const browser = await chromium.launch();
const perRoute = [], consoleAll = [];
for (const route of routes) {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  const rec = [];
  page.on("console", (m) => {
    /* ignore the standard aborted-RSC-prefetch failure noise, recorded for transparency */
    consoleAll.push({ route, type: m.type(), text: m.text().slice(0, 240) });
    rec.push(`${m.type()}: ${m.text().slice(0, 200)}`);
  });
  page.on("pageerror", (e) => rec.push(`PAGEERROR: ${String(e).slice(0, 200)}`));
  page.on("requestfailed", (req) => {
    const t = req.failure()?.errorText || "";
    if (t === "net::ERR_ABORTED" && req.url().includes("_rsc=")) return; // standard prefetch abort
    rec.push(`REQFAIL: ${t} ${req.url().slice(0, 160)}`);
  });
  page.on("response", (res) => {
    if (res.status() >= 400) rec.push(`HTTP${res.status()} ${res.url().slice(0, 160)}`);
    if (res.url().startsWith("http://") && !res.url().includes("localhost"))
      rec.push(`MIXED-CONTENT ${res.url().slice(0, 140)}`);
  });
  await page.goto(BASE + route, { waitUntil: "networkidle", timeout: 30000 });
  await page.waitForTimeout(600);
  if (rec.length) perRoute.push({ route, messages: rec });
  await ctx.close();
}

/* browser-automatic + PWA surfaces */
const ctx = await browser.newContext();
const page = await ctx.newPage();
const extra = [];
page.on("response", (r) => extra.push(`${r.status()} ${r.url().replace(BASE, "")}`));
page.on("console", (m) => extra.push(`console.${m.type()}: ${m.text().slice(0, 200)}`));
await page.goto(BASE + "/", { waitUntil: "networkidle" });
const favicon = await page.evaluate(async () => {
  const out = {};
  for (const u of ["/favicon.ico", "/icon-192.png", "/icon-512.png",
    "/apple-icon.png", "/robots.txt", "/sitemap.xml", "/manifest.webmanifest"]) {
    try { const r = await fetch(u); out[u] = r.status; } catch { out[u] = "ERR"; }
  }
  return out;
});
/* manifest icon URLs actually resolve? */
let manifestIcons = [];
try {
  const mj = await page.evaluate(async () => {
    const link = document.querySelector('link[rel="manifest"]');
    const url = link ? new URL(link.getAttribute("href"), location.href).href : null;
    if (!url) return null;
    const r = await fetch(url); const j = await r.json();
    return (j.icons || []).map((i) => i.src);
  });
  if (mj) {
    for (const src of mj) {
      const r = await page.evaluate(async (s) => {
        try { return (await fetch(new URL(s, location.href).href)).status; } catch { return "ERR"; }
      }, src);
      manifestIcons.push(`${r} ${src}`);
    }
  }
} catch (e) { manifestIcons = ["parse-fail"]; }
/* sourcemap references in prod chunks */
const smap = await page.evaluate(async () => {
  const js = performance.getEntriesByType("resource").map((e) => e.name).filter((n) => n.endsWith(".js")).slice(0, 12);
  let refs = 0;
  for (const u of js) {
    try { const t = await (await fetch(u)).text();
      if (t.includes("sourceMappingURL")) refs++;
    } catch {}
  }
  return { checked: js.length, withSourceMap: refs };
});
await ctx.close();
await browser.close();

const interesting = consoleAll.filter((c) => c.type === "error" || c.type === "warning");
console.log("=== console errors/warnings across all routes (unique) ===");
const uniq = [...new Set(interesting.map((c) => `${c.type}|${c.text}`))];
uniq.forEach((u) => console.log("  ⚠", u.slice(0, 180)));
console.log(`unique error/warning lines: ${uniq.length}`);
console.log("=== surfaces ===");
console.log("direct fetches:", JSON.stringify(favicon));
console.log("manifest icons:", manifestIcons.length ? manifestIcons : "(none in manifest)");
console.log("sourcemap refs:", JSON.stringify(smap));
console.log("=== routes with console/network events ===");
perRoute.forEach((r) => console.log(`  [${r.route}]`, r.messages.slice(0, 4).join(" | ").slice(0, 240)));
writeFileSync("docs/design/sections/devtools-audit-2026-12-18.json",
  JSON.stringify({ uniqConsoleIssues: uniq, perRoute, favicon, manifestIcons, sourcemap: smap }, null, 2));
console.log("saved: docs/design/sections/devtools-audit-2026-12-18.json");
