import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { SmoothScroll } from "@/components/site/smooth-scroll";
import { CookieNotice } from "@/components/site/cookie-notice";

/** ────────────────────────────────────────────────────────────────────────
 * TYPOGRAPHY — Plus Jakarta Sans is THE one and only type family of the
 * entire site (client directive, 2026-12-03: “সর্বত্র Plus Jakarta Sans”).
 *
 * HOW it is loaded (corporate best practice — do not change without
 * reading FONT_SYSTEM.md at the repo root):
 *   • ONE variable-font instance (wght 200–800) — a single self-hosted
 *     woff2 served from our own origin (next/font downloads and inlines
 *     it at build time: NO runtime request to Google, ever — which is
 *     also why the Cookies page can honestly say “no third-party font
 *     requests”).
 *   • `--font-pjs` is the raw family var next/font writes on <html>;
 *     the semantic tokens (--font-sans / --font-body / --font-heading)
 *     all resolve to it in globals.css @theme.
 *   • latin subset only (the site is English), `display: swap`,
 *     auto-adjusted metric-compatible fallback → zero layout shift.
 *   • The weight ladder (400 / 500 / 600 / 700 / 800) is documented in
 *     FONT_SYSTEM.md and is ENFORCED — never load extra families.
 * ──────────────────────────────────────────────────────────────────────── */
const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-pjs",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Intactic — Software Design & Development Company",
  description:
    "Intactic is a design-led software company. We design, engineer and scale digital products, SaaS platforms and custom software for ambitious teams.",
  keywords: [
    "Intactic",
    "software company",
    "product design",
    "web development",
    "SaaS",
    "custom software",
  ],
  openGraph: {
    title: "Intactic — Software Design & Development Company",
    description:
      "Design-led software company. We craft, engineer and scale digital products end to end.",
    siteName: "Intactic",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${plusJakartaSans.variable} font-body antialiased`}>
        {children}
        <SmoothScroll />
        <Toaster />
        <CookieNotice />
      </body>
    </html>
  );
}
