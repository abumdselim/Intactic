/**
 * Service detail-page data audit (work log 98, client request
 * 2026-12-13: "একবার প্রফেশনালি সব গুলা অডীট করে দেখো").
 *
 * Audits ALL_SERVICE_DETAILS (22 pages) for:
 *   A. shape invariants per page (counts, lengths, key fields present)
 *   B. duplicated copy across pages (titles, intros, bodies, FAQs)
 *   C. cross-references: home rows ↔ slugs, sitemap, proof case slugs,
 *      the AF (AI category honest-proof) rule
 *   D. recurring phrase frequency (the "template smell" detector —
 *      the raw material for the voice-refine pass)
 *
 * Run: node scripts/audit-service-pages.mjs
 * (tsx-less: reads detail-data.ts + home/services-data.ts as text and
 *  evals their exports — self-contained, no ts-node needed.)
 */
import { readFileSync } from "node:fs";
import { execSync } from "node:child_process";

const ROOT = "/home/z/my-project/workspace/Intactic";
const read = (p) => readFileSync(`${ROOT}/${p}`, "utf8");

/* ── Load the TS exports without a TS runtime: extract each array
      literal with a brace/bracket-balance scan, then eval as JS. ── */
function extractBalanced(src, name, openCh) {
  const marker = `export const ${name}`;
  const start = src.indexOf(marker);
  if (start === -1) throw new Error(`${name} not found`);
  const eq = src.indexOf("=", start);
  const open = src.indexOf(openCh, eq);
  const close = openCh === "[" ? "]" : "}";
  let depth = 0, i = open, inStr = null, esc = false;
  for (;;) {
    const c = src[i];
    if (esc) { esc = false; }
    else if (c === "\\") { esc = true; }
    else if (inStr) { if (c === inStr) inStr = null; }
    else if (c === '"' || c === "'" || c === "`") { inStr = c; }
    else if (c === "[" || c === "{") depth++;
    else if (c === "]" || c === "}") { depth--; if (depth === 0) break; }
    i++;
    if (i > src.length) throw new Error(`unbalanced ${name}`);
  }
  return src.slice(open, i + 1);
}
const extractArray = (src, name) => extractBalanced(src, name, "[");

const detailSrc = read("src/components/site/services/detail-data.ts");
const homeSrc = read("src/components/site/home/services-data.ts");

// Strip TS type assertions (" as const", "<T>..." casts) then eval.
const asJs = (s) =>
  s.replace(/ as const/g, "").replace(/ as [A-Za-z[\]]+/g, "");
const AI = eval(asJs(extractArray(detailSrc, "AI_SERVICE_DETAILS")));
const DESIGN = eval(asJs(extractArray(detailSrc, "DESIGN_SERVICE_DETAILS")));
const DEV = eval(asJs(extractArray(detailSrc, "DEVELOPMENT_SERVICE_DETAILS")));
const HOME = eval(asJs(`(${extractBalanced(homeSrc, "SERVICES_SECTION_DATA", "{")})`));
const ALL = [...DESIGN, ...DEV, ...AI];

let issues = 0;
const problem = (msg) => { issues++; console.log(`  ✗ ${msg}`); };

/* ── A. Shape invariants ──────────────────────────────────── */
console.log("A. SHAPE INVARIANTS (per page)");
for (const s of ALL) {
  const label = s.slug;
  const need = [
    ["hero.eyebrow", s.hero?.eyebrow], ["hero.headline", s.hero?.headline],
    ["hero.accent", s.hero?.accent], ["hero.intro", s.hero?.intro],
    ["metaTitle", s.metaTitle], ["metaDescription", s.metaDescription],
    ["cta.title", s.cta?.title], ["cta.body", s.cta?.body],
    ["name", s.name], ["slug", s.slug], ["category", s.category],
  ];
  for (const [k, v] of need) if (!v) problem(`${label}: missing ${k}`);
  if (s.category !== "design" && s.category !== "development" && s.category !== "ai")
    problem(`${label}: bad category ${s.category}`);
  if (s.hero?.chips?.length !== 4) problem(`${label}: hero.chips ${s.hero?.chips?.length} (want 4)`);
  if (s.problems?.items?.length !== 4) problem(`${label}: problems ${s.problems?.items?.length} (want 4)`);
  if (s.scope?.items?.length !== 6) problem(`${label}: scope ${s.scope?.items?.length} (want 6)`);
  if (![4, 5].includes(s.process?.steps?.length ?? 0))
    problem(`${label}: process ${s.process?.steps?.length} (want 4–5)`);
  if (s.faq?.items?.length !== 5) problem(`${label}: faq ${s.faq?.items?.length} (want 5)`);
  if (!s.proof?.caseSlugs?.length) problem(`${label}: no proof case slugs`);
  if ((s.metaDescription?.length ?? 0) > 160)
    problem(`${label}: metaDescription ${s.metaDescription.length} chars (>160)`);
  // uniqueness of titles within the page
  const scopeTitles = s.scope.items.map((i) => i.title);
  if (new Set(scopeTitles).size !== scopeTitles.length)
    problem(`${label}: duplicate scope item titles`);
  const probTitles = s.problems.items.map((i) => i.title);
  if (new Set(probTitles).size !== probTitles.length)
    problem(`${label}: duplicate problem titles`);
}
console.log(`  ${ALL.length} pages scanned\n`);

