/**
 * JSON-LD injector (SEO batch, 2026-12-12) — renders structured data in
 * the page body. Server component; no client JS.
 */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
