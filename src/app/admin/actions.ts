"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getDb } from "@/lib/db";
import {
  getIndustry,
  HOMEPAGE_SECTION_DEFAULTS,
} from "@/lib/content";
import { findEntry } from "@/lib/admin-content";
import { EMBLEM_ICON_ALLOW_LIST } from "@/components/site/industries/emblem-keys";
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
const KEY_PATTERN = /^[a-z0-9:_/-]{1,80}$/; // "/" for route-path keys (seo:/products/x, work log 92)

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
 * Create a NEW case study (audit P5): a slug+title from the manager
 * form becomes a ContentDoc "case_study:<slug>" seeded with a blank
 * template shaped like a real case study — then the editor opens.
 */
export async function createCaseStudyAction(slug: string, title: string) {
  const db = getDb();
  await assertAdmin();
  const cleanSlug = String(slug ?? "")
    .trim()
    .toLowerCase();
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(cleanSlug) || cleanSlug.length > 60) {
    throw new Error(
      "Invalid slug — lowercase letters, numbers and hyphens only."
    );
  }
  const cleanTitle = String(title ?? "").trim();
  if (!cleanTitle) throw new Error("A title is required.");
  const key = `case_study:${cleanSlug}`;
  const existing = await db.contentDoc.findUnique({ where: { key } });
  if (existing) throw new Error("A case study with this slug already exists.");
  const { blankLike, CASE_STUDY_TEMPLATE_SOURCE } =
    await import("@/lib/admin-content");
  const template = blankLike(
    CASE_STUDY_TEMPLATE_SOURCE
  ) as Record<string, unknown>;
  // seed the obvious identity fields so the editor opens pre-titled
  if (template.meta && typeof template.meta === "object") {
    (template.meta as Record<string, unknown>).title =
      `${cleanTitle} — Case study`;
    (template.meta as Record<string, unknown>).description = "";
  }
  for (const k of ["name", "title", "client"]) {
    if (k in template) template[k] = cleanTitle;
  }
  await db.contentDoc.create({
    data: { key, dataJson: JSON.stringify(template), published: false },
  });
  LIVE();
  redirect(`/admin/case-studies/${cleanSlug}`);
}

/**
 * Delete an admin-created case study (no code counterpart exists, so
 * removing the row removes the page from the site).
 */
export async function deleteCaseStudyAction(slug: string) {
  const db = getDb();
  await assertAdmin();
  const cleanSlug = String(slug ?? "").trim().toLowerCase();
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(cleanSlug)) {
    throw new Error("Invalid slug.");
  }
  await db.contentDoc.delete({ where: { key: `case_study:${cleanSlug}` } });
  LIVE();
  return { ok: true };
}

/**
 * Create a NEW industry (audit P6): slug+title → ContentDoc
 * "industry:<slug>" seeded with a blank Industry template. Starts
 * unpublished — it appears on the public site once the admin fills it
 * in and flips the publish switch.
 */
export async function createIndustryDocAction(slug: string, name: string) {
  const db = getDb();
  await assertAdmin();
  const cleanSlug = String(slug ?? "")
    .trim()
    .toLowerCase();
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(cleanSlug) || cleanSlug.length > 60) {
    throw new Error(
      "Invalid slug — lowercase letters, numbers and hyphens only."
    );
  }
  const cleanName = String(name ?? "").trim();
  if (!cleanName) throw new Error("A name is required.");
  const key = `industry:${cleanSlug}`;
  const existing = await db.contentDoc.findUnique({ where: { key } });
  if (existing) throw new Error("An industry with this slug already exists.");
  const { blankLike } = await import("@/lib/admin-content");
  const { INDUSTRIES } = await import("@/components/site/industries/data");
  const template = blankLike(INDUSTRIES[0]) as Record<string, unknown>;
  if ("name" in template) template.name = cleanName;
  if ("slug" in template) template.slug = cleanSlug;
  await db.contentDoc.create({
    data: { key, dataJson: JSON.stringify(template), published: false },
  });
  LIVE();
  redirect(`/admin/industries/${cleanSlug}`);
}

/**
 * Delete an admin-created industry (audit P6) — no code counterpart,
 * so the row IS the page. Confirm text in the manager warns the page
 * leaves the site.
 */
