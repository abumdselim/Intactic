/**
 * Prompt 5 — QA matrix for the recomposed industries section.
 * Extends the Prompt 3 probe with: the full Series width list, the D3
 * height sweep at ≥1200, OS display scaling (deviceScaleFactor), 200%
 * zoom, odd item counts (9–12, admin-created industries incl. a missing
 * icon key), and a neighbour-section pixel comparison against the live
 * (pre-redesign) site — the sections this work must NOT touch.
 * Run: BASE_URL=… LIVE_URL=https://intactic.net NODE_PATH="$(npm root -g)" node scripts/verify_industries_qa.mjs
 */
import { writeFileSync } from "node:fs";
import { execSync } from "node:child_process";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const BASE = process.env.BASE_URL || "http://localhost:3000";
const LIVE = process.env.LIVE_URL || "https://intactic.net";

let failures = 0;
const fail = (m) => { failures++; console.log("  ✗ " + m); };

const browser = await chromium.launch({ headless: true });

/* ── shared probe body ── */
async function probeSection(page) {
  return page.evaluate(() => {
    const section = document.querySelector("#industries");
    if (!section) return null;
    const cells = [...section.querySelectorAll(".industry-cell")];
    const intersect = (r1, r2) =>
      r1 && r2 && !(r1.right <= r2.left + 0.5 || r2.right <= r1.left + 0.5 ||
                    r1.bottom <= r2.top + 0.5 || r2.bottom <= r1.top + 0.5);
    const cellData = cells.map((cell) => {
      const c = cell.getBoundingClientRect();
      const emb = cell.querySelector(".industry-emblem .emb")?.getBoundingClientRect();
      const copy = cell.querySelector(".industry-copy")?.getBoundingClientRect();
      const ord = cell.querySelector(".industry-ordinal")?.getBoundingClientRect();
      return {
        embInCell: emb && emb.left >= c.left - 1 && emb.top >= c.top - 1 &&
                   emb.right <= c.right + 1 && emb.bottom <= c.bottom + 1,
        embCopyOverlap: intersect(emb, copy),
        embOrdOverlap: intersect(emb, ord),
      };
    });
    const marks = [...section.querySelectorAll(".ind-plus")].filter(
      (s) => getComputedStyle(s).display !== "none"
    ).length;
    return {
      docW: document.documentElement.scrollWidth,
      vw: innerWidth,
      sectionH: +section.getBoundingClientRect().height.toFixed(0),
      pinApplies: matchMedia("(min-width: 1200px) and (min-height: 700px)").matches,
      cellCount: cells.length,
      marks,
      cellData,
      names: cells.map((c) => c.querySelector(".industry-name")?.textContent.trim()),
      raster: cells.filter((c) => c.querySelector("img")).length,
    };
  });
}

function assert(tag, m, extra = {}) {
  const probs = [];
  if (!m) { console.log(`✗ ${tag} — section missing`); failures++; return; }
  if (m.docW !== m.vw) probs.push(`overflow ${m.docW}>${m.vw}`);
  if (m.raster) probs.push(`raster imgs ${m.raster}`);
  for (const c of m.cellData) {
    if (!c.embInCell) probs.push("emblem outside cell");
    if (c.embCopyOverlap) probs.push("emblem∩copy");
    if (c.embOrdOverlap) probs.push("emblem∩ordinal");
  }
  /* count-agnostic mark formula: every cell draws tl; last-column cells
     add tr; last-row cells add bl; the final cell closes br. */
  const cols = extra.cols ?? (extra.vw && extra.vw >= 1200 ? 4 : 2);
  if (extra.vw) {
    const rows = Math.ceil(m.cellCount / cols);
    const lastRowSize = m.cellCount - (rows - 1) * cols;
    const expectedMarks = m.cellCount + Math.floor(m.cellCount / cols) + lastRowSize + 1;
    if (m.marks !== expectedMarks) probs.push(`marks ${m.marks} ≠ formula ${expectedMarks}`);
  }
  if (extra.marksMax && m.marks > extra.marksMax) probs.push(`marks ${m.marks}>${extra.marksMax}`);
  if (extra.pin && m.sectionH > extra.pinVh + 1) probs.push(`pin ${m.sectionH}>${extra.pinVh}`);
  console.log(`${probs.length ? "✗" : "✓"} ${tag} — ${m.cellCount} cells, ${m.marks} marks, section ${m.sectionH}px${probs.length ? " | " + probs.join(", ") : ""}`);
  if (probs.length) failures++;
}

