import { Header } from "@/components/site/header";
import { Hero } from "@/components/site/hero";
import { Capabilities } from "@/components/site/capabilities";
import { Services } from "@/components/site/services";
import { AIExcellence } from "@/components/site/ai-excellence";
import { Industries } from "@/components/site/industries";
import { OurProcess } from "@/components/site/our-process";
import { FlagshipProducts } from "@/components/site/flagship-products";
import { HomeCaseStudies } from "@/components/site/home-case-studies";
import { WorkTogether } from "@/components/site/work-together";
import { FAQ } from "@/components/site/faq";
import { Footer } from "@/components/site/footer";
import { getIndustries } from "@/lib/content";

/** Server mode (SiteControl, 2026-12-03): every render reads the runtime
    DB — admin saves are live here on the very next request, git-free. */
export const dynamic = "force-dynamic";

export default async function Home() {
  const industries = await getIndustries();

  return (
    <div className="flex min-h-screen flex-col bg-navy-deep">
      <Header />
      <main className="flex-1">
        <Hero />
        <Capabilities />
        <Services />
        {/* client request, 2026-12-08: the reference design replica sits directly
            ABOVE "Personalized for every industry." */}
        <AIExcellence />
        <Industries items={industries} />
        {/* client request, 2026-12-08: the reference design "Our Process" replica
            sits directly BELOW "Personalized for every industry." */}
        <OurProcess />
        {/* client request, 2026-12-08: "Explore Our Flagship Products" —
            the flagship line (01 = Ainangon) sits BEFORE "How we work
            together." */}
        <FlagshipProducts />
        {/* client request, 2026-12-08: the case-studies preview (the
            reference-site home block language) sits directly BEFORE
            "How we work together." */}
        <HomeCaseStudies />
        <WorkTogether />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}
