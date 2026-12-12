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
    (audit P8): the copy rides page:terms — hidden means 404. */
export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return applyMetaOverride("/terms", finalizeMetadata({
  title: "Terms & Conditions",
  alternates: { canonical: "/terms" },
  description:
    "The terms that govern the use of intactic.net and the basis on which Intactic Group takes on client work.",
  }));
}

/** Terms & Conditions — plain-language corporate terms. */
export default async function TermsPage() {
  const doc = (await getPageDoc("terms")) as OfficialPageDoc | null;
  if (!doc) notFound();
  return <OfficialPageDocView doc={doc} />;
}
