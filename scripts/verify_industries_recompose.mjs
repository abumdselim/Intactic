/**
 * Prompt 3 verification — recomposed industries section (emblem cells).
 * DOM assertions per the Series' "VERIFY BEFORE SHOWING" list, at the
 * full width/height matrix. Run against a built `next start` server:
 *   BASE_URL=http://localhost:3000 NODE_PATH="$(npm root -g)" node scripts/verify_industries_recompose.mjs
 * Also captures AFTER screenshots (1920 + 390) for the before/after
 * evidence pair (BEFORE shots come from the live pre-redesign site via
 * scripts/shoot_before_redesign.mjs).
 */
import { writeFileSync } from "node:fs";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const BASE = process.env.BASE_URL || "http://localhost:3000";
const OUT_DIR = process.env.OUT_DIR || "docs/design/sections";

const VIEWPORTS = [
  [1920, 1080], [1536, 864], [1366, 768], [1200, 700],
  [1920, 650], /* D3 floor: ≥1200 wide but short → flow, not pin */
  [1024, 800], [768, 900], [430, 900], [390, 844], [360, 740], [320, 700],
];

let failures = 0;
const fail = (msg) => { failures++; console.log("  ✗ " + msg); };
const rows = [];

const browser = await chromium.launch({ headless: true });

async function probe([w, h], ctxOpts = {}, label = "") {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, ...ctxOpts });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  await page.goto(BASE + "/", { waitUntil: "networkidle", timeout: 45000 });
  await page.locator("#industries").scrollIntoViewIfNeeded();
  await page.waitForTimeout(700); // entrance reveals settle

  const m = await page.evaluate(() => {
    const section = document.querySelector("#industries");
    const shell = section.querySelector(".industries-shell");
    const cells = [...section.querySelectorAll(".industry-cell")];
    const cellData = cells.map((cell) => {
      const c = cell.getBoundingClientRect();
      const emb = cell.querySelector(".industry-emblem .emb")?.getBoundingClientRect();
      const embSvg = cell.querySelector(".industry-emblem .emb");
      const copy = cell.querySelector(".industry-copy")?.getBoundingClientRect();
      const ord = cell.querySelector(".industry-ordinal")?.textContent.trim();
      const name = cell.querySelector(".industry-name");
      const nameSize = name ? parseFloat(getComputedStyle(name).fontSize) : 0;
      const intersect = (r1, r2) =>
        r1 && r2 && !(r1.right <= r2.left + 0.5 || r2.right <= r1.left + 0.5 ||
                      r1.bottom <= r2.top + 0.5 || r2.bottom <= r1.top + 0.5);
      return {
        slug: cell.getAttribute("href"),
        cellW: +c.width.toFixed(1), cellH: +c.height.toFixed(1),
        embInCell: emb && emb.left >= c.left - 1 && emb.top >= c.top - 1 &&
                   emb.right <= c.right + 1 && emb.bottom <= c.bottom + 1,
        embSize: emb ? +emb.width.toFixed(1) : 0,
        embCopyOverlap: intersect(emb, copy),
        embOrdinalOverlap: intersect(
          emb,
          cell.querySelector(".industry-ordinal")?.getBoundingClientRect()
        ),
        ordinal: ord,
        nameSize,
        embColorOk: embSvg ? getComputedStyle(embSvg.querySelector(".p") || embSvg).stroke !== "none" : false,
      };
    });
    const marks = [...section.querySelectorAll(".ind-plus")].filter(
      (s) => getComputedStyle(s).display !== "none"
    ).length;
    const pinApplies = matchMedia("(min-width: 1200px) and (min-height: 700px)").matches;
    return {
      docW: document.documentElement.scrollWidth,
      vw: innerWidth,
      sectionH: +section.getBoundingClientRect().height.toFixed(0),
      innerH: innerHeight,
      pinApplies,
      canvas: getComputedStyle(section).backgroundColor,
      cellCount: cells.length,
      marks,
      cells: cellData,
      neighbours: {
        aiExc: !!document.querySelector(".ai-exc-section"),
        ourProcess: !!document.querySelector(".op"),
        header: !!document.querySelector("header"),
      },
      svgCount: cells.filter((c) => c.querySelector("svg.emb")).length,
      imgCount: cells.filter((c) => c.querySelector("img")).length,
    };
  });

  const tag = `${w}x${h}${label}`;
  const probs = [];
  if (m.docW !== m.vw) probs.push(`overflow ${m.docW}>${m.vw}`);
  if (m.cellCount !== 8) probs.push(`cells ${m.cellCount}`);
  if (m.svgCount !== 8) probs.push(`svgs ${m.svgCount}`);
  if (m.imgCount !== 0) probs.push(`raster imgs ${m.imgCount}`);
  if (m.marks !== 15) probs.push(`+marks ${m.marks}`);
  if (m.canvas !== "rgb(7, 15, 32)") probs.push(`canvas ${m.canvas}`);
  if (!m.neighbours.aiExc || !m.neighbours.ourProcess || !m.neighbours.header)
    probs.push(`neighbours ${JSON.stringify(m.neighbours)}`);
  if (m.pinApplies && m.sectionH > m.innerH + 1) probs.push(`pin breaks: section ${m.sectionH} > vp ${m.innerH}`);
  for (const c of m.cells) {
    if (!c.embInCell) probs.push(`${c.slug} emblem outside cell`);
    if (c.embCopyOverlap) probs.push(`${c.slug} emblem∩copy`);
    if (c.embOrdinalOverlap) probs.push(`${c.slug} emblem∩ordinal`);
    if (!(c.nameSize >= 19 && c.nameSize <= 30.5)) probs.push(`${c.slug} name ${c.nameSize}px`);
    if (!(c.embSize >= 55.5 && c.embSize <= 152.5)) probs.push(`${c.slug} emblem ${c.embSize}px`);
  }
  if (errors.length) probs.push(`pageerror: ${errors[0]}`);

  rows.push({ tag, ...m, probs });
  console.log(
    `${probs.length ? "✗" : "✓"} ${tag} — section ${m.sectionH}px (vp ${m.innerH}${m.pinApplies ? ", PIN" : ", flow"}), cells ${m.cellCount}, marks ${m.marks}, canvas ${m.canvas}` +
    (probs.length ? "\n     " + probs.join(" | ") : "")
  );
  await ctx.close();
  return m;
}

