import type { Metadata } from "next";
import { finalizeMetadata } from "@/lib/seo";
import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";
import { ContactForm } from "@/components/site/contact/contact-form";
import { AvailabilityWorldwide } from "@/components/site/contact/availability";
import { Eyebrow } from "@/components/site/official/page-shell";
import { getSettings } from "@/lib/content";
import { SETTINGS_DEFAULTS } from "@/lib/content";

/** Server mode (SiteControl, 2026-12-03): renders per request so the
    footer/contact settings follow the admin panel live. */
export const dynamic = "force-dynamic";

export const metadata: Metadata = finalizeMetadata({
  title: "Contact — Start a project",
  alternates: { canonical: "/contact" },
  description:
    "Talk to Intactic about design, engineering and scaling your product. One team across time zones — reachable 10:00 AM to 12:00 AM GMT+6, every day.",
});

/** Light link on the #d9eaf3 canvas — navy + underline, brand-orange hover
    decoration (orange TEXT measures low contrast on this surface, so it is
    decoration-only). */
const lightLink =
  "text-navy underline decoration-navy/30 underline-offset-[3px] transition-colors hover:decoration-orange-brand";

/**
 * Contact page (client request, 2026-12-03) — brand-inspired structure
 * in our brand language, WITHOUT the co-founder quote and WITHOUT their
 * office-card branch layout. Instead: the inquiry form, direct lines,
 * and a live worldwide availability board computed per city timezone.
 * 2026-12-03 (client request): the canvas is the light brand surface
 * #d9eaf3 and the header pill is the SCROLLED ink pill, pinned and frozen
 * from first paint (no header functionality on this page).
 */
export default async function ContactPage() {
  // SiteControl (2026-12-03): direct lines are admin-editable settings —
  // they hit this page on the very next request after a save.
  const settings = { ...SETTINGS_DEFAULTS, ...(await getSettings()) };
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
            <Eyebrow>Contact</Eyebrow>
            {/* Client request (2026-12-03): BOLD (700) + BIGGER, same unified
                ramp as every official page. */}
            <h1 className="font-heading mt-4 max-w-[20ch] text-[2.6rem] font-bold leading-[1.05] tracking-tight text-ink sm:text-6xl md:text-7xl">
              Let&apos;s start the{" "}
              <span className="font-accent text-navy">conversation.</span>
            </h1>
            <p className="mt-5 max-w-[58ch] leading-relaxed text-ink/65 md:text-lg">
              Tell us where your business is headed — we&apos;ll bring the
              design and engineering to get it there. One form, one email or
              one call: every path reaches the same senior team.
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
                {/* Client request (2026-12-03): links are REGULAR size (15px) —
                    mirrors the footer contact values exactly. */}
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
                  10:00 AM – 12:00 AM{" "}
                  <span className="text-sm text-ink/60">GMT+6, daily</span>
                </p>
                <p className="mt-1 text-xs leading-relaxed text-ink/60">
                  {settings.locations} · Remote-first, working across time
                  zones.
                </p>
              </div>

              <p className="mt-1 text-xs leading-relaxed text-ink/60">
                We reply to every inquiry — the more context you share, the
                sharper our first response.
              </p>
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
              Ready when{" "}
              <span className="font-accent text-navy">you are.</span>
            </h2>
            <p className="relative mx-auto mt-4 max-w-[52ch] leading-relaxed text-ink/65">
              Book no slots, fill no funnels — a single email starts the
              project conversation.
            </p>
            {/* Client request (2026-12-08): CTA = the ONE brand orange,
                SOLID (no gradient), bigger bright-black bold label for
                maximum contrast on the light canvas. */}
            <a
              href={`mailto:${settings.email}?subject=${encodeURIComponent("Project inquiry")}`}
              className="relative mt-7 inline-flex items-center gap-2.5 rounded-full bg-orange-brand px-8 py-4 text-[16px] font-bold text-black transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98]"
            >
              Write to {settings.email}
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
