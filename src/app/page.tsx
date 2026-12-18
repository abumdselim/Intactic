import type { Metadata } from "next";
import { finalizeMetadata } from "@/lib/seo";
import { applyMetaOverride } from "@/lib/meta";

/**
 * Homepage SEO override hook (audit P11, work log 92): with NO saved
 * override this returns {} so the root layout's calibrated default
 * metadata (title/OG/twitter, layout.tsx) is inherited UNTOUCHED —
 * an empty page-level object must not blank the default title. When
 * /admin/seo has a saved override, applyMetaOverride builds the full
 * finalized set from the layout's home defaults + the override.
 */
export async function generateMetadata(): Promise<Metadata> {
  const overrides = (await import("@/lib/meta")).getMetaOverrides;
  if (!Object.keys(await overrides()).includes("/")) return {};
  return applyMetaOverride(
    "/",
    finalizeMetadata({
      title: {
        absolute: "Intactic | Intelligence for the Next Move",
      },
      description:
        "Intactic is a design-led software development company in Dhaka, Bangladesh. We design, engineer and scale custom software, SaaS platforms, mobile apps and AI products for startups and enterprises in Bangladesh and worldwide.",
      alternates: { canonical: "/" },
      openGraph: {
        type: "website",
        url: "/",
        title: "Intactic | Intelligence for the Next Move",
        description:
          "Intactic is a design-led software development company in Dhaka, Bangladesh — custom software, SaaS platforms, mobile apps and AI products, from first sketch to production and beyond.",
      },
    })
  );
}

import { Header } from "@/components/site/header";
import { Hero } from "@/components/site/hero";
import type { HeroSectionData } from "@/components/site/home/hero-data";
import { Capabilities } from "@/components/site/capabilities";
import type { CapabilitiesSectionData } from "@/components/site/home/capabilities-data";
import { Services } from "@/components/site/services";
import type { ServicesSectionData } from "@/components/site/home/services-data";
import { AIExcellence } from "@/components/site/ai-excellence";
import type { AiExcellenceSectionData } from "@/components/site/home/ai-excellence-data";
import { Industries } from "@/components/site/industries";
import { OurProcess } from "@/components/site/our-process";
import type { ProcessStepData } from "@/components/site/home/our-process-data";
import { FlagshipProducts } from "@/components/site/flagship-products";
import type { FlagshipItemData } from "@/components/site/home/flagship-products-data";
import { HomeCaseStudies } from "@/components/site/home-case-studies";
import type { CaseStoryData } from "@/components/site/home/home-case-studies-data";
import { WorkTogether } from "@/components/site/work-together";
import type { WorkTogetherSectionData } from "@/components/site/home/work-together-data";
import { FAQ } from "@/components/site/faq";
import type { FaqSectionData } from "@/components/site/home/faq-data";
import { Footer } from "@/components/site/footer";
import { getIndustries, getHomepageSection } from "@/lib/content";

/** Server mode (SiteControl, 2026-12-03): every render reads the runtime
    DB — admin saves are live here on the very next request, git-free.

    Work log 90 (audit P7): every section's content now rides the DB too
    (homepage:<section> docs) — and a section hidden in the admin
    (published=false) is SKIPPED entirely, so the admin controls both the
    copy and the visibility of each homepage section. */

export const dynamic = "force-dynamic";

export default async function Home() {
  const [industries, hero, capabilities, services, aiExcellence, ourProcess,
    flagship, homeCases, workTogether, faq] = await Promise.all([
    getIndustries(),
    getHomepageSection("hero"),
    getHomepageSection("capabilities"),
    getHomepageSection("services"),
    getHomepageSection("ai-excellence"),
    getHomepageSection("our-process"),
    getHomepageSection("flagship-products"),
    getHomepageSection("home-case-studies"),
    getHomepageSection("work-together"),
    getHomepageSection("faq"),
  ]);

  return (
    <div className="flex min-h-screen flex-col bg-navy-deep">
      <Header />
      <main className="flex-1">
        {hero ? <Hero data={hero as HeroSectionData} /> : null}
        {capabilities ? <Capabilities data={capabilities as CapabilitiesSectionData} /> : null}
        {services ? <Services data={services as ServicesSectionData} /> : null}
        {/* client request, 2026-12-08: the reference design replica sits directly
            ABOVE "Personalized for every industry." */}
        {aiExcellence ? <AIExcellence data={aiExcellence as AiExcellenceSectionData} /> : null}
        <Industries items={industries} />
        {/* client request, 2026-12-08: the reference design "Our Process" replica
            sits directly BELOW "Personalized for every industry." */}
        {ourProcess ? (
          <OurProcess data={ourProcess as { steps: ProcessStepData[] }} />
        ) : null}
        {/* client request, 2026-12-08: "Explore Our Flagship Products" —
            the flagship line (01 = Ainangon) sits BEFORE "How we work
            together." */}
        {flagship ? (
          <FlagshipProducts
            data={flagship as { products: FlagshipItemData[] }}
          />
        ) : null}
        {/* client request, 2026-12-08: the case-studies preview (the
            reference-site home block language) sits directly BEFORE
            "How we work together." */}
        {homeCases ? (
          <HomeCaseStudies data={homeCases as { cases: CaseStoryData[] }} />
        ) : null}
        {workTogether ? <WorkTogether data={workTogether as WorkTogetherSectionData} /> : null}
        {faq ? <FAQ data={faq as FaqSectionData} /> : null}
      </main>
      <Footer />
    </div>
  );
}
