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
    (audit P8): the copy rides page:cookies — hidden means 404. */
export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return applyMetaOverride("/cookies", finalizeMetadata({
  title: "Cookies Policy",
  alternates: { canonical: "/cookies" },
  description:
    "Everything intactic.net stores in your browser: one local-storage preference, no trackers — the full list, in plain language.",
  }));
}

/** Cookies Policy — the honest, complete storage list. */
export default async function CookiesPage() {
  const doc = (await getPageDoc("cookies")) as OfficialPageDoc | null;
  if (!doc) notFound();
  return <OfficialPageDocView doc={doc} />;
}
