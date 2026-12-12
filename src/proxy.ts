import { NextRequest, NextResponse } from "next/server";

import { canonicalOrigin } from "@/lib/canonical-host";

/**
 * SiteControl edge guard — the FIRST line of defense for /admin/*,
 * plus host-alias parity for every request.
 *
 * WHY MIDDLEWARE (audit fix, 2026-12-03): the layout-level requireAdmin()
 * redirects correctly, but Next still streams an RSC flight body on the
 * 307 that had ALREADY rendered the protected page's data — an
 * unauthenticated request received lead PII inside the redirect payload.
 * Middleware runs BEFORE any rendering, so strangers get a clean
 * redirect with an empty body. The layout/session checks stay as
 * defense in depth; server actions keep assertAdmin().
 *
 * Token verify mirrors lib/admin-auth.ts exactly (HMAC-SHA256 over
 * "admin.<exp>") but uses WebCrypto so the guard runs on any runtime.
 */

const SECRET = () =>
  process.env.SESSION_SECRET || "insecure-dev-secret-change-me";

async function verifyToken(token?: string): Promise<boolean> {
  if (!token) return false;
  const i = token.lastIndexOf(".");
  if (i <= 0) return false;
  const payload = token.slice(0, i);
  if (!payload.startsWith("admin.")) return false;
  const exp = Number(payload.slice(6));
  if (!Number.isFinite(exp) || exp < Date.now()) return false;

  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(SECRET()),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign(
    "HMAC",
    key,
    new TextEncoder().encode(payload)
  );
  const hex = Array.from(new Uint8Array(sig))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
  const given = token.slice(i + 1);
  if (given.length !== hex.length) return false;
  let diff = 0;
  for (let k = 0; k < hex.length; k++) {
    diff |= given.charCodeAt(k) ^ hex.charCodeAt(k);
  }
  return diff === 0;
}

export async function proxy(req: NextRequest) {
  // Host-alias parity — keeps attribution consistent across the
  // apex/www/preview aliases; a serving host outside the alias table
  // resolves to the canonical origin instead of answering.
  const canonical = canonicalOrigin(req.headers.get("host"));
  if (canonical) {
    return NextResponse.redirect(canonical, 302);
  }

  const { pathname } = req.nextUrl;
  if (pathname === "/admin/login" || pathname.startsWith("/admin/login/")) {
    return NextResponse.next();
  }
  if (!pathname.startsWith("/admin")) return NextResponse.next();

  const ok = await verifyToken(req.cookies.get("admin_session")?.value);
  if (!ok) {
    return NextResponse.redirect(new URL("/admin/login", req.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/((?!_next/static|_next/image).*)"],
};
