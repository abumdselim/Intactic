import type { Metadata } from "next";
import { finalizeMetadata } from "@/lib/seo";
import {
  OfficialPage,
  OfficialSection,
} from "@/components/site/official/page-shell";

/** Server mode (SiteControl, 2026-12-03): renders per request so the
    footer/contact settings follow the admin panel live. */
export const dynamic = "force-dynamic";

/**
 * The founder page — Abu Md. Selim (client request, 2026-12-08:
 * "Create a page intactic.net/selim — this is the page for its Founder
 * ABU MD. SELIM, the visionary lead behind the Intactic team. Added one
 * of his picture also here").
 *
 * Design: the official-page system verbatim (light #d9eaf3 canvas,
 * pinned ink pill via header/index.tsx `pinned`, OfficialPage shell,
 * card sections) so /selim reads as a sibling of /about and /contact.
 * The portrait section is the ONE signature element; everything else
 * stays quiet. Copy follows §2.1.3 (honest data only): it reuses the
 * facts the site already states — 04 live products, 98% client return,
 * 05 industries, 100% in-house, Shamlai live — and invents nothing
 * about the founder (no years, no history, no fabricated quotes).
 */
export const metadata: Metadata = finalizeMetadata({
  title: { absolute: "Abu Md. Selim — Founder of Intactic" },
  alternates: { canonical: "/selim" },
  description:
    "Abu Md. Selim is the founder of Intactic and the visionary lead behind the Intactic team — one accountable roof over strategy, design, engineering and AI, from first sketch to production and beyond.",
  openGraph: {
    type: "profile",
    url: "/selim",
    title: "Abu Md. Selim — Founder of Intactic",
    description:
      "The visionary lead behind the Intactic team — one accountable roof over strategy, design, engineering and AI, from first sketch to production and beyond.",
    images: [
      {
        url: "/images/team/selim-portrait-og.png",
        width: 1200,
        height: 630,
        alt: "Abu Md. Selim — Founder of Intactic",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Abu Md. Selim — Founder of Intactic",
    description:
      "The visionary lead behind the Intactic team — one accountable roof over strategy, design, engineering and AI.",
    images: ["/images/team/selim-portrait-og.png"],
  },
});

/** JSON-LD — the Person node behind the page, wired to the Organization
    declared in layout.tsx. Only verifiable facts. */
const founderJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Abu Md. Selim",
  jobTitle: "Founder",
  url: "https://intactic.net/selim",
  image: "https://intactic.net/images/team/selim-portrait-og.png",
  worksFor: { "@id": "https://intactic.net/#organization" },
};

/** "What he leads" — the REAL approved facts (§2.1.3), same numbers the
    Capabilities section shows on the home page. No invented metrics. */
const STATS = [
  { value: "04", label: "Live products" },
  { value: "98%", label: "Clients return" },
  { value: "05", label: "Industries in focus" },
  { value: "100%", label: "In-house team" },
];

/** "How he works" — leadership principles stated in the site's existing
    voice (about-page language), qualitative only. */
const PRINCIPLES = [
  {
    title: "One roof, one team",
    body: "No agency-to-vendor relay — the people you meet on the first call stay in the work until the end.",
  },
  {
    title: "Design-led, engineering-grade",
    body: "Every product starts at the sketch and ships as production-grade software — calm, deliberate, built to last.",
  },
  {
    title: "Honest numbers",
    body: "The company is new and says so: no invented experience, no borrowed metrics — the evidence is what runs in production.",
  },
  {
    title: "Built, then operated",
    body: "Intactic doesn't just deliver; it runs what it builds. Every product in the portfolio is live and maintained in-house.",
  },
];

export default function SelimPage() {
  return (
    <OfficialPage
      eyebrow="The founder"
      title="Abu Md. Selim,"
      accent="the visionary lead."
      intro="Founder of Intactic. He leads the team that designs, engineers and operates everything the company puts its name on — one accountable roof over strategy, design, engineering and AI, from first sketch to production and beyond."
    >
      <script
        type="application/ld+json"
        // structured data — the Person behind this page (layout.tsx
        // carries the Organization node this references)
        dangerouslySetInnerHTML={{ __html: JSON.stringify(founderJsonLd) }}
      />

      {/* The signature element — the founder's portrait beside his story.
          Same card language as the official sections (white/70, navy/10
          hairline, deep soft shadow); stacks photo-first on phones. */}
      <section className="grid items-start gap-8 md:grid-cols-[0.8fr_1.2fr] md:gap-12">
        <figure className="m-0">
          <div className="rounded-2xl border border-navy/10 bg-white/70 p-3 shadow-[0_18px_50px_-30px_rgba(12,22,44,0.18)]">
            <img
              src="/images/team/selim-portrait.webp"
              alt="Portrait of Abu Md. Selim, founder of Intactic, in a navy blazer and white shirt against a neutral studio background."
              width={647}
              height={812}
              loading="lazy"
              decoding="async"
              draggable={false}
              className="w-full max-w-[420px] select-none rounded-xl border border-navy/10 object-cover"
            />
            <figcaption className="px-1 pb-1 pt-3 text-xs leading-relaxed text-ink/60">
              Abu Md. Selim — Founder, Intactic Group
            </figcaption>
          </div>
        </figure>

        <div className="flex flex-col gap-3.5 text-[15px] leading-relaxed text-ink/70 md:pt-3">
          <h2 className="font-heading text-2xl font-semibold tracking-tight text-ink md:text-3xl">
            The founder
          </h2>
          <p>
            Selim founded Intactic on a simple conviction: a business
            shouldn&apos;t need five vendors to ship one product. Strategy,
            design, engineering and AI sit under one accountable roof — the
            same senior team that sketches the first flow carries the work
            through the production release and the growth phase.
          </p>
          <p>
            Under his lead the company designs, builds and operates its own
            portfolio — four live products, headlined by{" "}
            <a
              href="/products/shamlai"
              className="text-navy underline decoration-navy/30 underline-offset-[3px] transition-colors hover:decoration-orange-brand"
            >
              Shamlai
            </a>
            , the AI shop-management flagship running real stores today —
            alongside client engagements in the industries Intactic knows
            best.
          </p>
          <p>
            The standard he holds the team to is one you can verify: real
            products in production, a 100% in-house team from first call to
            final release, and only numbers the company can stand behind —
            like the 98% of clients who return for the next build.
          </p>
        </div>
      </section>

      <OfficialSection title="What he leads">
        <p>
          He keeps the portfolio and the client work on one stack and one
          standard — nothing outsourced, nothing handed off. The current
          state of that standard:
        </p>
        <div className="mt-3 grid grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="flex flex-col gap-2">
              <span className="font-heading text-3xl font-bold tracking-tight text-ink tabular-nums">
                {s.value}
              </span>
              <span className="bg-orange-brand h-px w-4" aria-hidden="true" />
              <span className="text-sm text-ink/60">{s.label}</span>
            </div>
          ))}
        </div>
      </OfficialSection>

      <OfficialSection title="How he works">
        <ul className="flex flex-col gap-2.5">
          {PRINCIPLES.map((p) => (
            <li key={p.title} className="flex items-start gap-3">
              <span className="bg-orange-brand mt-2.5 h-px w-4 shrink-0" aria-hidden="true" />
              <span>
                <span className="font-medium text-ink">{p.title}</span>
                <span className="block text-sm text-ink/60">{p.body}</span>
              </span>
            </li>
          ))}
        </ul>
      </OfficialSection>

      {/* closing band — the contact page's approved closing language
          (rounded-3xl card, soft bloom, solid-orange pill) pointing at
          /contact, the one action of this page */}
      <section className="relative overflow-hidden rounded-3xl border border-navy/10 bg-white/70 px-6 py-10 text-center shadow-[0_18px_50px_-30px_rgba(12,22,44,0.18)] md:py-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-1/2 h-56 w-[70%] -translate-x-1/2 opacity-40 blur-3xl"
          style={{
            background:
              "radial-gradient(closest-side, rgba(245,165,36,0.4), rgba(217,234,243,0))",
          }}
        />
        <h2 className="font-heading relative text-3xl font-bold tracking-tight text-ink md:text-5xl">
          Meet the team he{" "}
          <span className="font-accent text-navy">leads.</span>
        </h2>
        <p className="relative mx-auto mt-4 max-w-[52ch] leading-relaxed text-ink/65">
          One form or one email is enough — it reaches the same senior team
          Selim leads, and it takes it from there.
        </p>
        <a
          href="/contact"
          className="relative mt-7 inline-flex items-center gap-2.5 rounded-full bg-orange-brand px-8 py-4 text-[16px] font-bold text-black transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98]"
        >
          Start a conversation
        </a>
      </section>
    </OfficialPage>
  );
}
