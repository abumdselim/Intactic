import { Header } from "@/components/site/header";
import { Hero } from "@/components/site/hero";
import { Capabilities } from "@/components/site/capabilities";
import { Industries } from "@/components/site/industries";
import { FAQ } from "@/components/site/faq";
import { Footer } from "@/components/site/footer";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-navy-deep">
      <Header />
      <main className="flex-1">
        <Hero />
        <Capabilities />
        <Industries />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}
