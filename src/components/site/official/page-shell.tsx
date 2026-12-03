import type { ReactNode } from "react";
import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";

/**
 * Shared shell for the official pages (/about, /privacy, /terms): navy
 * canvas, soft amber bloom under the title, consistent type ramp, and
 * the pinned header + footer. The header pill never hides on these
 * routes (client request, 2026-12-03 — handled by Header via pathname).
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
    <div className="flex min-h-screen flex-col bg-navy-deep">
      <Header />
      <main className="flex-1">
        <section className="relative overflow-hidden" data-header-theme="dark">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-44 left-1/2 h-96 w-[80vw] -translate-x-1/2 opacity-25 blur-3xl"
            style={{
              background:
                "radial-gradient(closest-side, rgba(245,165,36,0.35), rgba(12,22,44,0))",
            }}
          />
          <div className="relative mx-auto max-w-[1000px] px-5 pb-8 pt-32 md:px-10 md:pt-44">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-amber-brand">
              {eyebrow}
            </p>
            <h1 className="font-heading mt-4 max-w-[22ch] text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl">
              {title}{" "}
              <span className="font-accent text-white/95">{accent}</span>
            </h1>
            <p className="mt-5 max-w-[62ch] leading-relaxed text-white/75 md:text-lg">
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

/** One titled block inside an official page. */
export function OfficialSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-white/12 bg-white/[0.03] p-6 md:p-8">
      <h2 className="font-heading text-xl font-medium tracking-tight text-white md:text-2xl">
        {title}
      </h2>
      <div className="mt-4 flex flex-col gap-3 text-[15px] leading-relaxed text-white/80">
        {children}
      </div>
    </div>
  );
}