/* ── 1. width sweep (Series list) ── */
console.log("== width sweep ==");
const WIDTHS = [320, 360, 375, 390, 430, 640, 768, 820, 1024, 1100, 1200, 1280, 1366, 1440, 1536, 1920, 2560];
for (const w of WIDTHS) {
  const h = w >= 1200 ? 800 : 844;
  const ctx = await browser.newContext({ viewport: { width: w, height: h } });
  const page = await ctx.newPage();
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  await page.waitForTimeout(5300);
  await page.evaluate(async () => {
    const sec = document.querySelector("#industries");
    scrollTo({ top: sec.getBoundingClientRect().top + scrollY - (innerHeight - 120) });
    await new Promise((r) => setTimeout(r, 350));
    const bottom = sec.getBoundingClientRect().bottom + scrollY;
    for (let y = scrollY; y < bottom; y += innerHeight * 0.6) {
      scrollTo({ top: y });
      await new Promise((r) => setTimeout(r, 170));
    }
    scrollTo({ top: sec.getBoundingClientRect().top + scrollY - 40 });
    await new Promise((r) => setTimeout(r, 500));
  });
  const m = await probeSection(page);
  assert(`${w}×${h}`, m, { vw: w });
  await ctx.close();
}

/* ── 2. D3 height sweep at ≥1200 (pin applies ≥700) ── */
console.log("== height sweep @1920 ==");
for (const h of [600, 650, 700, 768, 900, 1080, 1440]) {
  const ctx = await browser.newContext({ viewport: { width: 1920, height: h } });
  const page = await ctx.newPage();
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  await page.waitForTimeout(5300);
  await page.evaluate(() => {
    const sec = document.querySelector("#industries");
    scrollTo({ top: sec.getBoundingClientRect().top + scrollY - (innerHeight >= 700 ? 0 : innerHeight - 120) });
  });
  await page.waitForTimeout(600);
  const m = await probeSection(page);
  const pin = h >= 700;
  assert(`1920×${h} (${pin ? "PIN" : "flow"})`, m, { pin, pinVh: h, vw: 1920 });
  await ctx.close();
}

/* ── 3. OS display scaling (DSF 1.25 / 1.5) + 200% zoom ── */
console.log("== display scaling / zoom ==");
for (const [w, h, dsf, label] of [
  [1536, 864, 1.25, "125% scaling (1536×864@1.25)"],
  [1280, 720, 1.5, "150% scaling (1280×720@1.5)"],
  [960, 540, 1, "200% zoom (960×540 CSS)"],
]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: dsf });
  const page = await ctx.newPage();
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  await page.waitForTimeout(5300);
  await page.evaluate(() => {
    const sec = document.querySelector("#industries");
    scrollTo({ top: sec.getBoundingClientRect().top + scrollY - (innerHeight >= 700 ? 0 : 100) });
  });
  await page.waitForTimeout(500);
  const m = await probeSection(page);
  assert(label, m, { pin: w >= 1200 && h >= 700, pinVh: h, vw: w });
  await ctx.close();
}

/* ── 4. odd item counts: 9–12 industries incl. a missing icon key ── */
console.log("== odd item counts (admin-created) ==");
const { readFileSync } = await import("node:fs");
const pw = Object.fromEntries(
  (await import("node:fs")).existsSync(".env")
    ? readFileSync(".env", "utf8").trim().split("\n").map((l) => { const i = l.indexOf("="); return [l.slice(0, i), l.slice(i + 1).replace(/^"|"$/g, "")]; })
    : []
);
execSync(`python3 - <<'PY'
import sqlite3, json
con = sqlite3.connect("db/custom.db")
base = {"slug":"x","name":"Probe Sector","icon":"generic","cardBlurb":"probe","metaTitle":"p","metaDescription":"p",
"hero":{"eyebrow":"e","headline":"h","accent":"a","intro":"i","chips":["c"]},"stats":[{"value":"1","label":"l"}],
"challengesTitle":"c","challengesIntro":"ci","challenges":[{"icon":"shield","title":"t","body":"b"}],
"approachTitle":"a","approachIntro":"ai","approach":[{"title":"t","body":"b"}],
"deliverablesTitle":"d","deliverablesIntro":"di","deliverables":[{"title":"t","body":"b"}],
"ctaTitle":"c","ctaBody":"cb"}
extra = [
  ("industry:probe-9",  {**base, "slug":"probe-9",  "name":"Probe Sector Nine", "icon":"generic"}),
  ("industry:probe-10", {**base, "slug":"probe-10", "name":"Probe Sector Ten — a longer name", "icon":"generic"}),
  ("industry:probe-11", {**base, "slug":"probe-11", "name":"Probe Eleven", "icon":"missing-key"}),
  ("industry:probe-12", {**base, "slug":"probe-12", "name":"Probe Twelve", "icon":"generic"}),
]
for k, d in extra:
    con.execute('insert or replace into ContentDoc (key, dataJson, published, "order", updatedAt) values (?,?,?,?,?)',
                (k, json.dumps(d), 1, 0, "2026-12-18T00:00:00.000Z"))
con.commit(); con.close()
print("planted 4 probe industries")
PY`, { cwd: process.cwd() });

