/**
 * Corporate-grade browser audit (client request 2026-12-18, work log 102:
 * "কর্পোরেট গ্রেড সাইট — কোনো নূন্যতম বাগ বা ক্ষুদ্র সমস্যাও যেনো না থাকে").
 *
 * Real headless Chromium (Playwright) across every public route:
 *   • console errors/warnings incl. Next hydration mismatches
 *   • uncaught page errors, failed network requests, subresource 4xx/5xx
 *   • duplicate DOM ids, interactive elements without accessible names
 *   • horizontal overflow at mobile 390px + desktop 1440px (with offenders)
 *   • per-page request count + transfer bytes + networkidle load time
 *   • full-page screenshots of key routes (desktop + mobile) for visual review
 *   • every external outbound link → HTTP status (bot-walls classified)
 * Run: BASE_URL=http://localhost:3000 node scripts/browser_audit.mjs
 */
import { chromium } from "playwright";
import { writeFileSync, mkdirSync } from "node:fs";

const BASE = process.env.BASE_URL || "http://localhost:3000";
const SHOTS = "/tmp/shots";
mkdirSync(SHOTS, { recursive: true });

/* routes = the live sitemap (work log 103): the audit list missed 16 real
   pages (founder /selim, /services index, 14 service pages) */
const sm = await (await fetch(BASE + "/sitemap.xml")).text();
const routes = [...new Set([...sm.matchAll(/<loc>([^<]+)<\/loc>/g)]
  .map((m) => m[1].replace("https://intactic.net", "") || "/"))];
const SHOT_ROUTES = new Set(["/", "/about", "/products", "/products/ainangon",
  "/case-studies", "/case-studies/chattametro", "/industries/legaltech", "/contact"]);

const browser = await chromium.launch();
const issues = [];
const HIGH = (r, m) => issues.push({ route: r, sev: "HIGH", m });
const MED = (r, m) => issues.push({ route: r, sev: "med", m });

/* page audit in one context size */
async function auditRoute(route, width, height, mobile) {
  const ctx = await browser.newContext({ viewport: { width, height } });
  const page = await ctx.newPage();
  const consoleBad = [], pageErrors = [], failed = [], bad4xx = [];
  page.on("console", (msg) => {
    const t = msg.text();
    if (msg.type() === "error" ||
        /hydration|did not match|server rendered|Warning: /i.test(t))
      consoleBad.push(`${msg.type()}: ${t.slice(0, 220)}`);
  });
  page.on("pageerror", (e) => pageErrors.push(String(e).slice(0, 220)));
  page.on("requestfailed", (req) => {
    const t = req.failure()?.errorText || "";
    const u = req.url();
    /* Next Link prefetches in flight at context-close report ERR_ABORTED —
       standard router behavior, not a page bug (counted, not flagged) */
    if (t === "net::ERR_ABORTED" && u.includes("_rsc=")) { prefetchNoise++; return; }
    failed.push(`${t} ${u}`);
  });
  let prefetchNoise = 0;
  page.on("response", (res) => {
    if (res.status() >= 400) bad4xx.push(`${res.status()} ${res.url()}`);
  });

  const t0 = Date.now();
  let resp;
  try {
    resp = await page.goto(BASE + route, { waitUntil: "networkidle", timeout: 30000 });
  } catch (e) {
    HIGH(route, `navigation failed: ${String(e).slice(0, 120)}`);
    await ctx.close(); return { external: [] };
  }
  const ms = Date.now() - t0;
  const perf = await page.evaluate(() => {
    const res = performance.getEntriesByType("resource");
    return { count: res.length + 1, bytes: res.reduce((a, e) => a + (e.transferSize || 0), 0) };
  });

  for (const c of consoleBad) HIGH(route, `console: ${c}`);
  for (const e of pageErrors) HIGH(route, `pageerror: ${e}`);
  for (const f of failed) HIGH(route, `requestfailed: ${f}`);
  if (prefetchNoise) MED(route, `${prefetchNoise} aborted RSC prefetch(es) (standard Next behavior — informational)`);
  for (const b of bad4xx) HIGH(route, `subresource ${b}`);

  const dom = await page.evaluate(() => {
    const ids = {};
    document.querySelectorAll("[id]").forEach((el) => {
      const id = el.getAttribute("id");
      if (id) ids[id] = (ids[id] || 0) + 1;
    });
    const dupIds = Object.entries(ids).filter(([, n]) => n > 1).map(([k]) => k);
    /* interactive elements without an accessible name */
    const unnamed = [];
    document.querySelectorAll("a, button, [role=button]").forEach((el) => {
      const name = (el.getAttribute("aria-label") || el.getAttribute("title") ||
        (el.querySelector('img[alt]:not([alt=""])')?.getAttribute("alt")) || "") .trim();
      const text = (el.textContent || "").trim();
      const svgLabeled = !!el.querySelector("svg[aria-label], svg[role=img]");
      if (!name && !text && !svgLabeled)
        unnamed.push(`${el.tagName.toLowerCase()}${el.className && typeof el.className === "string" ? "." + el.className.split(" ")[0] : ""}`);
    });
    const external = [...document.querySelectorAll('a[href^="http"]')]
      .map((a) => a.getAttribute("href"))
      .filter((h) => h && !h.includes("intactic.net"));
    const de = document.documentElement;
    const overflow = de.scrollWidth > window.innerWidth + 1;
    const offenders = overflow
      ? [...document.querySelectorAll("body *")]
          .filter((el) => { const r = el.getBoundingClientRect();
            return r.width > 0 && (r.right > window.innerWidth + 2 || r.left < -2); })
          .slice(0, 6)
          .map((el) => `${el.tagName.toLowerCase()}.${String(el.className).split(" ").slice(0, 2).join(".")}`)
      : [];
    return { dupIds, unnamed, external, overflow, offenders,
      head: { favicon: !!document.querySelector('link[rel*="icon"]'),
        manifest: !!document.querySelector('link[rel="manifest"]'),
        apple: !!document.querySelector('link[rel="apple-touch-icon"]') } };
  });

  for (const id of dom.dupIds) HIGH(route, `duplicate id="${id}" (${mobile ? "mobile" : "desktop"})`);
  if (dom.unnamed.length) MED(route, `interactive without accessible name: ${[...new Set(dom.unnamed)].join(", ")}`);
  if (dom.overflow) HIGH(route, `HORIZONTAL OVERFLOW @${width}px: offenders ${dom.offenders.join(" | ")}`);
  if (!mobile && route === "/") {
    if (!dom.head.favicon) HIGH(route, "no favicon link");
    if (!dom.head.manifest) MED(route, "no manifest link");
    if (!dom.head.apple) MED(route, "no apple-touch-icon link");
  }
  if (ms > 8000) MED(route, `networkidle ${ms}ms (slow)`);

  if (SHOT_ROUTES.has(route)) {
    await page.screenshot({ path: `${SHOTS}/${route === "/" ? "home" : route.replace(/\//g, "_").slice(1)}-${width}.png`, fullPage: true });
  }
  await ctx.close();
  return { ms, perf, external: dom.external };
}

