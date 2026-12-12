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
    (audit P8): the copy rides page:privacy — hidden means 404. */
export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return applyMetaOverride("/privacy", finalizeMetadata({
  title: "Privacy Policy",
  alternates: { canonical: "/privacy" },
  description:
    "How Intactic handles the data you share through this website: the contact form, the cookie preference, and the principles we hold ourselves to.",
  }));
}

/** Privacy Policy — describes exactly what this site actually does. */
export default async function PrivacyPage() {
  const doc = (await getPageDoc("privacy")) as OfficialPageDoc | null;
  if (!doc) notFound();
  return <OfficialPageDocView doc={doc} />;
}