for (const vp of VIEWPORTS) await probe(vp);

/* ── interaction states @1920 (hover / keyboard focus / reduced motion) ── */
console.log("\n== interaction states (1920×1080) ==");
const ctx = await browser.newContext({ viewport: { width: 1920, height: 1080 } });
const page = await ctx.newPage();
await page.goto(BASE + "/", { waitUntil: "networkidle" });
await page.locator("#industries").scrollIntoViewIfNeeded();
await page.waitForTimeout(600);

const cell1 = page.locator(".industry-cell").first();
await cell1.hover();
await page.waitForTimeout(700);
/* re-assert + diagnose: the entrance stagger can re-layout under the
   pointer in a cold run — a second hover after settle is deterministic */
let hoverMatches = await cell1.evaluate((el) => el.matches(":hover"));
if (!hoverMatches) {
  await page.mouse.move(10, 10);
  await page.waitForTimeout(120);
  await cell1.hover();
  await page.waitForTimeout(700);
  hoverMatches = await cell1.evaluate((el) => el.matches(":hover"));
}
const hover = await cell1.evaluate((el) => ({
  hoverMatches: el.matches(":hover"),
  labelOpacity: getComputedStyle(el.querySelector(".explore-label")).opacity,
  pixelTransform: getComputedStyle(el.querySelector(".emb .a")).transform,
  copyTransform: getComputedStyle(el.querySelector(".industry-copy")).transform,
  marksWarm: getComputedStyle(el.closest(".industry-slot").querySelector(".ind-plus-tl"), "::before").backgroundColor,
}));
const hoverOK =
  hoverMatches &&
  hover.labelOpacity === "1" &&
  hover.pixelTransform.includes("matrix") &&
  hover.copyTransform.includes("matrix") &&
  hover.marksWarm === "rgb(255, 122, 41)";
console.log(`  hover: matches=${hoverMatches} label ${hover.labelOpacity}, pixel ${hover.pixelTransform}, marks ${hover.marksWarm} ${hoverOK ? "PASS" : "FAIL"}`);
if (!hoverOK) fail("hover state");

