import { getCloudflareContext } from "@opennextjs/cloudflare";

/**
 * Media seam (work log 91, audit P10) — the R2 counterpart of db.ts:
 *
 *   • PRODUCTION — the `IMAGES` R2 binding (wrangler.jsonc) stores admin
 *     uploads; the /media/[key] route serves them with immutable cache
 *     headers. No public bucket / custom domain needed: the worker
 *     itself is the origin.
 *   • LOCAL DEV (`next dev`, no adapter context) — getR2() returns null
 *     and the upload action falls back to writing public/uploads/ via
 *     fs, so the admin panel's image fields work identically in the
 *     preview the client reviews.
 *
 * Same rules as db.ts: the Cloudflare context is request-time only —
 * never at module scope. getR2() is called inside the actions/routes
 * that need it.
 */
export type R2Bucket = {
  put: (
    key: string,
    value: ArrayBuffer | Uint8Array | ReadableStream,
    options?: { httpMetadata?: { contentType?: string } }
  ) => Promise<unknown>;
  get: (key: string) => Promise<
    {
      body: ReadableStream;
      httpEtag: string | null;
      httpMetadata?: { contentType?: string };
    } | null
  >;
};

export function getR2(): R2Bucket | null {
  try {
    const { env } = getCloudflareContext();
    if (env?.IMAGES) return env.IMAGES as unknown as R2Bucket;
  } catch {
    /* not on Workers (local dev) → fs fallback */
  }
  return null;
}

/** Upload constraints (audit P10): images only, 4 MB max. */
export const ALLOWED_IMAGE_TYPES: Record<string, string> = {
  "image/png": "png",
  "image/jpeg": "jpg",
  "image/webp": "webp",
  "image/gif": "gif",
  "image/avif": "avif",
};
export const MAX_UPLOAD_BYTES = 4 * 1024 * 1024;