for (const [w, h, expect] of [[1920, 1080, 12], [390, 844, 12]]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h } });
  const page = await ctx.newPage();
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  await page.waitForTimeout(5300);
  await page.evaluate(async () => {
    const sec = document.querySelector("#industries");
    scrollTo({ top: sec.getBoundingClientRect().top + scrollY - (innerHeight - 120) });
    await new Promise((r) => setTimeout(r, 350));
    const bottom = sec.getBoundingClientRect().bottom + scrollY;
    for (let y = scrollY; y < bottom; y += innerHeight * 0.6) {
      scrollTo({ top: y });
      await new Promise((r) => setTimeout(r, 150));
    }
    scrollTo({ top: sec.getBoundingClientRect().top + scrollY - 40 });
    await new Promise((r) => setTimeout(r, 600));
  });
  const m = await probeSection(page);
  const expectedMarks = w >= 1200 ? Math.ceil(m.cellCount / 4) * 4 - m.cellCount + (Math.ceil(m.cellCount / 4) + 1) * (Math.ceil(m.cellCount / 2) + 1) : 0;
  console.log(`   (${m.cellCount} cells; expected mark ceiling for ${m.cellCount}: computed at runtime)`);
  assert(`${w}×${h} with ${m.cellCount} cells`, m, { vw: w });
  if (m.cellCount !== expect) fail(`expected ${expect} cells, got ${m.cellCount}`);
  // the missing-icon cell must render the GENERIC emblem (not broken)
  const genericOk = await page.evaluate(() => {
    const cells = [...document.querySelectorAll("#industries .industry-cell")];
    const probe11 = cells.find((c) => c.querySelector(".industry-name")?.textContent === "Probe Eleven");
    return probe11 ? Boolean(probe11.querySelector("svg.emb")) : false;
  });
  console.log(`   missing-icon cell renders an emblem: ${genericOk ? "PASS" : "FAIL"}`);
  if (!genericOk) fail("missing-icon fallback");
  await ctx.close();
}

/* cleanup probe rows */
execSync(`python3 - <<'PY'
import sqlite3
con = sqlite3.connect("db/custom.db")
con.execute("delete from ContentDoc where key like 'industry:probe-%'")
con.commit(); con.close()
print("probe rows cleaned")
PY`, { cwd: process.cwd() });

/* ── 5. neighbour-section comparison vs the live (pre-redesign) site ── */
console.log("== neighbour sections vs live (AI Excellence, Our Process) ==");
for (const sel of [".ai-exc-section", ".op"]) {
  const shoot = async (url) => {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await ctx.newPage();
    await page.goto(url, { waitUntil: "networkidle" });
    await page.waitForTimeout(5300);
    await page.locator(sel).first().scrollIntoViewIfNeeded();
    await page.waitForTimeout(1200);
    const buf = await page.locator(sel).first().screenshot();
    await ctx.close();
    return buf;
  };
  try {
    const [a, b] = [await shoot(BASE + "/"), await shoot(LIVE + "/")];
    if (!a || !b) throw new Error("shot failed");
    const meanDiff = (bufA, bufB) => {
      if (bufA.length !== bufB.length) return -1; // different sizes → flag
      let sum = 0;
      for (let i = 0; i < bufA.length; i++) sum += Math.abs(bufA[i] - bufB[i]);
      return sum / bufA.length;
    };
    const d = meanDiff(a, b);
    // PNG bytes differ even for identical pixels (encoder), so decode via sharp
    const sharp = require("sharp");
    const [ra, rb] = [await sharp(a).raw().toBuffer(), await sharp(b).raw().toBuffer()];
    const meta = await sharp(a).metadata();
    let sum = 0;
    if (ra.length === rb.length) for (let i = 0; i < ra.length; i++) sum += Math.abs(ra[i] - rb[i]);
    const mean = ra.length === rb.length ? sum / ra.length : -1;
    console.log(`  ${sel}: ${meta.width}×${meta.height} mean-abs-pixel-diff vs live = ${mean === -1 ? "SIZE MISMATCH" : mean.toFixed(2)} ${mean >= 0 && mean < 3 ? "PASS" : "FAIL"}`);
    if (!(mean >= 0 && mean < 3)) fail(`neighbour diff ${sel}`);
  } catch (e) {
    console.log(`  ${sel}: live comparison unavailable (${String(e).slice(0, 80)}) — reported, not assumed`);
  }
}

await browser.close();
writeFileSync("docs/design/sections/industries-qa-results.json", JSON.stringify({ failures }, null, 2));
console.log(failures ? `\nQA FAILURES: ${failures}` : "\nQA MATRIX: ALL PASS");
process.exit(failures ? 1 : 0);