const external = new Set();
const perfLog = [];
for (const route of routes) {
  const a = await auditRoute(route, 1440, 900, false);
  perfLog.push({ route, ms: a.ms, count: a.perf?.count, kb: Math.round((a.perf?.bytes || 0) / 1024) });
  a.external.forEach((h) => external.add(h.split("#")[0].split("?")[0]));
  if (SHOT_ROUTES.has(route)) await auditRoute(route, 390, 844, true);
  console.log(`  ${route} — ${a.ms}ms, ${a.perf?.count} req, ${(a.perf?.bytes / 1024).toFixed(0)}KB`);
}

/* outbound link liveness */
console.log(`\noutbound links: ${external.size}`);
const outbound = [];
for (const url of external) {
  try {
    const r = await fetch(url, { redirect: "follow", signal: AbortSignal.timeout(12000),
      headers: { "User-Agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/131 Safari/537.36" } });
    const wall = [403, 429, 999].includes(r.status);
    outbound.push({ url, status: r.status, ok: r.ok, wall });
    if (!r.ok && !wall) HIGH(url, `outbound link HTTP ${r.status}`);
    if (wall) MED(url, `outbound link ${r.status} (bot wall — verify manually)`);
  } catch (e) {
    outbound.push({ url, status: 0, ok: false, wall: false });
    HIGH(url, `outbound link unreachable: ${String(e).slice(0, 80)}`);
  }
}

await browser.close();
const high = issues.filter((i) => i.sev === "HIGH"), med = issues.filter((i) => i.sev === "med");
console.log(`\nHIGH (${high.length}):`); high.forEach((i) => console.log(`  ✗ [${i.route}] ${i.m}`));
console.log(`MEDIUM (${med.length}):`); med.forEach((i) => console.log(`  · [${i.route}] ${i.m}`));
writeFileSync("docs/design/sections/browser-audit-2026-12-18.json",
  JSON.stringify({ issues, outbound, perf: perfLog }, null, 2));
console.log(`\nsaved: docs/design/sections/browser-audit-2026-12-18.json · shots in ${SHOTS}`);