export async function deleteIndustryDocAction(slug: string) {
  const db = getDb();
  await assertAdmin();
  const cleanSlug = String(slug ?? "").trim().toLowerCase();
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(cleanSlug)) {
    throw new Error("Invalid slug.");
  }
  await db.contentDoc.delete({ where: { key: `industry:${cleanSlug}` } });
  LIVE();
  return { ok: true };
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
  /* D10 (redesign series Prompt 4): Industry.icon must be a key the
     emblem/pictogram system knows — the picker offers the nine emblems,
     the allow-list also accepts the historical 24px pictogram keys, and
     anything else is rejected BEFORE it can reach the site (the public
     renderer would fall back to the generic emblem anyway, but a save
     should never carry a value the admin did not choose). */
  if (
    key.startsWith("industry:") &&
    parsed &&
    typeof parsed === "object" &&
    !Array.isArray(parsed) &&
    "icon" in parsed
  ) {
    const icon = (parsed as Record<string, unknown>).icon;
    if (typeof icon !== "string" || !EMBLEM_ICON_ALLOW_LIST.has(icon)) {
      throw new Error(
        "Unknown industry emblem — pick one from the emblem list (the generic emblem is the safe fallback)."
      );
    }
  }
  await db.contentDoc.upsert({
    where: { key },
    create: { key, dataJson, published: true },
    update: { dataJson },
  });
  LIVE();
  return { ok: true };
}

/**
 * The CODE-default document for a key (work log 90 bugfix): the publish
 * toggle used to create missing rows as dataJson:"{}" — re-publishing
 * then served an empty document to the live page. Now a first toggle
 * (or a repair of a legacy "{}" row) seeds the real code fallback data:
 * industries via getIndustry, homepage sections via their defaults,
 * everything else via the registry reader (all DB-first/code-fallback).
 */
async function defaultDataJson(key: string): Promise<string> {
  try {
    if (key.startsWith("homepage:")) {
      const d = HOMEPAGE_SECTION_DEFAULTS[key.slice(9)];
      if (d !== undefined) return JSON.stringify(d);
    }
    if (key.startsWith("industry:")) {
      const ind = await getIndustry(key.slice(9));
      if (ind) return JSON.stringify(ind);
    }
    const entry = findEntry(key);
    if (entry) {
      const data = await entry.reader();
      if (data) return JSON.stringify(data);
    }
  } catch {
    /* fall through to the legacy empty doc */
  }
  return "{}";
}

