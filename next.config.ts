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
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
};

export default nextConfig;
