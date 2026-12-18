/**
 * Main OG image builder — regenerates public/og-image.png (1200×630) from
 * SOURCE, single source of truth:
 *   • the traced brand vectors in src/components/site/logo.tsx
 *     (MARK_SQUARES quincunx + WORDMARK_PATH, IoU 0.997 trace)
 *   • the lockup composition + navy from the client's approved OG design
 *     (mark + wordmark + "INTELLIGENCE FOR THE NEXT MOVE" tracked line on
 *     #0c162c — the brand --navy token)
 * Rendered in headless Chromium at deviceScaleFactor 2 (2400×1260),
 * downsampled to 1200×630, then size-optimized: libimagequant palette PNG
 * vs JPEG q92 — the smaller file wins while text stays pixel-crisp
 * (vector geometry + vector text, never a screenshot upscale).
 * Run: NODE_PATH="$(npm root -g)" node scripts/build-og-image.mjs
 */
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const sharp = require("sharp");

/* ── source of truth: extract the brand vectors from logo.tsx ── */
const logoSrc = readFileSync(join(root, "src/components/site/logo.tsx"), "utf8");
const squaresMatch = logoSrc.match(/const MARK_SQUARES = \[([\s\S]*?)\] as const;/);
const pathMatch = logoSrc.match(/const WORDMARK_PATH =\s*\n?\s*"([\s\S]+?)";/);
if (!squaresMatch || !pathMatch) throw new Error("brand vectors not found in logo.tsx");
/* per-row numeric extraction — immune to comment/trailing-comma formatting */
const MARK_SQUARES = [...squaresMatch[1].matchAll(/\[\s*(\d+),\s*(\d+),\s*(\d+)\s*\]/g)]
  .map((m) => [Number(m[1]), Number(m[2]), Number(m[3])]);
if (MARK_SQUARES.length !== 5) throw new Error(`expected 5 mark squares, got ${MARK_SQUARES.length}`);
const WORDMARK_PATH = pathMatch[1];

/* lockup geometry (mirrors the Logo component's viewBox mapping):
   mark squares sit +22 lower, wordmark translated (877, -22); content
   spans 0..4550 × 0..783 in the lockup viewBox */
const LOCKUP_W = 4550, LOCKUP_H = 783;

/* composition — proportions measured off the client's approved design */
const W = 1200, H = 630;
const NAVY = "#0c162c"; // sampled off the approved artwork (brand --navy)
const lockupW = Math.round(W * 0.62); // 744 — lockup spans 62% of canvas
const scale = lockupW / LOCKUP_W;
const lockupH = LOCKUP_H * scale; // ≈128
const lockupX = (W - lockupW) / 2;
const lockupY = Math.round(H * 0.48 - lockupH / 2); // optical centre at 48%
const tagBaseline = Math.round((765 / 1125) * H); // tagline baseline ≈ 68%
const tagSize = Math.round((40 / 1125) * H * 1.38); // cap-height → font-size

const rects = MARK_SQUARES.map(
  ([x, y, s]) => `<rect x="${x}" y="${y + 22}" width="${s}" height="${s}"/>`
).join("");

const html = `<!doctype html>
<html><head><meta charset="utf-8"><style>
  @font-face {
    font-family: 'PJS';
    src: url('file://${join(root, ".next/static/media/d8aeca813a9ab546-s.p.18rizl4rsrl42.woff2")}')
         format('woff2-variations');
    font-weight: 200 800;
  }
  * { margin: 0; padding: 0; }
  html, body { width: ${W}px; height: ${H}px; overflow: hidden; background: ${NAVY}; }
  svg { display: block; }
  .tag {
    font-family: 'PJS';
    font-weight: 300;
    fill: #ffffff;
  }
</style></head>
<body>
  <svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" fill="#ffffff" aria-hidden="true">
    <g transform="translate(${lockupX} ${lockupY}) scale(${scale})">
      ${rects}
      <g transform="translate(877 -22)"><path d="${WORDMARK_PATH}"/></g>
    </g>
    <text class="tag" x="${lockupX}" y="${tagBaseline}" textLength="${lockupW}"
          lengthAdjust="spacing" font-size="${tagSize}">INTELLIGENCE FOR THE NEXT MOVE</text>
  </svg>
</body></html>`;

/* ── render at 2×, downsample, optimize ── */
const tmpHtml = join(root, "scripts/.og-tmp.html");
writeFileSync(tmpHtml, html);

const { chromium } = require("playwright");
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({
  viewport: { width: W, height: H },
  deviceScaleFactor: 2,
});
await page.goto("file://" + tmpHtml);
await page.waitForTimeout(350); // font load
const buf = await page.screenshot({ type: "png" });
await browser.close();

const png2x = sharp(buf).resize(W, H, { kernel: "lanczos3" });
await png2x.clone().png({ compressionLevel: 9 }).toFile(join(root, "scripts/.og-full.png"));
const palettePng = await png2x.clone()
  .png({ palette: true, quality: 100, dither: 0, compressionLevel: 9 })
  .toBuffer();
const jpeg = await png2x.clone()
  .jpeg({ quality: 92, chromaSubsampling: "4:4:4", mozjpeg: true })
  .toBuffer();

console.log(`palette PNG: ${(palettePng.length / 1024).toFixed(1)} KB`);
console.log(`JPEG q92:    ${(jpeg.length / 1024).toFixed(1)} KB`);

/* the smaller crisp file wins — flat 3-colour art should make palette PNG
   both smallest AND pixel-perfect (no JPEG ringing on the letterforms) */
const outPath = join(root, "public/og-image.png");
if (palettePng.length <= jpeg.length) {
  writeFileSync(outPath, palettePng);
  console.log(`→ public/og-image.png (palette PNG, ${(palettePng.length / 1024).toFixed(1)} KB)`);
} else {
  writeFileSync(join(root, "public/og-image.jpg"), jpeg);
  console.log(`→ public/og-image.jpg (JPEG, ${(jpeg.length / 1024).toFixed(1)} KB) — update metadata refs`);
}
console.log(`size check: ${(await sharp(outPath).metadata()).width}×${(await sharp(outPath).metadata()).height}`);
