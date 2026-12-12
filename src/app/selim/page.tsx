import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { finalizeMetadata } from "@/lib/seo";
import { applyMetaOverride } from "@/lib/meta";
import { OfficialPage, OfficialSection } from "@/components/site/official/page-shell";
import { getPageDoc } from "@/lib/content";
import { RichParagraph } from "@/components/site/pages/page-doc";
import { SELIM_PAGE_DOC, type SelimPageDoc } from "@/components/site/pages/selim-data";

/** Server mode (SiteControl, 2026-12-03): renders per request so the
    footer/contact settings follow the admin panel live. Work log 90
    (audit P8): the copy rides page:selim — hidden means 404. The
    portrait block, Person JSON-LD and closing band stay code-owned. */
export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return applyMetaOverride("/selim", finalizeMetadata({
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
  }));
}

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

export default async function SelimPage() {
  const doc = (await getPageDoc("selim")) as SelimPageDoc | null;
  if (!doc) notFound();
  const d = { ...SELIM_PAGE_DOC, ...doc }; // new optional fields keep defaults

  return (
    <OfficialPage
      eyebrow={d.eyebrow}
      title={d.title}
      accent={d.accent}
      intro={d.intro}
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
              {d.portraitCaption}
            </figcaption>
          </div>
        </figure>

        <div className="flex flex-col gap-3.5 text-[15px] leading-relaxed text-ink/70 md:pt-3">
          <h2 className="font-heading text-2xl font-semibold tracking-tight text-ink md:text-3xl">
            The founder
          </h2>
          {d.story.map((p, i) => (
            <RichParagraph key={i} text={p} />
          ))}
        </div>
      </section>

      {/* the doc's OfficialSections (What he leads / How he works) */}
      {d.sections.map((s) => (
        <OfficialSection key={s.title} title={s.title}>
          {s.paragraphs?.map((p, i) => (
            <RichParagraph key={i} text={p} />
          ))}
          {s.stats && (
            <div className="mt-3 grid grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-4">
              {s.stats.map((st) => (
                <div key={st.label} className="flex flex-col gap-2">
                  <span className="font-heading text-3xl font-bold tracking-tight text-ink tabular-nums">
                    {st.value}
                  </span>
                  <span className="bg-orange-brand h-px w-4" aria-hidden="true" />
                  <span className="text-sm text-ink/60">{st.label}</span>
                </div>
              ))}
            </div>
          )}
          {s.list && (
            <ul className="flex flex-col gap-2.5">
              {s.list.map((p) => (
                <li key={p.label} className="flex items-start gap-3">
                  <span className="bg-orange-brand mt-2.5 h-px w-4 shrink-0" aria-hidden="true" />
                  <span>
                    <span className="font-medium text-ink">{p.label}</span>
                    <span className="block text-sm text-ink/60">{p.tagline}</span>
                  </span>
                </li>
              ))}
            </ul>
          )}
        </OfficialSection>
      ))}

      {/* closing band — the contact page's approved closing language */}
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
          {d.closing.title}{" "}
          <span className="font-accent text-navy">{d.closing.accent}</span>
        </h2>
        <p className="relative mx-auto mt-4 max-w-[52ch] leading-relaxed text-ink/65">
          {d.closing.body}
        </p>
        <a
          href="/contact"
          className="relative mt-7 inline-flex items-center gap-2.5 rounded-full bg-orange-brand px-8 py-4 text-[16px] font-bold text-black transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98]"
        >
          {d.closing.cta}
        </a>
      </section>
    </OfficialPage>
  );
}
