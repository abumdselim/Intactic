import Link from "next/link";
import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";
import { TrailArrow } from "@/components/site/icons";

/**
 * 404 — page not found (client request, 2026-12-08: "একটা প্রফেশনাল
 * মানের ৪০৪ পেজ বানাতে হবে আমাদের সাইটের ডিজাইন ফিলোসফি অনুযায়ী").
 *
 * The house philosophy, applied:
 *   • ONE navy-deep canvas with the mirrored brand blooms (the home /
 *     industry / product-hero atmosphere) and the noise overlay.
 *   • The house headline recipe — a sentence that ends in the brand
 *     orange — over a quiet eyebrow with the orange dash.
 *   • The house ghost-numeral motif (the portfolio slots' oversized
 *     "01" ghosts) carries the 404 itself as a huge white ghost behind
 *     the copy — the error is texture, not the message.
 *   • Real ways out: the orange pill home, the ghost contact pill, and
 *     the Explore-more chips row (the Ainangon CTA pattern) pointing at
 *     the pages a lost visitor is most plausibly hunting.
 *   • Next.js renders this for every unmatched route; with the static
 *     export it ships as 404.html and the Workers host serves it with
 *     the 404 status.
 */

const DESTINATIONS = [
  { label: "Products", href: "/products" },
  { label: "Ainangon — Legal AI", href: "/products/ainangon" },
  { label: "Shamlai — AI shop management", href: "/products/shamlai" },
  { label: "Industries", href: "/#industries" },
  { label: "Contact", href: "/contact" },
];

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-navy-deep">
      <Header />
      <main className="flex-1">
        <section
          data-header-theme="dark"
          className="relative flex min-h-[calc(100svh-96px)] items-center overflow-hidden bg-navy-deep text-white"
        >
          {/* brand blooms — mirrored from the home/industry heroes */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-56 right-[-10%] h-[34rem] w-[70vw] rounded-full opacity-25 blur-3xl"
            style={{
              background:
                "radial-gradient(closest-side, rgba(255,122,41,0.32), rgba(7,15,32,0))",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[-24%] left-[-10%] h-[26rem] w-[50vw] rounded-full opacity-30 blur-3xl"
            style={{
              background:
                "radial-gradient(closest-side, rgba(27,58,128,0.55), rgba(7,15,32,0))",
            }}
          />

          {/* the house ghost numeral — 404 as texture behind the copy */}
          <span
            aria-hidden="true"
            className="font-heading pointer-events-none absolute -top-6 left-1/2 -translate-x-1/2 select-none text-[clamp(14rem,42vw,32rem)] font-bold leading-none tracking-tight text-white/[0.045]"
          >
            404
          </span>

          <div className="noise-overlay" />

          <div className="relative mx-auto w-full max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
            <div className="max-w-[720px]">
              <p className="flex items-center gap-2.5 text-[11px] font-medium uppercase tracking-[0.22em] text-white/60">
                <span className="bg-orange-brand h-px w-4 shrink-0" aria-hidden="true" />
                Error 404 · Page not found
              </p>
              <h1 className="font-heading mt-4 text-[2.7rem] font-bold leading-[1.05] tracking-tight sm:text-6xl md:text-[4.2rem]">
                This page isn&rsquo;t{" "}
                <span className="text-orange-brand">on the map.</span>
              </h1>
              <p className="mt-6 max-w-[52ch] leading-relaxed text-white/70 md:text-lg">
                The link may be old, mistyped, or the page has moved.
                Everything that matters is one click away.
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  href="/"
                  className="bg-orange-brand inline-flex w-fit items-center justify-center gap-3 rounded-full px-8 py-4 text-[17px] font-bold text-black transition-transform duration-200 hover:scale-[1.03]"
                >
                  <TrailArrow className="h-3 w-[24px]" />
                  Back to home
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex w-fit items-center justify-center gap-2.5 rounded-full border border-white/20 px-7 py-3.5 text-[15px] font-semibold text-white transition-colors duration-200 hover:border-white/50 hover:bg-white/[0.04]"
                >
                  Talk to the team
                </Link>
              </div>
            </div>

            <div className="mt-16 md:mt-20">
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-white/45">
                Popular destinations
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                {DESTINATIONS.map((r) => (
                  <Link
                    key={r.label}
                    href={r.href}
                    className="group inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-5 py-2.5 transition-all duration-200 hover:border-white/30 hover:bg-white/[0.07]"
                  >
                    <span className="text-sm font-medium text-white/80 transition-colors duration-200 group-hover:text-white">
                      {r.label}
                    </span>
                    <TrailArrow className="h-2.5 w-[16px] text-white/50 transition-colors duration-200 group-hover:text-white" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
