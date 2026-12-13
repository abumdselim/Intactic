#!/usr/bin/env node
/**
 * Refine pass C (work log 98): the generic section titles of the 22
 * service pages get per-page voices. Two families were verbatim across
 * the shelf ("What the engagement includes." ×20, "Frequently asked
 * questions." ×22) — the audit's template-smell finding.
 *
 * Per-page replacement: the nth occurrence of the generic title
 * belongs to the nth service in slug order (the file's own order:
 * design 8 → development 8 → AI 6). Anchored per occurrence, so a
 * missed shift fails loudly instead of silently corrupting the file.
 *
 * Run once: node scripts/refine-service-titles.mjs
 * (Kept for the record — the changes it makes are committed to
 * detail-data.ts, the script is not part of any build.)
 */
import { readFileSync, writeFileSync } from "node:fs";

const FILE = "/home/z/my-project/workspace/Intactic/src/components/site/services/detail-data.ts";
let src = readFileSync(FILE, "utf8");

const slugOrder = [
  // design
  "ui-ux-design", "brand-design", "digital-product-design", "website-design",
  "mobile-app-ui-ux-design", "saas-ui-ux-design", "creative-graphics-design",
  "website-redesign",
  // development
  "mobile-app-development", "web-development", "ios-app-development",
  "flutter-app-development", "software-development", "webflow-development",
  "shopify-development", "ecommerce-development",
  // ai
  "artificial-intelligence", "ai-product-development", "ai-strategy-consulting",
  "ai-workflow-automation", "ai-integration", "enterprise-ai",
];

/** scope titles — each page names what IT ships, engineer-speak. */
const SCOPE_TITLES = {
  "ui-ux-design": "What a UI/UX engagement ships.",
  "brand-design": "What a brand engagement ships.",
  "digital-product-design": "What a product engagement ships.",
  "website-design": "What a website engagement ships.",
  "mobile-app-ui-ux-design": "What a mobile design engagement ships.",
  "saas-ui-ux-design": "What a SaaS design engagement ships.",
  "creative-graphics-design": "What a graphics engagement ships.",
  "website-redesign": "What a redesign engagement ships.",
  "mobile-app-development": "What a mobile build ships.",
  "web-development": "What a web build ships.",
  "ios-app-development": "What an iOS build ships.",
  "flutter-app-development": "What a Flutter build ships.",
  "software-development": "What a software build ships.",
  "webflow-development": "What a Webflow build ships.",
  "shopify-development": "What a Shopify build ships.",
  "ecommerce-development": "What a commerce build ships.",
  "artificial-intelligence": "What an AI engagement ships.",
  "ai-product-development": "What an AI product build ships.",
  "ai-strategy-consulting": "What a strategy engagement ships.",
  "ai-workflow-automation": "What an automation build ships.",
  "ai-integration": "What an integration build ships.",
  "enterprise-ai": "What an enterprise program ships.",
};

/** FAQ titles — the page's own name inside the question. */
const FAQ_TITLES = {
  "ui-ux-design": "UI/UX design, asked and answered.",
  "brand-design": "Brand design, asked and answered.",
  "digital-product-design": "Product design, asked and answered.",
  "website-design": "Website design, asked and answered.",
  "mobile-app-ui-ux-design": "Mobile UI/UX, asked and answered.",
  "saas-ui-ux-design": "SaaS UI/UX, asked and answered.",
  "creative-graphics-design": "Graphics, asked and answered.",
  "website-redesign": "Redesign, asked and answered.",
  "mobile-app-development": "Mobile builds, asked and answered.",
  "web-development": "Web builds, asked and answered.",
  "ios-app-development": "iOS builds, asked and answered.",
  "flutter-app-development": "Flutter builds, asked and answered.",
  "software-development": "Software builds, asked and answered.",
  "webflow-development": "Webflow builds, asked and answered.",
  "shopify-development": "Shopify builds, asked and answered.",
  "ecommerce-development": "Commerce builds, asked and answered.",
  "artificial-intelligence": "AI, asked and answered.",
  "ai-product-development": "AI products, asked and answered.",
  "ai-strategy-consulting": "AI strategy, asked and answered.",
  "ai-workflow-automation": "Automation, asked and answered.",
  "ai-integration": "AI integration, asked and answered.",
  "enterprise-ai": "Enterprise AI, asked and answered.",
};

/* Find the char offsets of each slug's block, then replace the
   generic titles ONLY inside that block. */
const blocks = [];
for (const slug of slugOrder) {
  const at = src.indexOf(`slug: "${slug}"`);
  if (at === -1) throw new Error(`slug not found: ${slug}`);
  blocks.push({ slug, start: at });
}
// each block ends where the next begins
for (let i = 0; i < blocks.length; i++) {
  const end = i + 1 < blocks.length ? blocks[i + 1].start : src.length;
  blocks[i].end = end;
}

let edits = 0;
for (const b of blocks) {
  let chunk = src.slice(b.start, b.end);
  const s0 = chunk;
  chunk = chunk.replace(
    'title: "What the engagement includes."',
    `title: "${SCOPE_TITLES[b.slug]}"`
  );
  chunk = chunk.replace(
    'title: "Frequently asked questions."',
    `title: "${FAQ_TITLES[b.slug]}"`
  );
  if (chunk !== s0) edits++;
  src = src.slice(0, b.start) + chunk + src.slice(b.end);
  // recompute offsets after each splice (lengths changed)
  for (let j = 0; j < blocks.length; j++) {
    if (blocks[j].start >= b.end) {
      blocks[j].start += chunk.length - s0.length;
      blocks[j].end += chunk.length - s0.length;
    }
  }
}

if (edits !== 22) throw new Error(`expected 22 page blocks edited, got ${edits}`);
writeFileSync(FILE, src);
console.log(`OK — scope+FAQ titles varied across ${edits} pages`);
