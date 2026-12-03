import type { Metadata } from "next";
import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";
import { ContactForm } from "@/components/site/contact/contact-form";
import { AvailabilityWorldwide } from "@/components/site/contact/availability";
import { CONTACT } from "@/components/site/header/nav-data";

export const metadata: Metadata = {
  title: "Contact — Intactic | Start a project",
  description:
    "Talk to Intactic about design, engineering and scaling your product. One team across time zones — reachable 10:00 AM to 12:00 AM GMT+6, every day.",
};

/**
 * Contact page (client request, 2026-12-03) — musemind-inspired structure
 * in our brand language, WITHOUT the co-founder quote and WITHOUT their
 * office-card branch layout. Instead: the inquiry form, direct lines,
 * and a live worldwide availability board computed per city timezone.
 * The header pill is pinned on this page (never hides on scroll).
 */
export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col bg-navy-deep">
      <Header />
      <main className="flex-1">
        {/* page hero */}
        <section className="relative overflow-hidden" data-header-theme="dark">
          {/* soft amber bloom echoing the footer watermark */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[80vw] -translate-x-1/2 opacity-30 blur-3xl"
            style={{
              background:
                "radial-gradient(closest-side, rgba(245,165,36,0.35), rgba(12,22,44,0))",
            }}
          />
          <div className="relative mx-auto max-w-[1200px] px-5 pb-10 pt-32 md:px-10 md:pb-14 md:pt-44">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-amber-brand">
              Contact
            </p>
            <h1 className="font-heading mt-4 max-w-[20ch] text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-5xl md:text-7xl">
              Let&apos;s start the{" "}
              <span className="font-accent text-white/95">conversation.</span>
            </h1>
            <p className="mt-5 max-w-[58ch] leading-relaxed text-white/75 md:text-lg">
              Tell us where your business is headed — we&apos;ll bring the
              design and engineering to get it there. One form, one email or
              one call: every path reaches the same senior team.
            </p>
          </div>
        </section>

        {/* inquiry form + direct lines */}
        <section className="relative mx-auto max-w-[1200px] px-5 pb-20 md:px-10">
          <div className="grid gap-8 lg:grid-cols-[1.55fr_1fr]">
            <ContactForm />

            <aside className="flex flex-col gap-4">
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-white/60">
                Direct lines
              </p>

              <a
                href={`mailto:${CONTACT.email}`}
                className="group rounded-2xl border border-white/12 bg-white/[0.04] p-5 transition-colors duration-200 hover:border-amber-brand/40"
              >
                <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-white/60">
                  Email
                </p>
                <p className="font-heading mt-2 break-all text-xl font-medium text-white transition-colors group-hover:text-amber-brand sm:text-2xl">
                  {CONTACT.email}
                </p>
              </a>

              <div className="rounded-2xl border border-white/12 bg-white/[0.04] p-5">
                <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-white/60">
                  Call
                </p>
                <div className="mt-2 flex flex-col gap-1">
                  <a
                    href={CONTACT.phonePrimaryHref}
                    className="tabular-clock text-lg font-medium text-white transition-colors hover:text-amber-brand"
                  >
                    {CONTACT.phonePrimary}
                  </a>
                  <a
                    href={CONTACT.phoneSecondaryHref}
                    className="tabular-clock text-lg font-medium text-white transition-colors hover:text-amber-brand"
                  >
                    {CONTACT.phoneSecondary}
                  </a>
                </div>
              </div>

              <div className="rounded-2xl border border-white/12 bg-white/[0.04] p-5">
                <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-white/60">
                  Working hours
                </p>
                <p className="tabular-clock mt-2 text-lg font-medium text-white">
                  10:00 AM – 12:00 AM{" "}
                  <span className="text-sm text-white/60">GMT+6, daily</span>
                </p>
                <p className="mt-1 text-xs leading-relaxed text-white/60">
                  {CONTACT.locations} · Remote-first, working across time
                  zones.
                </p>
              </div>

              <p className="mt-1 text-xs leading-relaxed text-white/55">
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
          <div className="relative overflow-hidden rounded-3xl border border-white/12 bg-white/[0.04] px-6 py-10 text-center md:py-14">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 left-1/2 h-56 w-[70%] -translate-x-1/2 opacity-40 blur-3xl"
              style={{
                background:
                  "radial-gradient(closest-side, rgba(245,165,36,0.4), rgba(7,15,32,0))",
              }}
            />
            <h2 className="font-heading relative text-3xl font-semibold tracking-tight text-white md:text-5xl">
              Ready when{" "}
              <span className="font-accent text-white/95">you are.</span>
            </h2>
            <p className="relative mx-auto mt-4 max-w-[52ch] leading-relaxed text-white/75">
              Book no slots, fill no funnels — a single email starts the
              project conversation.
            </p>
            <a
              href={`mailto:${CONTACT.email}?subject=${encodeURIComponent("Project inquiry")}`}
              className="bg-gradient-brand relative mt-7 inline-flex items-center gap-2.5 rounded-full px-8 py-4 text-sm font-semibold text-white transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98]"
            >
              Write to {CONTACT.email}
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
