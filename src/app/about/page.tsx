import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { finalizeMetadata } from "@/lib/seo";
import { applyMetaOverride } from "@/lib/meta";
import { getPageDoc } from "@/lib/content";
import {
  OfficialPageDocView,
  type OfficialPageDoc,
} from "@/components/site/pages/page-doc";

/** Server mode (SiteControl, 2026-12-03): renders per request so the
    footer/contact settings follow the admin panel live. Work log 90
    (audit P8): the copy rides page:about — hidden means 404. */
export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return applyMetaOverride("/about", finalizeMetadata({
  title: "About Us — Design-Led Software Company in Bangladesh",
  alternates: { canonical: "/about" },
  description:
    "Meet Intactic — a design-led software development company working from Dhaka, Bangladesh and Singapore. One in-house team across strategy, UI/UX design, web & mobile engineering and AI, for clients in Bangladesh and worldwide.",
  }));
}

/** About us — only facts the site already states; nothing invented. */
export default async function AboutPage() {
  const doc = (await getPageDoc("about")) as OfficialPageDoc | null;
  if (!doc) notFound();
  return <OfficialPageDocView doc={doc} />;
}
