import type { Metadata } from "next";

/**
 * ────────────────────────────────────────────────────────────────────────
 * SEO finalize helper (SEO batch, client request 2026-12-12: "পুরো সাইটের
 * সব কিছু আরো বেশি SEO ফ্রেন্ডলি").
 *
 * WHY THIS EXISTS: Next metadata inheritance is shallow per FIELD. When a
 * page defines its own `openGraph`, the layout's openGraph is REPLACED
 * wholesale — og:site_name, og:locale and the OG image alt silently
 * vanish from that page (verified in the live audit: all 22 routes lacked
 * og:site_name). And when a page defines metadata WITHOUT an openGraph,
 * it inherits the HOME's OG verbatim — so /about's og:title was the
 * homepage's banner title, mismatching its <title>.
 *
 * finalizeMetadata restores the complete, self-consistent set on every
 * page: type + siteName + locale + canonical og:url, alt on every OG
 * image, and a matching summary_large_image twitter card — no matter
 * whether the page brought its own OG or only a title/description.
 * ────────────────────────────────────────────────────────────────────────
 */

export const SITE_URL = "https://intactic.net";

/** The shared branded banner (public/og-image.png) — default OG image. */
const DEFAULT_OG_IMAGE = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
};

const DEFAULT_OG_ALT = "Intactic — Software, crafted with precision.";

type OgImage = {
  url: string;
  width?: number;
  height?: number;
  alt?: string;
};

export function finalizeMetadata(m: Metadata): Metadata {
  const title = typeof m.title === "string" ? m.title : undefined;
  const description = m.description ?? undefined;
  const canonical =
    typeof m.alternates?.canonical === "string"
      ? m.alternates.canonical
      : undefined;

  const images: OgImage[] = (m.openGraph?.images as OgImage[] | undefined) ?? [
    DEFAULT_OG_IMAGE,
  ];

  // OpenGraph is a discriminated union in Next's types; read the page's
  // declared type defensively (e.g. "profile" on the founder page).
  const ogType = (m.openGraph as unknown as { type?: string } | undefined)
    ?.type;

  const openGraph = {
    type: ogType ?? "website",
    // og:url follows the page canonical when it has one; relative paths
    // resolve against metadataBase (layout.tsx).
    url: (m.openGraph?.url ?? canonical) as string | undefined,
    siteName: m.openGraph?.siteName ?? "Intactic",
    locale: m.openGraph?.locale ?? "en_US",
    title: (m.openGraph?.title ?? title) as string | undefined,
    description: (m.openGraph?.description ?? description) as
      | string
      | undefined,
    images: images.map((img) => ({ ...img, alt: img.alt ?? DEFAULT_OG_ALT })),
  } as Metadata["openGraph"];

  const twitter = (m.twitter ?? {
    card: "summary_large_image",
    title: (m.openGraph?.title ?? title) as string | undefined,
    description: (m.openGraph?.description ?? description) as
      | string
      | undefined,
    images: images.map((img) => img.url),
  }) as Metadata["twitter"];

  return { ...m, openGraph, twitter };
}

/**
 * BreadcrumbList JSON-LD (SEO batch 2026-12-12) — the schema Google uses
 * for the breadcrumb line in results. `trail` runs root-first; the last
 * entry is the page itself. Rendered via <JsonLd/> in the page body.
 */
export function breadcrumbLd(
  trail: { name: string; path: string }[]
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: `${SITE_URL}${c.path}`,
    })),
  };
}

/**
 * FAQPage JSON-LD (work log 98) — the schema behind Google's FAQ rich
 * results. Rendered alongside the breadcrumb on /services/[slug];
 * the visible accordion stays the single source (same q/a strings).
 */
export function faqPageLd(
  faq: { q: string; a: string }[]
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}
