/**
 * SiteControl seed — the ONE-TIME bridge that copies the code data files
 * into the runtime database so the admin panel starts from exactly what
 * is live today. IDEMPOTENT BY DESIGN: a key that already exists is
 * NEVER overwritten — re-running this file (or a fresh clone re-seeding)
 * can never clobber an admin edit. The database, not git, is the
 * runtime source of truth; this script only fills gaps.
 *
 * Run: npx tsx prisma/seed.ts
 */
import { PrismaClient } from "@prisma/client";
import { INDUSTRIES } from "../src/components/site/industries/data";
import { PRODUCTS_PAGE } from "../src/components/site/products/data";
import { SHAMLAI_PRODUCT } from "../src/components/site/products/shamlai-data";

const db = new PrismaClient();

async function upsertDocIfMissing(key: string, data: unknown, order = 0) {
  const existing = await db.contentDoc.findUnique({ where: { key } });
  if (existing) {
    console.log(`= keep  ${key} (already in DB — admin edits preserved)`);
    return;
  }
  await db.contentDoc.create({
    data: { key, dataJson: JSON.stringify(data), published: true, order },
  });
  console.log(`+ seed  ${key}`);
}

async function main() {
  for (let i = 0; i < INDUSTRIES.length; i++) {
    await upsertDocIfMissing(`industry:${INDUSTRIES[i].slug}`, INDUSTRIES[i], i);
  }
  await upsertDocIfMissing("products_index", PRODUCTS_PAGE, 0);
  await upsertDocIfMissing("product:shamlai", SHAMLAI_PRODUCT, 0);
  const docs = await db.contentDoc.count();
  console.log(`done — ${docs} content documents in the database`);
  await db.$disconnect();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