export async function toggleDocPublishedAction(key: string, published: boolean) {
  const db = getDb();
  await assertAdmin();
  assertValidDocKey(key);
  const row = await db.contentDoc.findUnique({ where: { key } });
  if (!row) {
    // first toggle for a code-served document: persist the CODE data,
    // never a bare "{}" (work log 90 bugfix)
    await db.contentDoc.create({
      data: { key, dataJson: await defaultDataJson(key), published },
    });
  } else if (published && (!row.dataJson.trim() || row.dataJson === "{}")) {
    // repair a legacy empty row so re-publishing can't serve {}
    await db.contentDoc.update({
      where: { key },
      data: { published, dataJson: await defaultDataJson(key) },
    });
  } else {
    await db.contentDoc.update({ where: { key }, data: { published } });
  }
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

/**
 * Upload an image for the doc editors (work log 91, audit P10).
 * PRODUCTION: stored in the R2 `IMAGES` binding, served at
 * /media/<key> with immutable cache. LOCAL DEV (no binding): written to
 * public/uploads/ so the admin image fields work in the preview too.
 * Images only (png/jpeg/webp/gif/avif), 4 MB max — the allowlist is the
 * security boundary, never trust the filename.
 */
export async function uploadImageAction(formData: FormData) {
  await assertAdmin();
  const file = formData.get("file");
  if (!(file instanceof File)) throw new Error("No file provided.");

  const { ALLOWED_IMAGE_TYPES, MAX_UPLOAD_BYTES, getR2 } = await import(
    "@/lib/media"
  );
  const ext = ALLOWED_IMAGE_TYPES[file.type];
  if (!ext) {
    throw new Error(
      `Unsupported type — upload PNG, JPEG, WebP, GIF or AVIF (got ${file.type || "unknown"}).`
    );
  }
  if (file.size > MAX_UPLOAD_BYTES) {
    throw new Error(
      `Too large — the limit is 4 MB (file is ${(file.size / 1024 / 1024).toFixed(1)} MB).`
    );
  }

  // server-generated random key — filenames never reach storage
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  const rand = Array.from(bytes, (b) =>
    b.toString(16).padStart(2, "0")
  ).join("");
  const key = `uploads/${new Date().getFullYear()}/${rand}.${ext}`;

  const r2 = getR2();
  if (r2) {
    await r2.put(key, await file.arrayBuffer(), {
      httpMetadata: { contentType: file.type },
    });
    return { url: `/media/${key}` };
  }

  // dev fallback — public/uploads (gitignored; Workers never hits this)
  const { mkdir, writeFile } = await import("node:fs/promises");
  const path = await import("node:path");
  const dir = path.join(process.cwd(), "public", "uploads");
  await mkdir(dir, { recursive: true });
  await writeFile(
    path.join(dir, `${rand}.${ext}`),
    Buffer.from(await file.arrayBuffer())
  );
  return { url: `/uploads/${rand}.${ext}`, dev: true };
}

/**
 * Save a per-route SEO override (audit P11, work log 92) — the runtime
 * half of /admin/seo. Stricter than saveDocAction: values are validated
 * FIELD BY FIELD (length caps, og-image URL shape) because they flow
 * straight into <head>. Stored as a seo:<path> ContentDoc row; LIVE()
 * flushes the cache so the change is on the next request. An EMPTY
 * object deletes the row — clearing every field returns the route to
 * its code default.
 */
export async function saveSeoMetaAction(path: string, dataJson: string) {
  const db = getDb();
  await assertAdmin();

  const cleanPath = String(path ?? "").trim();
  if (!/^\/[a-z0-9/-]*$/.test(cleanPath) || cleanPath.length > 80) {
    throw new Error(`Invalid route path: ${path}`);
  }
  if (typeof dataJson !== "string" || dataJson.length > 4096) {
    throw new Error("Override payload too large.");
  }
  let parsed: Record<string, unknown>;
  try {
    parsed = JSON.parse(dataJson) as Record<string, unknown>;
  } catch {
    throw new Error("Invalid JSON payload.");
  }

  const {
    META_TITLE_MAX,
    META_DESCRIPTION_MAX,
    seoKeyFor,
  } = await import("@/lib/meta");
  const out: Record<string, unknown> = {};
  if (parsed.title !== undefined && String(parsed.title).trim() !== "") {
    const t = String(parsed.title).trim();
    if (t.length > META_TITLE_MAX) {
      throw new Error(`Title too long — max ${META_TITLE_MAX} characters.`);
    }
    out.title = t;
  }
  if (
    parsed.description !== undefined &&
    String(parsed.description).trim() !== ""
  ) {
    const d = String(parsed.description).trim();
    if (d.length > META_DESCRIPTION_MAX) {
      throw new Error(
        `Description too long — max ${META_DESCRIPTION_MAX} characters.`
      );
    }
    out.description = d;
  }
  if (parsed.ogImage !== undefined && String(parsed.ogImage).trim() !== "") {
    const img = String(parsed.ogImage).trim();
    const okShape =
      (img.startsWith("/") || img.startsWith("https://")) &&
      /\.(png|jpe?g|webp|gif|avif)(\?.*)?$/i.test(img);
    if (!okShape) {
      throw new Error(
        "OG image must be a site path or https URL to a PNG/JPEG/WebP/GIF/AVIF."
      );
    }
    out.ogImage = img;
  }
  if (parsed.noindex === true) out.noindex = true;

  const key = seoKeyFor(cleanPath);
  if (Object.keys(out).length === 0) {
    // everything cleared → back to the code default
    await db.contentDoc.deleteMany({ where: { key } });
  } else {
    await db.contentDoc.upsert({
      where: { key },
      create: { key, dataJson: JSON.stringify(out), published: true },
      update: { dataJson: JSON.stringify(out), published: true },
    });
  }
  LIVE();
  return { ok: true };
}
