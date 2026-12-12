import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import crypto from "crypto";
import { getDb } from "@/lib/db";

/**
 * SiteControl admin session — signed-cookie auth with ZERO external
 * dependencies (no next-auth, no session table):
 *   • ADMIN_PASSWORD lives in .env / Worker secrets (timing-safe
 *     compare on login).
 *   • The session cookie is `admin.<exp>.<epoch>.<hmac>` — HMAC-SHA256
 *     under SESSION_SECRET, HttpOnly, Secure (production), SameSite=Lax,
 *     7-day expiry. The token is verified on every admin request; there
 *     is nothing to leak and nothing to migrate. Git has no role.
 *
 * Hardened 2026-12-12 (audit P1, work log 89):
 *   1. SESSION_SECRET is FAIL-CLOSED in production — a Worker build
 *      without the secret throws instead of silently signing with a
 *      public fallback. Local dev keeps the fallback with a warning.
 *   2. secure: true on the cookie whenever the request is HTTPS —
 *      production is always HTTPS; local http dev stays functional.
 *   3. Login is throttled D1-side (loginAttempt): 5 wrong passwords in
 *      15 minutes locks the IP for 15 minutes; success resets it.
 *   4. Token carries a sessionEpoch matched against SiteSetting
 *      "sessionEpoch" — "Sign out everywhere" bumps the epoch and
 *      invalidates every previously issued cookie.
 */

const COOKIE = "admin_session";
const MAX_AGE = 60 * 60 * 24 * 7; // 7 days
/** SiteSetting key holding the global sign-out epoch. */
export const SESSION_EPOCH_KEY = "sessionEpoch";
/** epoch "0" predates the setting — tokens without an epoch match it. */
const EPOCH_DEFAULT = "0";

const DEV_FALLBACK = "insecure-dev-secret-change-me";

let devWarned = false;

function secret(): string {
  const s = process.env.SESSION_SECRET;
  if (s) return s;
  // Production MUST have the real secret — fail closed. On Workers,
  // secrets arrive via env; NODE_ENV is "production" in the deployed
  // Worker and in a production `next build` run.
  if (process.env.NODE_ENV === "production") {
    throw new Error(
      "SESSION_SECRET is required in production — set the Worker secret (wrangler secret put SESSION_SECRET)."
    );
  }
  if (!devWarned) {
    devWarned = true;
    console.warn(
      "[admin-auth] SESSION_SECRET unset — using the INSECURE dev fallback. Never use this in production."
    );
  }
  return DEV_FALLBACK;
}

function sign(payload: string): string {
  return crypto.createHmac("sha256", secret()).update(payload).digest("hex");
}

/** Length-safe constant-time compare (audit-grade auth hygiene). */
function safeEqual(a: string, b: string): boolean {
  const ab = Buffer.from(a);
  const bb = Buffer.from(b);
  return ab.length === bb.length && crypto.timingSafeEqual(ab, bb);
}

async function currentEpoch(): Promise<string> {
  const db = getDb();
  try {
    const row = await db.siteSetting.findUnique({
      where: { key: SESSION_EPOCH_KEY },
    });
    return row?.value || EPOCH_DEFAULT;
  } catch {
    // DB unreachable (e.g. local without the file) — the epoch check
    // degrades to the default rather than locking every admin out.
    return EPOCH_DEFAULT;
  }
}

function makeToken(epoch: string): string {
  const exp = Date.now() + MAX_AGE * 1000;
  const payload = `admin.${exp}.${epoch}`;
  return `${payload}.${sign(payload)}`;
}