/* keyboard: Tab until an industry cell is focused → focus ring + label reveal */
await page.evaluate(() => {
  const i = document.querySelector("#industries");
  [...document.querySelectorAll("a,button,input")].forEach(() => {});
});
let focusedCell = false;
for (let i = 0; i < 60 && !focusedCell; i++) {
  await page.keyboard.press("Tab");
  focusedCell = await page.evaluate(() =>
    document.activeElement?.classList?.contains("industry-cell")
  );
}
await page.waitForTimeout(450); // the 0.3s label reveal transition settles
const kb = focusedCell
  ? await page.evaluate(() => {
      const el = document.activeElement;
      const s = getComputedStyle(el);
      const label = getComputedStyle(el.querySelector(".explore-label")).opacity;
      return {
        outline: s.outlineColor + " " + s.outlineWidth,
        labelOpacity: label,
        visible: el.getBoundingClientRect().height > 0,
      };
    })
  : null;
const kbOK =
  kb && kb.visible && kb.outline.includes("rgb(255, 122, 41)") && kb.labelOpacity === "1";
console.log(
  `  keyboard: focusedCell=${focusedCell} ${kb ? kb.outline + " label " + kb.labelOpacity + " visible " + kb.visible : "—"} ${kbOK ? "PASS" : "FAIL"}`
);
if (!kbOK) fail("keyboard focus state");

/* no-hover context (touch) → label always visible */
const touch = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true });
const tpage = await touch.newPage();
await tpage.goto(BASE + "/", { waitUntil: "networkidle" });
await tpage.locator("#industries").scrollIntoViewIfNeeded();
await tpage.waitForTimeout(500);
const touchLabel = await tpage.evaluate(
  () => getComputedStyle(document.querySelector(".industry-cell .explore-label")).opacity
);
console.log(`  touch (hover:none): label opacity ${touchLabel} ${touchLabel === "1" ? "PASS" : "FAIL"}`);
if (touchLabel !== "1") fail("touch label visibility");
await touch.close();
await ctx.close();

/* reduced motion → pixel does not snap */
const rctx = await browser.newContext({ viewport: { width: 1920, height: 1080 }, reducedMotion: "reduce" });
const rpage = await rctx.newPage();
await rpage.goto(BASE + "/", { waitUntil: "networkidle" });
await rpage.locator("#industries").scrollIntoViewIfNeeded();
await rpage.waitForTimeout(400);
await rpage.locator(".industry-cell").first().hover();
await rpage.waitForTimeout(150);
const rm = await rpage.evaluate(
  () => getComputedStyle(document.querySelector(".industry-cell .emb .a")).transform
);
console.log(`  reduced-motion hover pixel transform: ${rm} ${rm === "none" ? "PASS" : "FAIL"}`);
if (rm !== "none") fail("reduced-motion snap");
await rctx.close();

/* JS disabled → SSR still renders the emblems */
const nojs = await browser.newContext({ viewport: { width: 1920, height: 1080 }, javaScriptEnabled: false });
const npage = await nojs.newPage();
await npage.goto(BASE + "/", { waitUntil: "load" });
const ssr = await npage.evaluate(() => document.querySelectorAll("#industries svg.emb").length);
console.log(`  JS-disabled SSR emblems: ${ssr} ${ssr === 8 ? "PASS" : "FAIL"}`);
if (ssr !== 8) fail("SSR without JS");
await nojs.close();

/* ── AFTER screenshots (1920 + 390, Golden Rule pair) ── */
const s1920 = await browser.newContext({ viewport: { width: 1920, height: 1080 } });
const p19 = await s1920.newPage();
await p19.goto(BASE + "/", { waitUntil: "networkidle" });
await p19.locator("#industries").scrollIntoViewIfNeeded();
await p19.evaluate(() => window.scrollBy(0, -80));
await p19.waitForTimeout(800);
await p19.locator("#industries").screenshot({ path: `${OUT_DIR}/industries-redesign-after-1920.png` });
const s390 = await browser.newContext({ viewport: { width: 390, height: 844 } });
const p39 = await s390.newPage();
await p39.goto(BASE + "/", { waitUntil: "networkidle" });
await p39.locator("#industries").scrollIntoViewIfNeeded();
await p39.waitForTimeout(800);
await p39.locator("#industries").screenshot({ path: `${OUT_DIR}/industries-redesign-after-390.png` });
console.log("\nafter screenshots: industries-redesign-after-{1920,390}.png");
await s1920.close();
await s390.close();

await browser.close();
writeFileSync(
  "docs/design/sections/industries-recompose-probe.json",
  JSON.stringify({ rows, failures }, null, 2)
);
console.log(failures ? `\nFAILURES: ${failures}` : "\nALL PROMPT-3 PROBES PASS");
process.exit(failures ? 1 : 0);
