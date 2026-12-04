import { PrismaClient } from "@prisma/client";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { PrismaD1 } from "@prisma/adapter-d1";

/**
 * DB client — ONE seam, two runtimes (2026-12-04, Cloudflare Workers
 * migration of the SiteControl architecture):
 *
 *   • PRODUCTION — the site runs on Cloudflare Workers via
 *     @opennextjs/cloudflare; the D1 binding `DB` (wrangler.jsonc) drives
 *     a PrismaD1 driver adapter. The runtime source of truth is Cloudflare
 *     D1: admin saves write it and the next request reads it — still
 *     instant, still git-free (client request, work log 52).
 *   • LOCAL DEV (`next dev`) — the plain PrismaClient on the committed
 *     SQLite file (db/custom.db) — the preview experience stays identical
 *     to the sessions the client already reviewed.
 *
 * Rule (OpenNext howtos/db): the Cloudflare context is only valid at
 * REQUEST time — never touch it at module scope, never top-level await.
 * getDb() is therefore called inside the async functions that need it and
 * memoizes the client on globalThis (one client per isolate, the standard
 * Prisma pattern; the D1 binding is stable for the worker's lifetime).
 *
 * content.ts wraps every read in try/catch with the code data as the
 * fallback — a DB hiccup can never take the public site down.
 */

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export function getDb(): PrismaClient {
  if (globalForPrisma.prisma) return globalForPrisma.prisma;

  try {
    // Cloudflare Workers (OpenNext) — request-time context, sync form.
    // In local `next dev` (no adapter context) this throws and we fall
    // through to the SQLite client below.
    const { env } = getCloudflareContext();
    if (env?.DB) {
      const client = new PrismaClient({
        adapter: new PrismaD1(env.DB),
      });
      globalForPrisma.prisma = client;
      return client;
    }
  } catch {
    /* not on Workers (local dev) → SQLite below */
  }

  const client = new PrismaClient({
    log: [],
  });
  globalForPrisma.prisma = client;
  return client;
}
