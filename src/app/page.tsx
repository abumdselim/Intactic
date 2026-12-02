import { Header } from "@/components/site/header";
import { Hero } from "@/components/site/hero";
import { Capabilities } from "@/components/site/capabilities";
import { Footer } from "@/components/site/footer";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-navy-deep">
      <Header />
      <main className="flex-1">
        <Hero />
        <Capabilities />
      </main>
      <Footer />
    </div>
  );
}
