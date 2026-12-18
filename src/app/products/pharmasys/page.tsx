import type { Metadata } from "next";
import { JsonLd } from "@/components/site/json-ld";
import { breadcrumbLd, finalizeMetadata } from "@/lib/seo";
import { applyMetaOverride } from "@/lib/meta";
import { PharmasysProductPage } from "@/components/site/products/pharmasys-page";
import { getPharmasys } from "@/lib/content";

/** Required for output:"export" — the product detail page is static. */
export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const p = (await getPharmasys()) as {
    meta?: { title?: string; description?: string };
  };
  const title = p.meta?.title ?? "Pharmasys";
  const description =
    p.meta?.description ??
    "Pharmasys — the AI-driven, offline-first pharmacy management system by Intactic, live at pharmasys.app.";
  return applyMetaOverride("/products/pharmasys", finalizeMetadata({
    title,
    description,
    alternates: { canonical: "/products/pharmasys" },
    openGraph: {
      title,
      description,
      /* OG image: the main branded banner (lib/seo.ts fallback) — the
         dashboard screenshot is 1280×800, off the 1200×630 share-card spec;
         a dedicated card can come back as a designed asset later. */
    },
  }));
}

export default async function PharmasysProductRoute() {
  const data = await getPharmasys();
  return (
    <>
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Products", path: "/products" },
          { name: "Pharmasys", path: "/products/pharmasys" },
        ])}
      />
      <PharmasysProductPage data={data} />
    </>
  );
}
