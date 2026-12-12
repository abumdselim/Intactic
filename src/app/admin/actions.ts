"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getDb } from "@/lib/db";
import {
  assertAdmin,
  bumpSessionEpoch,
  checkPassword,
  clearSessionCookie,
  getClientIp,
  loginThrottle,
  recordLoginFailure,
  resetLoginAttempts,
  setSessionCookie,
} from "@/lib/admin-auth";

/**
 * SiteControl server actions — every mutation runs behind the admin
 * session (assertAdmin), writes SQLite, and clears the Next router cache
 * (revalidatePath "/" "layout") so the PUBLIC force-dynamic pages pick up
 * the new state on the visitor's very next request. No git anywhere:
 * the database IS the runtime source of truth.
 *
 * Mutation safety (audit P3, work log 89): doc keys coming from the
 * client are checked against an allowlist + character whitelist before
 * any DB write; payload size is capped; lead status is an enum.
 */

const LIVE = () => {
  // clear the router cache for the whole app — public + admin views
  revalidatePath("/", "layout");
};

/* ── Doc-key validation (audit P3) ─────────────────────────────── */

/**
 * The only ContentDoc key shapes SiteControl may ever write. Prefixes
 * cover today's docs and the planned namespaces (homepage sections,
 * pages, seo overrides) without reopening the guard for each one.
 */
const ALLOWED_KEY_PREFIXES = [
  "industry:",
  "product:",
  "case_study:",
  "products_index",
  "case_studies_index",
  "homepage:",
  "page:",
  "seo:",
] as const;

/** Character whitelist + length cap — the key is a DB id AND a UI label. */
const KEY_PATTERN = /^[a-z0-9:_-]{1,80}$/;

/** Hard cap on a saved document (512KB) — D1 rows stay lean. */
const MAX_DOC_BYTES = 512 * 1024;

function assertValidDocKey(key: string): void {
  const ok =
    typeof key === "string" &&
    KEY_PATTERN.test(key) &&
    (ALLOWED_KEY_PREFIXES.some((p) =>
      p.endsWith(":") ? key.startsWith(p) : key === p
    ) ||
      ALLOWED_KEY_PREFIXES.includes(key as (typeof ALLOWED_KEY_PREFIXES)[number]));
  if (!ok) {
    throw new Error(`Invalid content key: ${key}`);
  }
}

/**
 * Parsed-document sanity: max depth 6, no __proto__-style keys, no
 * absurdly wide objects — belt over the 512KB transport cap.
 */
function assertDocShape(v: unknown, depth = 0): void {
  if (depth > 6) throw new Error("Document nesting too deep");
  if (Array.isArray(v)) {
    if (v.length > 500) throw new Error("Array too long");
    for (const item of v) assertDocShape(item, depth + 1);
    return;
  }
  if (typeof v === "object" && v !== null) {
    for (const [k, val] of Object.entries(v)) {
      if (k === "__proto__" || k === "constructor" || k === "prototype") {
        throw new Error("Illegal property name in document");
      }
      assertDocShape(val, depth + 1);
    }
  }
}

export async function loginAction(
  _prev: { error: string } | null,
  formData: FormData
): Promise<{ error: string } | null> {
  const pw = String(formData.get("password") ?? "");
  const ip = await getClientIp();
  // Brute-force throttle (audit P1): 5 fails in 15 min → 15 min lock.
  const gate = await loginThrottle(ip);
  if (!gate.ok) {
    const mins = Math.ceil(gate.retryInMs / 60000);
    return {
      error: `Too many attempts. Try again in ${mins} minute${mins === 1 ? "" : "s"}.`,
    };
  }
  if (!checkPassword(pw)) {
    await recordLoginFailure(ip);
    return { error: "Wrong password. Check ADMIN_PASSWORD in .env." };
  }
  await resetLoginAttempts(ip);
  await setSessionCookie();
  redirect("/admin");
}

export async function logoutAction() {
  await clearSessionCookie();
  redirect("/admin/login");
}

/**
 * "Sign out everywhere" (audit P1): bumps the session epoch so every
 * previously issued cookie (all devices) stops verifying, then keeps
 * the actor signed in on THIS device with a fresh epoch-signed token.
 */
export async function signOutEverywhereAction() {
  await assertAdmin();
  await bumpSessionEpoch();
  await setSessionCookie();
  LIVE();
}

/* ── Content documents ──────────────────────────────────────────── */

export async function saveDocAction(key: string, dataJson: string) {
  const db = getDb();
  await assertAdmin();
  assertValidDocKey(key);
  // Byte cap BEFORE parsing — a huge payload can't even DoS JSON.parse.
  if (typeof dataJson !== "string" || Buffer.byteLength(dataJson, "utf8") > MAX_DOC_BYTES) {
    throw new Error("Document too large (max 512KB)");
  }
  const parsed = JSON.parse(dataJson); // throws on invalid JSON
  assertDocShape(parsed);
  await db.contentDoc.upsert({
    where: { key },
    create: { key, dataJson, published: true },
    update: { dataJson },
  });
  LIVE();
  return { ok: true };
}

export async function toggleDocPublishedAction(key: string, published: boolean) {
  const db = getDb();
  await assertAdmin();
  assertValidDocKey(key);
  await db.contentDoc.upsert({
    where: { key },
    create: { key, dataJson: "{}", published },
    update: { published },
  });
  LIVE();
  return { ok: true };
}

/** Delete the DB doc → the site instantly falls back to the code data. */
export async function resetDocAction(key: string) {
  const db = getDb();
  await assertAdmin();
  assertValidDocKey(key);
  // key is the unique id — delete, not deleteMany (audit P3).
  await db.contentDoc.delete({ where: { key } }).catch(() => {
    /* row already gone — deleting a missing doc is a no-op success */
  });
  LIVE();
  return { ok: true };
}

/* ── Leads ──────────────────────────────────────────────────────── */

/** The admin triage board's status vocabulary (audit P3: enum-check). */
const LEAD_STATUSES = new Set(["new", "read", "replied", "archived"]);

export async function setLeadStatusAction(id: string, status: string) {
  const db = getDb();
  await assertAdmin();
  if (!LEAD_STATUSES.has(status)) {
    throw new Error(`Invalid lead status: ${status}`);
  }
  await db.lead.update({ where: { id }, data: { status } });
  LIVE();
  return { ok: true };
}

export async function deleteLeadAction(id: string) {
  const db = getDb();
  await assertAdmin();
  await db.lead.delete({ where: { id } });
  LIVE();
  return { ok: true };
}

/* ── Settings ───────────────────────────────────────────────────── */

/** Settings keys are scalar strings written to SiteSetting — cap them. */
const SETTING_KEY_PATTERN = /^[a-zA-Z0-9_.:-]{1,64}$/;

export async function saveSettingsAction(values: Record<string, string>) {
  const db = getDb();
  await assertAdmin();
  for (const [key, value] of Object.entries(values)) {
    if (!SETTING_KEY_PATTERN.test(key)) {
      throw new Error(`Invalid setting key: ${key}`);
    }
    if (typeof value !== "string" || value.length > 1000) {
      throw new Error(`Invalid value for setting ${key}`);
    }
    await db.siteSetting.upsert({
      where: { key },
      create: { key, value },
      update: { value },
    });
  }
  LIVE();
  return { ok: true };
}
