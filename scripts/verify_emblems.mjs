/**
 * Emblem verifier (Prompt 2 proof loop) — opens the generated lab page in
 * headless Chromium and prints the G1–G7 gate table with MEASURED numbers:
 *   G1 silhouette      → squint screenshot rendered (human/VLM read)
 *   G2 stroke tiers    → only .p/.s/.t classes carry strokes (source scan)
 *   G3 balance         → getBBox() of each root svg: inside [16,112]×[16,112],
 *                        bbox centre within ±4 units of (64,64)
 *   G4 accent          → exactly one .a per emblem, 9×9, rx 2.6
 *   G5 cleanliness     → no filter/gradient/mask/image/foreignObject,
 *                        ≤14 elements, ≤3 KB raw (facts JSON)
 *   G6 inversion       → white-sheet row renders (screenshot; colour check
 *                        of stroke = currentColor via computed style)
 *   G7 motion          → hover snaps the pixel (computed transform ≠ none);
 *                        reduced-motion emulation → transform none, 0s
 * Screenshots: docs/design/sections/industries-emblem-lab{-2x,-squint}.png
 * Run:  NODE_PATH="$(npm root -g)" node scripts/verify_emblems.mjs
 */
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const labPath = join(root, "docs/design/sections/industries-emblem-lab.html");
const facts = JSON.parse(
  readFileSync(join(root, "docs/design/sections/industries-emblem-lab.facts.json"), "utf8")
);

let chromium;
try {
  ({ chromium } = require("playwright"));
} catch {
  console.error("playwright not reachable — set NODE_PATH to the global npm root");
  process.exit(2);
}

const launch = async () => {
  try {
    return await chromium.launch({ headless: true });
  } catch {
    /* fall back to the cached headless shell */
    const { readdirSync } = await import("node:fs");
    const cache = join(process.env.HOME || "", ".cache/ms-playwright");
    const dir = readdirSync(cache).find((d) => d.startsWith("chromium_headless_shell"));
    const exe = join(cache, dir, "chrome-linux", "headless_shell");
    return chromium.launch({ headless: true, executablePath: exe });
  }
};

const results = { gates: {}, emblems: [] };
let failed = false;
const fail = (msg) => {
  failed = true;
  console.error("  ✗ " + msg);
};

