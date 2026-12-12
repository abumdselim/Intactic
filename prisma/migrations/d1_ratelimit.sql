-- Work log 89 (audit P1/P2): the generic D1-backed rate-limit table.
-- ONE table for every throttle namespace: "login" (brute force) and
-- "leads" (contact-form spam). D1 DateTime values are ISO-8601 TEXT —
-- the house rule from work log 53 (never epoch-ms INTEGER in D1).
-- Idempotent by name (CREATE TABLE IF NOT EXISTS keeps re-runs safe).

-- CreateTable
CREATE TABLE IF NOT EXISTS "RateLimit" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "namespace" TEXT NOT NULL,
    "ip" TEXT NOT NULL,
    "count" INTEGER NOT NULL DEFAULT 0,
    "windowStart" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateIndex
CREATE INDEX IF NOT EXISTS "RateLimit_namespace_windowStart_idx" ON "RateLimit"("namespace", "windowStart");

-- CreateIndex
CREATE UNIQUE INDEX IF NOT EXISTS "RateLimit_namespace_ip_key" ON "RateLimit"("namespace", "ip");
