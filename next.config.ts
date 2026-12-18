import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // SERVER MODE (audit build 2026-12-03, client request: "এডমিন প্যানেল থেকে
  // পরিবর্তন লাইভ সাইটে সাথে সাথে আপডেট — গিটহাবের উপরে নির্ভরতা ছাড়াই").
  // The old `output: "export"` made the site a static folder — no server, no
  // DB, so admin edits could only ship through a git commit + redeploy.
  // The site now runs as a Next server: SQLite is the RUNTIME source of
  // truth, admin saves write the DB and public pages (all force-dynamic)
  // re-render from it on the very next request — instant, git-free.
  //
  // PRODUCTION RUNTIME (2026-12-04, work log 53): Cloudflare Workers via
  // @opennextjs/cloudflare — the D1 binding `DB` (wrangler.jsonc) is the
  // runtime database (src/lib/db.ts getDb()); local `next dev` keeps the
  // committed SQLite file. serverExternalPackages keeps the generated
  // Prisma client intact for the workerd runtime (OpenNext howtos/db).
  devIndicators: false,
  images: { unoptimized: true },
  serverExternalPackages: ["@prisma/client", ".prisma/client"],
  // Admin image uploads (work log 91, audit P10): the app-level cap is
  // 4 MB (src/lib/media.ts) — the server-action body limit must sit
  // above it or Next rejects the request before our friendly error.
  experimental: {
    serverActions: {
      bodySizeLimit: "5mb",
    },
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
  // ── www → apex (SEO audit, work log 101): www.intactic.net is a second
  // custom_domain on the same worker and served the SAME pages under a
  // second origin — a duplicate-content split (two indexable hosts, split
  // link equity). The canonical tags already pointed at the apex; this 308
  // collapses every www request onto one host. permanent → cacheable by
  // browsers/CDN, and the `has` host condition keeps apex traffic untouched.
  // ── Security headers (corporate browser audit, work log 102): the site
  // shipped zero hardening headers. This set is safe for a fully
  // self-hosted Next build: RSC payload + styled JSX need 'unsafe-inline'
  // script/style; every asset (chunks, fonts, images) is same-origin, so
  // the CSP adds real isolation (no remote code, no framing, no objects)
  // without breaking hydration.
  async headers() {
    // cloudflareinsights: the client's Cloudflare zone injects the Web
    // Analytics beacon (beacon.min.js, cookieless RUM) on EVERY response —
    // work log 102's CSP predated that and blocked it on all 47 routes
    // (live browser audit 2026-12-18: one console error + one failed
    // request per page, visible to anyone opening DevTools). Allow only
    // Cloudflare's own beacon hosts: static.cloudflareinsights.com serves
    // the script, cloudflareinsights.com receives its POST. Nothing else
    // opens up — remote code, framing and objects stay blocked.
    const csp = [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' https://static.cloudflareinsights.com",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob:",
      "font-src 'self' data:",
      "connect-src 'self' https://cloudflareinsights.com https://static.cloudflareinsights.com",
      "media-src 'self'",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      // No cross-origin frames remain: the ainangon demo is screenshots +
      // a link-out (work log 102 — ainangon.com refuses framing anyway).
      "frame-src 'self'",
      "frame-ancestors 'none'",
      "upgrade-insecure-requests",
    ].join("; ");
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: csp },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.intactic.net" }],
        destination: "https://intactic.net/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
