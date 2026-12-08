import type { Metadata } from "next";
import { AinangonProductPage } from "@/components/site/products/ainangon-page";
import { getAinangon } from "@/lib/content";

/** Required for output:"export" — the product detail page is static. */
export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const p = (await getAinangon()) as { meta?: { title?: string; description?: string } };
  const title = p.meta?.title ?? "Ainangon";
  const description =
    p.meta?.description ??
    "Ainangon — AI-driven chamber management & Legal AI for Bangladeshi courts by Intactic.";
  return {
    title,
    description,
    alternates: { canonical: "/products/ainangon" },
    openGraph: {
      title,
      description,
      images: [{ url: "/products/ainangon/app-dashboard.png", width: 1280, height: 800 }],
    },
  };
}

export default async function AinangonProductRoute() {
  const data = await getAinangon();
  return <AinangonProductPage data={data} />;
}
