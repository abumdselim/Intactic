import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";

/**
 * Public lead capture — the contact form's backend. Every submission is
 * persisted as a Lead row and triaged in the admin panel. Validation
 * mirrors the client form; the response never leaks internals.
 *
 * Spam protection (audit P2, work log 89):
 *   • D1-backed rate limit — 3 submissions per IP per 10 minutes, then
 *     HTTP 429 (protects the D1 free-tier daily write budget).
 *   • Honeypot field "website" — the public form renders it visually
 *     hidden; bots that fill it get a fake 200 and nothing is stored.
 *   • Cloudflare Turnstile — active ONLY when both TURNSTILE_SITE_KEY
 *     and TURNSTILE_SECRET exist (Worker secrets); absent keys degrade
 *     gracefully, the form works as before.
 */

const LEADS_MAX = 3; // per window per IP
const LEADS_WINDOW_MS = 10 * 60 * 1000; // 10 minutes

/** The visitor IP — CF-Connecting-IP on Workers, best-effort locally. */
function clientIp(req: Request): string {
  return (
    req.headers.get("cf-connecting-ip") ||
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "unknown"
  );
}

/**
 * Sliding-window consume: counts this submission, returns false when the
 * IP is over the cap. Fails OPEN on DB errors — the throttle protects
 * D1 writes, it must never block a real visitor.
 */
async function consumeLeadQuota(ip: string): Promise<boolean> {
  const db = getDb();
  const now = new Date();
  try {
    const row = await db.rateLimit.findUnique({
      where: { namespace_ip: { namespace: "leads", ip } },
    });
    const alive =
      row &&
      now.getTime() - new Date(row.windowStart).getTime() < LEADS_WINDOW_MS;
    if (!row) {
      await db.rateLimit.create({
        data: { namespace: "leads", ip, count: 1, windowStart: now },
      });
      return true;
    }
    if (alive && row.count >= LEADS_MAX) return false;
    await db.rateLimit.update({
      where: { namespace_ip: { namespace: "leads", ip } },
      data: alive
        ? { count: { increment: 1 } }
        : { count: 1, windowStart: now },
    });
    return true;
  } catch {
    return true;
  }
}

/** Verify a Cloudflare Turnstile token (siteverify). False on failure. */
async function verifyTurnstile(token: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET;
  if (!secret) return true; // not configured → feature off (graceful)
  if (!token) return false;
  try {
    const res = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({ secret, response: token }),
      }
    );
    const data = (await res.json()) as { success?: boolean } | null;
    return data?.success === true;
  } catch {
    return false; // configured but unreachable → do not let bots through
  }
}

export async function POST(req: Request) {
  const db = getDb();
  try {
    let body: Record<string, unknown> | null;
    try {
      body = (await req.json()) as Record<string, unknown> | null;
    } catch {
      // malformed JSON is the SENDER's bug, not a server fault
      return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 });
    }

    // Honeypot FIRST (audit 2026-12-12): a filled "website" means a bot —
    // pretend success, store nothing, and burn none of the IP's quota.
    const website = String(body?.website ?? "").trim();
    if (website) {
      return NextResponse.json({ ok: true });
    }

    // Rate limit next — the cheapest check; real visitors only.
    const ip = clientIp(req);
    if (!(await consumeLeadQuota(ip))) {
      return NextResponse.json(
        { ok: false, error: "rate_limited" },
        { status: 429 }
      );
    }

    // Turnstile — only when the env pair exists (graceful, audit P2.3).
    if (process.env.TURNSTILE_SITE_KEY && process.env.TURNSTILE_SECRET) {
      const ok = await verifyTurnstile(String(body?.turnstileToken ?? ""));
      if (!ok) {
        return NextResponse.json(
          { ok: false, error: "captcha" },
          { status: 400 }
        );
      }
    }

    const name = String(body?.name ?? "").trim();
    const email = String(body?.email ?? "").trim();
    const service = String(body?.service ?? "").trim();
    const budget = String(body?.budget ?? "").trim();
    const details = String(body?.details ?? "").trim();

    // Hard caps (audit 2026-12-12): an uncapped payload would land in D1
    // whole — a bloated admin row and wasted write budget. The client
    // form already enforces these same maximums via maxLength.
    if (
      name.length < 2 ||
      name.length > 80 ||
      email.length > 160 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      !service ||
      service.length > 60 ||
      !budget ||
      budget.length > 60 ||
      details.length < 10 ||
      details.length > 5000
    ) {
      return NextResponse.json(
        { ok: false, error: "invalid" },
        { status: 400 }
      );
    }

    await db.lead.create({
      data: { name, email, service, budget, details },
    });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { ok: false, error: "server" },
      { status: 500 }
    );
  }
}
