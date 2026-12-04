"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getDb } from "@/lib/db";
import {
  assertAdmin,
  checkPassword,
  clearSessionCookie,
  setSessionCookie,
} from "@/lib/admin-auth";

/**
 * SiteControl server actions — every mutation runs behind the admin
 * session (assertAdmin), writes SQLite, and clears the Next router cache
 * (revalidatePath "/" "layout") so the PUBLIC force-dynamic pages pick up
 * the new state on the visitor's very next request. No git anywhere:
 * the database IS the runtime source of truth.
 */

const LIVE = () => {
  // clear the router cache for the whole app — public + admin views
  revalidatePath("/", "layout");
};

export async function loginAction(
  _prev: { error: string } | null,
  formData: FormData
): Promise<{ error: string } | null> {
  const pw = String(formData.get("password") ?? "");
  if (!checkPassword(pw)) {
    return { error: "Wrong password. Check ADMIN_PASSWORD in .env." };
  }
  await setSessionCookie();
  redirect("/admin");
}

export async function logoutAction() {
  await clearSessionCookie();
  redirect("/admin/login");
}

/* ── Content documents ──────────────────────────────────────────── */

export async function saveDocAction(key: string, dataJson: string) {
  const db = getDb();
  await assertAdmin();
  JSON.parse(dataJson); // throws with a clear message on invalid JSON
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
  await db.contentDoc.deleteMany({ where: { key } });
  LIVE();
  return { ok: true };
}

/* ── Leads ──────────────────────────────────────────────────────── */

export async function setLeadStatusAction(id: string, status: string) {
  const db = getDb();
  await assertAdmin();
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

export async function saveSettingsAction(values: Record<string, string>) {
  const db = getDb();
  await assertAdmin();
  for (const [key, value] of Object.entries(values)) {
    await db.siteSetting.upsert({
      where: { key },
      create: { key, value },
      update: { value },
    });
  }
  LIVE();
  return { ok: true };
}
