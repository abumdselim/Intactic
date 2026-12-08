// Check (and optionally reseed) the ContentDoc rows that override the
// products page. Usage:
//   node /home/z/my-project/scripts/products-db.mjs check
//   node /home/z/my-project/scripts/products-db.mjs drop-index   (fall back to code)
import { PrismaClient } from "@prisma/client";

const db = new PrismaClient();
const cmd = process.argv[2] ?? "check";

async function main() {
  const keys = ["products_index", "product:shamlai", "product:ainangon"];
  if (cmd === "drop-index") {
    const res = await db.contentDoc.deleteMany({ where: { key: "products_index" } });
    console.log("deleted products_index rows:", res.count);
  }
  const rows = await db.contentDoc.findMany({
    where: { key: { in: keys } },
    select: { key: true, published: true, dataJson: true },
  });
  for (const r of rows) {
    let names = [];
    try {
      const j = JSON.parse(r.dataJson);
      const slots = j.products ?? [];
      names = slots.map((s) => `${s.index}:${s.name}${s.href ? "→" + s.href : ""}`);
    } catch {
      names = ["<unparsed>"];
    }
    console.log(r.key, "| published:", r.published, "| names:", names.join(" , ") || JSON.stringify(j?.meta?.title ?? "?"));
  }
  await db.$disconnect();
}

main().catch((e) => {
  console.error("DB error:", e.message);
  process.exit(1);
});
