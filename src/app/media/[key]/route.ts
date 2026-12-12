import { getR2 } from "@/lib/media";

/**
 * /media/<key> — serves admin uploads straight from the R2 `IMAGES`
 * binding (work log 91, audit P10). The worker is the origin: no public
 * bucket or custom domain is involved. Immutable caching — keys are
 * random, content never changes under a key.
 */
export const dynamic = "force-dynamic";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ key: string }> }
) {
  const { key } = await params;
  // keys are server-generated: uploads/<yyyy>/<24 hex>.<ext> — reject
  // anything else instead of probing the bucket
  if (!/^[a-z0-9][a-z0-9/-]*\.(png|jpg|webp|gif|avif)$/.test(key)) {
    return new Response("Not found", { status: 404 });
  }
  const r2 = getR2();
  if (!r2) return new Response("Media storage not configured", { status: 404 });

  const object = await r2.get(key);
  if (!object) return new Response("Not found", { status: 404 });

  return new Response(object.body, {
    headers: {
      "content-type": object.httpMetadata?.contentType ?? "application/octet-stream",
      "cache-control": "public, max-age=31536000, immutable",
      ...(object.httpEtag ? { etag: object.httpEtag } : {}),
    },
  });
}