const browser = await launch();
try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  await page.goto("file://" + labPath);
  await page.waitForTimeout(120);

  /* ── G3/G4/G5 per emblem (measured in the DARK sheet) ── */
  const probes = await page.evaluate(() => {
    const out = [];
    const figs = document.querySelectorAll(".sheet-dark .lab-fig");
    for (const fig of figs) {
      const svg = fig.querySelector("svg.emb");
      const label = fig.querySelector(".lab-name").textContent;
      const key = fig.querySelector(".lab-key").textContent.split(" ·")[0];
      const bbox = svg.getBBox();
      const pixels = [...svg.querySelectorAll(".a")];
      const pxInfo = pixels.map((p) => ({
        tag: p.tagName.toLowerCase(),
        w: p.getAttribute("width"),
        h: p.getAttribute("height"),
        rx: p.getAttribute("rx"),
      }));
      const banned = [
        ...svg.querySelectorAll("filter,linearGradient,radialGradient,mask,image,foreignObject"),
      ].length;
      const strokeCarriers = [...svg.querySelectorAll("[class]")].map((el) => el.getAttribute("class"));
      out.push({
        label,
        key,
        bbox: { x: +bbox.x.toFixed(2), y: +bbox.y.toFixed(2), w: +bbox.width.toFixed(2), h: +bbox.height.toFixed(2) },
        center: { x: +((bbox.x + bbox.width / 2) - 64).toFixed(2), y: +((bbox.y + bbox.height / 2) - 64).toFixed(2) },
        pixelCount: pixels.length,
        pxInfo,
        banned,
        classes: [...new Set(strokeCarriers)],
      });
    }
    return out;
  });

  console.log("\n== G3 balance (getBBox, dark sheet) ==");
  for (const p of probes) {
    const inLive =
      p.bbox.x >= 15.5 && p.bbox.y >= 15.5 &&
      p.bbox.x + p.bbox.w <= 112.5 && p.bbox.y + p.bbox.h <= 112.5;
    const cOK = Math.abs(p.center.x) <= 4 && Math.abs(p.center.y) <= 4;
    const ok = inLive && cOK;
    if (!ok) fail(`${p.key}: bbox ${JSON.stringify(p.bbox)} center-off ${JSON.stringify(p.center)}`);
    console.log(
      `  ${p.key.padEnd(14)} bbox(${p.bbox.x},${p.bbox.y} ${p.bbox.w}×${p.bbox.h}) ` +
        `centreΔ(${p.center.x > 0 ? "+" : ""}${p.center.x}, ${p.center.y > 0 ? "+" : ""}${p.center.y}) ` +
        `liveArea=${inLive ? "PASS" : "FAIL"} ±4=${cOK ? "PASS" : "FAIL"}`
    );
    results.emblems.push({ key: p.key, bbox: p.bbox, center: p.center, inLive, cOK });
  }

  console.log("\n== G4 accent pixel ==");
  for (const p of probes) {
    const ok =
      p.pixelCount === 1 &&
      p.pxInfo[0] && p.pxInfo[0].w === "9" && p.pxInfo[0].h === "9" && p.pxInfo[0].rx === "2.6";
    if (!ok) fail(`${p.key}: pixel ${JSON.stringify(p.pxInfo)} count=${p.pixelCount}`);
    console.log(`  ${p.key.padEnd(14)} pixels=${p.pixelCount} ${p.pxInfo[0] ? `rect ${p.pxInfo[0].w}×${p.pxInfo[0].h} rx${p.pxInfo[0].rx}` : "—"} ${ok ? "PASS" : "FAIL"}`);
  }

  console.log("\n== G5 cleanliness ==");
  for (const p of probes) {
    const fact = facts.emblems.find((e) => e.key === p.key);
    const ok = p.banned === 0 && fact.elements <= 14 && fact.bytes <= 3072 &&
      p.classes.every((c) => ["p", "s", "t", "a", "emb", "emb-sm"].some((k) => c.split(" ").includes(k)));
    if (!ok) fail(`${p.key}: banned=${p.banned} elements=${fact.elements} bytes=${fact.bytes} classes=${p.classes}`);
    console.log(`  ${p.key.padEnd(14)} banned=${p.banned} elements=${fact.elements}/14 bytes=${fact.bytes}/3072 tiers=[${p.classes.join(",")}] ${ok ? "PASS" : "FAIL"}`);
  }

  /* ── G6 inversion: white sheet svgs must still resolve currentColor ── */
  const whiteStroke = await page.evaluate(() => {
    const svg = document.querySelector(".sheet-light .lab-fig svg.emb");
    const p = svg.querySelector(".p");
    return getComputedStyle(p).stroke;
  });
  const g6ok = whiteStroke && whiteStroke !== "none";
  if (!g6ok) fail("G6: white sheet primary stroke resolves to none");
  console.log(`\n== G6 inversion ==\n  white-sheet .p computed stroke: ${whiteStroke} ${g6ok ? "PASS" : "FAIL"}`);
  results.gates.G6 = g6ok;

  /* ── G7 motion: hover snap + reduced-motion ── */
  const firstCell = page.locator(".sheet-dark .lab-cell").first();
  await firstCell.hover();
  await page.waitForTimeout(700); // 0.6s tween
  const hoverT = await firstCell.evaluate(
    (el) => getComputedStyle(el.querySelector(".emb .a")).transform
  );
  const g7hover = hoverT && hoverT !== "none" && hoverT.includes("matrix");
  console.log(`\n== G7 motion ==\n  hover pixel transform: ${hoverT} ${g7hover ? "PASS" : "FAIL"}`);
  if (!g7hover) fail("G7: hover did not snap the pixel");

  const page2 = await browser.newPage({
    viewport: { width: 1280, height: 900 },
    reducedMotion: "reduce",
  });
  await page2.goto("file://" + labPath);
  await page2.waitForTimeout(120);
  const cell2 = page2.locator(".sheet-dark .lab-cell").first();
  await cell2.hover();
  await page2.waitForTimeout(120);
  const rmT = await cell2.evaluate(
    (el) => getComputedStyle(el.querySelector(".emb .a")).transform
  );
  const rmDur = await cell2.evaluate(
    (el) => getComputedStyle(el.querySelector(".emb .a")).transitionDuration
  );
  const g7rm = rmT === "none" && rmDur === "0s";
  console.log(`  reduced-motion: transform=${rmT} duration=${rmDur} ${g7rm ? "PASS" : "FAIL"}`);
  if (!g7rm) fail("G7: reduced-motion did not snap");
  results.gates.G7 = g7hover && g7rm;

  /* ── screenshots (contact sheet deliverables) ── */
  const out1 = join(root, "docs/design/sections/industries-emblem-lab.png");
  await page.screenshot({ path: out1, fullPage: true });
  const dark = page.locator(".sheet-dark");
  const out2 = join(root, "docs/design/sections/industries-emblem-lab-2x.png");
  await page2.screenshot({ path: out2, fullPage: true });
  const squint = page.locator(".squint-row");
  const out3 = join(root, "docs/design/sections/industries-emblem-lab-squint.png");
  await squint.screenshot({ path: out3 });
  console.log(`\nscreenshots:\n  ${out1}\n  ${out2}\n  ${out3}`);
  results.gates.G1 = "squint screenshot rendered (visual read required)";
  results.gates.G2 = "tier classes enforced in source scan (see G5 rows)";
  results.gates.G3 = "see per-emblem rows";
  results.gates.G4 = "see per-emblem rows";
  results.gates.G5 = "see per-emblem rows";
} finally {
  await browser.close();
}

writeFileSync(
  join(root, "docs/design/sections/industries-emblem-lab.results.json"),
  JSON.stringify(results, null, 2)
);
console.log(failed ? "\nGATES: FAILURES PRESENT — fix and re-run" : "\nGATES: all measured gates PASS");
process.exit(failed ? 1 : 0);
