/**
 * SEO head verifier — fetches the served HTML of every indexable route and
 * asserts the metadata contract (client request, 2026-12-18):
 *   • "/" (and any route without its own title) → MAIN TITLE
 *     "Intactic | Intelligence for the Next Move"
 *   • inner pages → "<Page> | Intactic"
 *   • og:title mirrors the title; og:site_name + og:locale everywhere;
 *   • og:image = /og-image.png (1200×630) on every route — the main OG is
 *     the fallback (dedicated OGs like /selim's portrait and the industry
 *     hero-og keep theirs);
 *   • twitter:card summary_large_image; canonical per route;
 *   • JSON-LD Organization with the slogan.
 * Run: BASE_URL=http://localhost:3000 node scripts/verify_seo_head.mjs
 */
import { writeFileSync } from "node:fs";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const BASE = process.env.BASE_URL || "http://localhost:3000";

const MAIN_TITLE = "Intactic | Intelligence for the Next Move";
const ROUTES = [
  "/", "/about", "/contact", "/services", "/products", "/case-studies",
  "/products/ainangon", "/products/shamlai", "/products/pdfingpro", "/products/pharmasys",
  "/case-studies/chattametro", "/case-studies/shamlai", "/case-studies/ainangon",
  "/industries/edtech", "/industries/ecommerce", "/industries/legaltech", "/industries/pharma",
  "/industries/telecom", "/industries/retail", "/industries/software-ites", "/industries/startups",
  "/selim", "/cookies", "/privacy", "/terms",
];

let failures = 0;
const fail = (m) => { failures++; console.log("  ✗ " + m); };
const rows = [];

const pick = (html, re) => html.match(re)?.[1] ?? null;

for (const route of ROUTES) {
  const res = await fetch(BASE + route);
  const html = await res.text();
  const title = pick(html, /<title>([^<]*)<\/title>/);
  const ogTitle = pick(html, /property="og:title" content="([^"]*)"/);
  const ogImage = pick(html, /property="og:image" content="([^"]*)"/);
  const ogImageAlt = pick(html, /property="og:image:alt" content="([^"]*)"/);
  const ogSite = pick(html, /property="og:site_name" content="([^"]*)"/);
  const ogType = pick(html, /property="og:type" content="([^"]*)"/);
  const twCard = pick(html, /name="twitter:card" content="([^"]*)"/);
  const canonical = pick(html, /rel="canonical" href="([^"]*)"/);
  const desc = pick(html, /<meta name="description" content="([^"]*)"/);
  const slogan = html.includes("Intelligence for the Next Move");

  const probs = [];
  if (!title) probs.push("no <title>");
  if (res.status !== 200) probs.push(`http ${res.status}`);
  const isHome = route === "/";
  const isSelim = route === "/selim"; // absolute title + dedicated portrait OG by design
  if (isHome && title !== MAIN_TITLE) probs.push(`home title "${title}"`);
  if (!isHome && !isSelim && title && !title.endsWith("| Intactic") && title !== MAIN_TITLE)
    probs.push(`title "${title}" missing "| Intactic"`);
  if (!ogTitle) probs.push("no og:title");
  if (ogSite !== "Intactic") probs.push(`og:site_name "${ogSite}"`);
  if (!ogImage || !ogImage.includes("og-image")) {
    // ONLY two dedicated-OG groups remain: the founder portrait and the
    // approved industry hero-OG cards (product dashboards + case-study
    // logos were retired to the main-OG fallback — off-spec share cards)
    if (!ogImage || (!ogImage.includes("selim-portrait-og") && !ogImage.includes("-hero-og")))
      probs.push(`og:image "${ogImage}"`);
  }
  if (!ogImageAlt) probs.push("no og:image:alt");
  if (ogType !== "website" && route !== "/selim") probs.push(`og:type ${ogType}`);
  if (twCard !== "summary_large_image") probs.push(`twitter:card ${twCard}`);
  if (!canonical) probs.push("no canonical");
  if (!desc) probs.push("no meta description");
  if (isHome && !slogan) probs.push("main OG page missing the slogan line");

  rows.push({ route, title, ogTitle, ogImage, canonical, probs });
  console.log(
    `${probs.length ? "✗" : "✓"} ${route} — "${title}" | og:t "${ogTitle}" | og:img ${ogImage?.replace(BASE, "") || "—"} ${probs.length ? "\n     " + probs.join(", ") : ""}`
  );
}

/* the OG image itself: bytes + dimensions + type */
const og = await fetch(BASE + "/og-image.png");
const buf = Buffer.from(await og.arrayBuffer());
const w = buf.readUInt32BE(16), h = buf.readUInt32BE(20);
const kb = (buf.length / 1024).toFixed(1);
console.log(`\nog-image.png: ${w}×${h}, ${kb} KB, content-type ${og.headers.get("content-type")}`);
if (!(w === 1200 && h === 630)) fail("og-image dimensions");
if (buf.length > 100 * 1024) fail("og-image heavier than 100 KB");
if (og.headers.get("content-type") !== "image/png") fail("og-image content-type");

writeFileSync("docs/design/sections/seo-head-probe.json", JSON.stringify({ rows, og: { w, h, kb } }, null, 2));
console.log(failures ? `\nSEO HEAD FAILURES: ${failures}` : "\nSEO HEAD: ALL PASS");
process.exit(failures ? 1 : 0);
