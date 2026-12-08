import type { Metadata } from "next";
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
  return {
    title,
    description,
    alternates: { canonical: "/products/pharmasys" },
    openGraph: {
      title,
      description,
      images: [{ url: "/products/pharmasys/home.png", width: 1280, height: 800 }],
    },
  };
}

export default async function PharmasysProductRoute() {
  const data = await getPharmasys();
  return <PharmasysProductPage data={data} />;
}