async function verifyToken(token?: string | null): Promise<boolean> {
  if (!token) return false;
  const i = token.lastIndexOf(".");
  if (i <= 0) return false;
  const payload = token.slice(0, i);
  // payload = "admin.<exp>.<epoch>" (epoch was absent pre-hardening —
  // those legacy tokens simply fail the epoch match and re-login).
  const parts = payload.split(".");
  if (parts.length !== 3 || parts[0] !== "admin") return false;
  const exp = Number(parts[1]);
  if (!Number.isFinite(exp) || exp < Date.now()) return false;
  if (parts[2] !== (await currentEpoch())) return false;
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
  const h = await headers();
  // Workers always terminates TLS for the public host, so the proto
  // header decides the flag; plain-http local dev keeps its cookie.
  const proto = h.get("x-forwarded-proto") ?? "http";
  const secure = proto === "https";
  store.set(COOKIE, makeToken(await currentEpoch()), {
    httpOnly: true,
    sameSite: "lax",
    secure,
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

/* ── Login throttle (audit P1) ─────────────────────────────────── */

/** 5 wrong passwords per 15 minutes → 15-minute lock for that IP. */
const LOGIN_MAX_FAILS = 5;
const LOGIN_WINDOW_MS = 15 * 60 * 1000;
const LOGIN_LOCK_MS = 15 * 60 * 1000;

/** The visitor IP — CF-Connecting-IP on Workers, best-effort locally. */
export async function getClientIp(): Promise<string> {
  const h = await headers();
  return (
    h.get("cf-connecting-ip") ||
    h.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "unknown"
  );
}

/**
 * Consume one login attempt for the IP. Returns "allow" or the number
 * of ms until the lock lifts. The counter resets on window expiry or a
 * successful login (resetLoginAttempts). DB hiccups fail OPEN here on
 * purpose: the throttle protects D1 writes, it must not become a lockout.
 */
export async function loginThrottle(
  ip: string
): Promise<{ ok: true } | { ok: false; retryInMs: number }> {
  const db = getDb();
  const now = Date.now();
  try {
    const row = await db.rateLimit.findUnique({
      where: { namespace_ip: { namespace: "login", ip } },
    });
    if (row) {
      const inWindow =
        now - new Date(row.windowStart).getTime() < LOGIN_WINDOW_MS;
      if (inWindow && row.count >= LOGIN_MAX_FAILS) {
        const retryInMs =
          new Date(row.windowStart).getTime() + LOGIN_LOCK_MS - now;
        return { ok: false, retryInMs: Math.max(retryInMs, 1000) };
      }
    }
    return { ok: true };
  } catch {
    return { ok: true };
  }
}

/** Record one FAILED password attempt (starts/advances the window). */
export async function recordLoginFailure(ip: string): Promise<void> {
  const db = getDb();
  const now = new Date();
  try {
    const row = await db.rateLimit.findUnique({
      where: { namespace_ip: { namespace: "login", ip } },
    });
    const alive = row && now.getTime() - new Date(row.windowStart).getTime() < LOGIN_WINDOW_MS;
    if (!row) {
      await db.rateLimit.create({
        data: { namespace: "login", ip, count: 1, windowStart: now },
      });
    } else if (alive) {
      await db.rateLimit.update({
        where: { namespace_ip: { namespace: "login", ip } },
        data: { count: { increment: 1 } },
      });
    } else {
      // expired window → start a fresh one
      await db.rateLimit.update({
        where: { namespace_ip: { namespace: "login", ip } },
        data: { count: 1, windowStart: now },
      });
    }
  } catch {
    /* throttle bookkeeping must never break login */
  }
}

/** A successful login forgives the IP's failed attempts. */
export async function resetLoginAttempts(ip: string): Promise<void> {
  const db = getDb();
  try {
    await db.rateLimit.deleteMany({ where: { namespace: "login", ip } });
  } catch {
    /* non-fatal */
  }
}

/**
 * "Sign out everywhere" (audit P1): bump the session epoch — every
 * previously signed token (any device) stops matching and must log in
 * again. The actor's OWN new cookie is minted AFTER the bump.
 */
export async function bumpSessionEpoch(): Promise<void> {
  const db = getDb();
  const next = String(Date.now());
  try {
    await db.siteSetting.upsert({
      where: { key: SESSION_EPOCH_KEY },
      create: { key: SESSION_EPOCH_KEY, value: next },
      update: { value: next },
    });
  } catch {
    throw new Error("Could not update the session epoch (database).");
  }
}
