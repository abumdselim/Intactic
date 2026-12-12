import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { finalizeMetadata } from "@/lib/seo";
import { applyMetaOverride } from "@/lib/meta";
import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";
import { ContactForm } from "@/components/site/contact/contact-form";
import { AvailabilityWorldwide } from "@/components/site/contact/availability";
import { Eyebrow } from "@/components/site/official/page-shell";
import { getSettings, getPageDoc, SETTINGS_DEFAULTS } from "@/lib/content";
import { RichParagraph } from "@/components/site/pages/page-doc";
import type { ContactPageDoc } from "@/components/site/pages/contact-data";

/** Server mode (SiteControl, 2026-12-03): renders per request so the
    footer/contact settings follow the admin panel live. Work log 90
    (audit P8): the page COPY rides page:contact — hidden means 404 —
    while the form and the direct lines stay Settings-driven. */
export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return applyMetaOverride("/contact", finalizeMetadata({
  title: "Contact — Start a project",
  alternates: { canonical: "/contact" },
  description:
    "Talk to Intactic about design, engineering and scaling your product. One team across time zones — reachable 10:00 AM to 12:00 AM GMT+6, every day.",
  }));
}

export default async function ContactPage() {
  // SiteControl (2026-12-03): direct lines are admin-editable settings —
  // they hit this page on the very next request after a save.
  const settings = { ...SETTINGS_DEFAULTS, ...(await getSettings()) };
  const doc = (await getPageDoc("contact")) as ContactPageDoc | null;
  if (!doc) notFound();

  return (
    <div className="flex min-h-screen flex-col bg-[#d9eaf3] text-ink">
      <Header />
      <main className="flex-1">
        {/* page hero */}
        <section className="relative overflow-hidden" data-header-theme="light">
          {/* soft amber bloom echoing the footer watermark */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[80vw] -translate-x-1/2 opacity-25 blur-3xl"
            style={{
              background:
                "radial-gradient(closest-side, rgba(245,165,36,0.35), rgba(217,234,243,0))",
            }}
          />
          <div className="relative mx-auto max-w-[1200px] px-5 pb-10 pt-32 md:px-10 md:pb-14 md:pt-44">
            <Eyebrow>{doc.eyebrow}</Eyebrow>
            <h1 className="font-heading mt-4 max-w-[20ch] text-[2.6rem] font-bold leading-[1.05] tracking-tight text-ink sm:text-6xl md:text-7xl">
              {doc.title}{" "}
              <span className="font-accent text-navy">{doc.accent}</span>
            </h1>
            <p className="mt-5 max-w-[58ch] leading-relaxed text-ink/65 md:text-lg">
              {doc.intro}
            </p>
          </div>
        </section>

        {/* inquiry form + direct lines */}
        <section className="relative mx-auto max-w-[1200px] px-5 pb-20 md:px-10">
          <div className="grid gap-8 md:grid-cols-[1.55fr_1fr]">
            <ContactForm />

            <aside className="flex flex-col gap-4">
              <Eyebrow>Direct lines</Eyebrow>

              <a
                href={`mailto:${settings.email}`}
                className="group rounded-2xl border border-navy/10 bg-white/70 p-5 shadow-[0_18px_50px_-30px_rgba(12,22,44,0.18)] transition-colors duration-200 hover:border-orange-brand/50"
              >
                <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-ink/60">
                  Email
                </p>
                <p className="font-heading mt-2 break-all text-[15px] font-medium text-ink transition-colors group-hover:text-orange-brand">
                  {settings.email}
                </p>
              </a>

              <div className="rounded-2xl border border-navy/10 bg-white/70 p-5 shadow-[0_18px_50px_-30px_rgba(12,22,44,0.18)]">
                <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-ink/60">
                  Call
                </p>
                <div className="mt-2 flex flex-col gap-1">
                  <a
                    href={settings.phonePrimaryHref}
                    className="tabular-clock text-[15px] font-medium text-ink transition-colors hover:text-orange-brand"
                  >
                    {settings.phonePrimary}
                  </a>
                  <a
                    href={settings.phoneSecondaryHref}
                    className="tabular-clock text-[15px] font-medium text-ink transition-colors hover:text-orange-brand"
                  >
                    {settings.phoneSecondary}
                  </a>
                </div>
              </div>

              <div className="rounded-2xl border border-navy/10 bg-white/70 p-5 shadow-[0_18px_50px_-30px_rgba(12,22,44,0.18)]">
                <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-ink/60">
                  Working hours
                </p>
                <p className="tabular-clock mt-2 text-[15px] font-medium text-ink">
                  {doc.workingHours}{" "}
                  <span className="text-sm text-ink/60">{doc.workingHoursNote}</span>
                </p>
                <p className="mt-1 text-xs leading-relaxed text-ink/60">
                  {settings.locations} · Remote-first, working across time
                  zones.
                </p>
              </div>

              <div className="mt-1 text-xs leading-relaxed text-ink/60">
                <RichParagraph text={doc.replyNote} />
              </div>
            </aside>
          </div>
        </section>

        {/* worldwide availability — live, per-city windows */}
        <AvailabilityWorldwide />

        {/* closing band */}
        <section className="mx-auto max-w-[1200px] px-5 pb-24 md:px-10">
          <div className="relative overflow-hidden rounded-3xl border border-navy/10 bg-white/70 px-6 py-10 text-center shadow-[0_18px_50px_-30px_rgba(12,22,44,0.18)] md:py-14">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 left-1/2 h-56 w-[70%] -translate-x-1/2 opacity-40 blur-3xl"
              style={{
                background:
                  "radial-gradient(closest-side, rgba(245,165,36,0.4), rgba(217,234,243,0))",
              }}
            />
            <h2 className="font-heading relative text-3xl font-bold tracking-tight text-ink md:text-5xl">
              {doc.closing.title}{" "}
              <span className="font-accent text-navy">{doc.closing.accent}</span>
            </h2>
            <p className="relative mx-auto mt-4 max-w-[52ch] leading-relaxed text-ink/65">
              {doc.closing.body}
            </p>
            <a
              href={`mailto:${settings.email}?subject=${encodeURIComponent("Project inquiry")}`}
              className="relative mt-7 inline-flex items-center gap-2.5 rounded-full bg-orange-brand px-8 py-4 text-[16px] font-bold text-black transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98]"
            >
              {doc.closing.ctaPrefix} {settings.email}
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