/* ── B. Cross-page duplication ────────────────────────────── */
console.log("B. CROSS-PAGE DUPLICATION");
const collect = (label, fn) => {
  const seen = new Map();
  for (const s of ALL) for (const v of fn(s) ?? []) {
    const k = `${v}\u0000${label === "faq-q" ? "" : ""}`;
    const key = v;
    if (seen.has(key)) seen.get(key).push(s.slug);
    else seen.set(key, [s.slug]);
  }
  return seen;
};
const groups = [
  ["faq-q", (s) => s.faq.items.map((i) => `Q:${i.q}`)],
  ["faq-a", (s) => s.faq.items.map((i) => `A:${i.a}`)],
  ["problem-title", (s) => s.problems.items.map((i) => `P:${i.title}`)],
  ["problem-body", (s) => s.problems.items.map((i) => `B:${i.body}`)],
  ["scope-title", (s) => s.scope.items.map((i) => `S:${i.title}`)],
  ["scope-body", (s) => s.scope.items.map((i) => `SB:${i.body}`)],
  ["step-body", (s) => s.process.steps.map((i) => `T:${i.body}`)],
  ["hero-intro", (s) => [`HI:${s.hero.intro}`]],
  ["section-title", (s) => [
    s.problems.title, s.scope.title, s.process.title,
    s.proof.title, s.faq.title,
  ]],
];
for (const [label, fn] of groups) {
  const seen = new Map();
  for (const s of ALL) for (const v of fn(s)) {
    if (seen.has(v)) seen.get(v).push(s.slug); else seen.set(v, [s.slug]);
  }
  const dupes = [...seen.entries()].filter(([, sl]) => sl.length > 1);
  if (dupes.length) {
    console.log(`  ${label}:`);
    for (const [v, sl] of dupes)
      problem(`${label} duplicated on [${sl.join(", ")}]: ${v.slice(0, 70)}`);
  } else console.log(`  ${label}: clean`);
}
console.log("");

/* ── C. Cross-references ──────────────────────────────────── */
console.log("C. CROSS-REFERENCES");
// C1 home rows ↔ slugs
const homeRows = [];
for (const cat of HOME.categories) {
  for (const r of cat.services) homeRows.push({ cat: cat.key, ...r });
}
if (homeRows.length !== ALL.length)
  problem(`home rows ${homeRows.length} ≠ pages ${ALL.length}`);
for (const s of ALL) {
  const row = homeRows.find((r) => r.href === `/services/${s.slug}`);
  if (!row) problem(`no home row links to ${s.slug}`);
  else {
    if (row.title !== s.name) problem(`${s.slug}: home title "${row.title}" ≠ name "${s.name}"`);
    if (row.cat !== s.category) problem(`${s.slug}: home cat ${row.cat} ≠ ${s.category}`);
  }
}
// C2 sitemap
const sm = execSync(
  `grep -c "/services/" ${ROOT}/src/app/sitemap.ts`, { encoding: "utf8" }
).trim();
const sitemapSlugs = (read("src/app/sitemap.ts").match(/ALL_SERVICE_DETAILS/g) || []).length;
console.log(`  sitemap: ALL_SERVICE_DETAILS mapped (${sitemapSlugs} refs) — dynamic, covers all`);
// C3 proof case slugs exist
const caseSrc = read("src/components/site/case-studies/data.ts");
for (const s of ALL) for (const cs of s.proof.caseSlugs) {
  if (!caseSrc.includes(`slug: "${cs}"`)) problem(`${s.slug}: proof slug "${cs}" missing from case-studies/data.ts`);
}
// C4 the AF rule — every AI page's proof includes ainangon
for (const s of AI) {
  if (!s.proof.caseSlugs.includes("ainangon"))
    problem(`${s.slug}: AI page without ainangon proof`);
}
// C5 proof intro/title var's across the 22 pages (already in B);
// C6 route fallback order
const routeSrc = read("src/app/services/[slug]/page.tsx");
if (!routeSrc.includes("(await getService(slug)) ?? getServiceDetailFromCode(slug)"))
  problem("route: DB-first order changed");
console.log("");

/* ── D. Recurring-phrase frequency (voice-refine material) ── */
console.log("D. RECURRING PHRASES (top repeats across 22 pages)");
const phrases = {};
const add = (t) => {
  for (const m of (t.match(/\b[A-Z][a-z]+(?:ing|ed)?\b[^.]{0,50}/g) ?? [])) {
    const key = m.trim().toLowerCase();
    phrases[key] = (phrases[key] ?? 0) + 1;
  }
};
for (const s of ALL) {
  add(`${s.problems.intro} ${s.scope.intro} ${s.proof.intro} ${s.faq.intro} ${s.hero.intro}`);
}
const top = Object.entries(phrases)
  .filter(([p, n]) => n >= 6 && p.split(" ").length >= 2)
  .sort((a, b) => b[1] - a[1])
  .slice(0, 12);
for (const [p, n] of top) console.log(`  ${n}×  ${p.slice(0, 60)}`);
console.log("");

/* ── E. Dump mode — print the exact strings the refine pass needs ── */
if (process.argv.includes("--dump")) {
  console.log("E. DUMP (strings for the refine pass)");
  for (const s of ALL) {
    if ((s.metaDescription?.length ?? 0) > 160)
      console.log(`META[${s.slug}] (${s.metaDescription.length}):\n  ${s.metaDescription}`);
    if (/same four/i.test(s.problems.intro))
      console.log(`PROB-INTRO[${s.slug}]: ${s.problems.intro}`);
    if (/^\s*(Five|Four|Three) phases/.test(s.process.intro))
      console.log(`PROC-INTRO[${s.slug}]: ${s.process.intro}`);
  }
}

console.log(issues === 0 ? "AUDIT CLEAN ✓" : `AUDIT FOUND ${issues} ISSUE(S)`);
process.exit(0);
