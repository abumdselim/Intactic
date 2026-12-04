import { defineCloudflareConfig } from "@opennextjs/cloudflare";

/**
 * OpenNext → Cloudflare Workers adapter config (2026-12-04 migration).
 *
 * Deliberately minimal: the site renders every public page
 * force-dynamic (SiteControl, work log 52) — no ISR/full-route cache to
 * persist, so no R2 incremental-cache binding is configured. Static
 * assets are served from .open-next/assets by the Workers asset layer.
 */
export default defineCloudflareConfig({});
