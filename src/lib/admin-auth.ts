import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import crypto from "crypto";

/**
 * SiteControl admin session — signed-cookie auth with ZERO external
 * dependencies (no next-auth, no session table):
 *   • ADMIN_PASSWORD lives in .env (timing-safe compare on login).
 *   • The session cookie is `admin.<exp>.<hmac>` — HMAC-SHA256 under
 *     SESSION_SECRET, HttpOnly, SameSite=Lax, 7-day expiry. The token
 *     is verified on every admin request; there is nothing to leak and
 *     nothing to migrate. Git has no role anywhere in this flow.
 */

const COOKIE = "admin_session";
const MAX_AGE = 60 * 60 * 24 * 7; // 7 days

const secret = () =>
  process.env.SESSION_SECRET || "insecure-dev-secret-change-me";

function sign(payload: string): string {
  return crypto.createHmac("sha256", secret()).update(payload).digest("hex");
}

/** Length-safe constant-time compare (audit-grade auth hygiene). */
function safeEqual(a: string, b: string): boolean {
  const ab = Buffer.from(a);
  const bb = Buffer.from(b);
  return ab.length === bb.length && crypto.timingSafeEqual(ab, bb);
}

function makeToken(): string {
  const exp = Date.now() + MAX_AGE * 1000;
  const payload = `admin.${exp}`;
  return `${payload}.${sign(payload)}`;
}

function verifyToken(token?: string | null): boolean {
  if (!token) return false;
  const i = token.lastIndexOf(".");
  if (i <= 0) return false;
  const payload = token.slice(0, i);
  if (!payload.startsWith("admin.")) return false;
  const exp = Number(payload.slice(6));
  if (!Number.isFinite(exp) || exp < Date.now()) return false;
  return safeEqual(sign(payload), token.slice(i + 1));
}

export function checkPassword(pw: string): boolean {
  const real = process.env.ADMIN_PASSWORD || "";
  if (!real) return false;
  return safeEqual(pw, real);
}

export async function isAdmin(): Promise<boolean> {
  const store = await cookies();
  return verifyToken(store.get(COOKIE)?.value);
}

/** Server-component guard — bounces strangers to the login screen. */
export async function requireAdmin(): Promise<void> {
  if (!(await isAdmin())) redirect("/admin/login");
}

export async function setSessionCookie(): Promise<void> {
  const store = await cookies();
  store.set(COOKIE, makeToken(), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: MAX_AGE,
  });
}

export async function clearSessionCookie(): Promise<void> {
  const store = await cookies();
  store.delete(COOKIE);
}

/** Server-action guard — throws on a missing/invalid session. */
export async function assertAdmin(): Promise<void> {
  if (!(await isAdmin())) throw new Error("Admin session required");
}
