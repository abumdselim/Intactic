import type { ReactNode } from "react";
import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";

/**
 * Shared shell for the official pages (/about, /privacy, /cookies, /terms):
 * LIGHT #d9eaf3 canvas (client request, 2026-12-03 — same surface as the
 * Capabilities section), soft brand-orange bloom under the title, consistent type
 * ramp, and the pinned header + footer. The header pill is the SCROLLED
 * pill — ink, white contents — born at first paint and FROZEN (no free
 * state, no hide/show, no inversion; handled by both header views via the
 * `pinned` prop).
 */
export function OfficialPage({
  eyebrow,
  title,
  accent,
  intro,
  children,
}: {
  eyebrow: string;
  title: string;
  accent: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-[#d9eaf3] text-ink">
      <Header />
      <main className="flex-1">
        <section className="relative overflow-hidden" data-header-theme="light">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-44 left-1/2 h-96 w-[80vw] -translate-x-1/2 opacity-25 blur-3xl"
            style={{
              background:
                "radial-gradient(closest-side, rgba(245,165,36,0.35), rgba(217,234,243,0))",
            }}
          />
          <div className="relative mx-auto max-w-[1000px] px-5 pb-8 pt-32 md:px-10 md:pt-44">
            <Eyebrow>{eyebrow}</Eyebrow>
            {/* Client request (2026-12-03): official-page H1s are BOLD (700)
                and BIGGER — unified ramp, same on every official page. */}
            <h1 className="font-heading mt-4 max-w-[22ch] text-[2.6rem] font-bold leading-[1.05] tracking-tight text-ink sm:text-6xl md:text-7xl">
              {title}{" "}
              <span className="font-accent text-navy">{accent}</span>
            </h1>
            <p className="mt-5 max-w-[62ch] leading-relaxed text-ink/65 md:text-lg">
              {intro}
            </p>
          </div>
        </section>

        <section className="relative mx-auto max-w-[1000px] px-5 pb-24 md:px-10">
          <div className="flex flex-col gap-10">{children}</div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

/**
 * Section kicker on the LIGHT pages — navy text + gradient hairline dash
 * (the footer ColumnHeading pattern, client-approved language). Amber text
 * alone measures only 1.66:1 on #d9eaf3, so the brand warmth is carried by
 * the hairline and hover states instead.
 */
export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="flex items-center gap-2.5 text-[11px] font-medium uppercase tracking-[0.22em] text-navy">
      <span className="bg-orange-brand h-px w-4 shrink-0" aria-hidden="true" />
      {children}
    </p>
  );
}

/** One titled block inside an official page. Section titles are
 *  semibold + a step bigger (client request, 2026-12-03). */
export function OfficialSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-navy/10 bg-white/70 p-6 shadow-[0_18px_50px_-30px_rgba(12,22,44,0.18)] md:p-8">
      <h2 className="font-heading text-2xl font-semibold tracking-tight text-ink md:text-3xl">
        {title}
      </h2>
      <div className="mt-4 flex flex-col gap-3 text-[15px] leading-relaxed text-ink/70">
        {children}
      </div>
    </div>
  );
}
