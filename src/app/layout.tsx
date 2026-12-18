import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Manrope } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { SmoothScroll } from "@/components/site/smooth-scroll";
import { CookieNotice } from "@/components/site/cookie-notice";
import { LogoIntroOverlay } from "@/components/site/logo-mark-animated";
import { SettingsProvider } from "@/components/site/settings-context";
import { INTRO_GATE_SCRIPT } from "@/lib/intro-gate";
import { getSettings } from "@/lib/content";
import { PARITY_SHIM } from "@/lib/parity-shim";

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
 *     (One sanctioned exception: --font-manrope below, scoped to the AI
 *     Excellence replica section by client directive, 2026-12-08.)
 * ──────────────────────────────────────────────────────────────────────── */
const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-pjs",
  subsets: ["latin"],
});

/** Manrope — SECTION-SCOPED exception (2026-12-08, client-directed
 *  exact replica of reference design's "AI-Driven Development
 *  Excellence" section): the reference section is set in Manrope, and
 *  the client ordered a verbatim ("হুবুহু") clone, so the AI Excellence
 *  section alone renders in Manrope via --font-manrope. Everything else
 *  on the site stays Plus Jakarta Sans per the standing client directive
 *  ("সর্বত্র Plus Jakarta Sans", FONT_SYSTEM.md). Same self-hosted
 *  next/font pipeline — no runtime Google request. Variable weight
 *  200–800 covers the replica's 200/500/700 ladder. */
const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

/**
 * ────────────────────────────────────────────────────────────────────────
 * SEO (client request, 2026-12-03: "title, description — everything SEO
 * optimized") — one complete, self-consistent metadata system:
 *   • metadataBase — every relative URL (OG images, canonical, sitemap)
 *     resolves against the production origin (the Cloudflare Pages domain
 *     of the deploy workflow)
 *   • title template — every page renders "<Page> | Intactic"; the home
 *     page (and any route without its own title) carries the client's
 *     MAIN TITLE: "Intactic | Intelligence for the Next Move"
 *   • openGraph + twitter — one shared 1200x630 branded banner
 *     (public/og-image.png — the brand lockup rebuilt from the traced
 *     vectors, 18 KB palette PNG; pages without a dedicated OG image
 *     inherit it automatically via lib/seo.ts finalizeMetadata)
 *   • icons — favicon.ico + 192/512 PNGs here; app/icon.png and
 *     app/apple-icon.png are auto-injected by Next file conventions
 *     (regenerated from the client's uploaded mark, 2026-12-03)
 *   • JSON-LD Organization below in <head> — sameAs wired to the real
 *     social profiles, contactPoint with the public hotline
 * ────────────────────────────────────────────────────────────────────────
 */
export const SITE_URL = "https://intactic.net";

/** theme-color — the mobile browser chrome paints in the brand navy
 *  instead of a default white flash (SEO batch 2026-12-12). */
export const viewport: Viewport = { themeColor: "#070f20" };

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    /* The MAIN TITLE (client request, 2026-12-18): "Intactic | Intelligence
       for the Next Move" — this is what Google and every share sheet shows
       for the home page and for any route that carries no title of its own.
       Inner pages keep the same pipe style via the template. */
    default: "Intactic | Intelligence for the Next Move",
    template: "%s | Intactic",
  },
  description:
    "Design-led software development company in Dhaka, Bangladesh — custom software, SaaS platforms, mobile apps and AI products for clients in Bangladesh and worldwide.",
  keywords: [
    "Intactic",
    "Intactic Group",
    "Intelligence for the Next Move",
    "software company in Bangladesh",
    "software development company Bangladesh",
    "software company in Dhaka",
    "custom software development company",
    "SaaS product development company",
    "mobile app development company Bangladesh",
    "AI development company Bangladesh",
    "web application development company",
    "UI UX design agency Bangladesh",
    "offshore software development Bangladesh",
    "enterprise software solutions",
    "digital product design and development",
  ],
  applicationName: "Intactic",
  authors: [{ name: "Intactic Group", url: SITE_URL }],
  creator: "Intactic Group",
  publisher: "Intactic Group",
  formatDetection: { telephone: true, email: true, address: false },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Intactic",
    locale: "en_US",
    title: "Intactic | Intelligence for the Next Move",
    description:
      "Intactic is a design-led software development company in Dhaka, Bangladesh — custom software, SaaS platforms, mobile apps and AI products, from first sketch to production and beyond.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Intactic — Intelligence for the Next Move.",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: SITE_URL,
    creator: "@getintactic",
    title: "Intactic | Intelligence for the Next Move",
    description:
      "Intactic is a design-led software development company in Dhaka, Bangladesh — custom software, SaaS platforms, mobile apps and AI products, from first sketch to production and beyond.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/manifest.webmanifest",
  category: "technology",
};

/** JSON-LD — Organization + WebSite, the two entities every corporate
 *  site should declare to search engines. */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "Intactic Group",
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/icon-512.png`,
        width: 512,
        height: 512,
      },
      description:
        "Intactic is a design-led software development company in Dhaka, Bangladesh — custom software, SaaS platforms, mobile apps and AI products for clients in Bangladesh and worldwide.",
      slogan: "Intelligence for the Next Move",
      email: "hello@intactic.net",
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+880-1410-788786",
        contactType: "sales",
        areaServed: "Worldwide",
        availableLanguage: ["English", "Bengali"],
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Dhaka",
        addressCountry: "BD",
      },
      sameAs: [
        "https://www.facebook.com/getintactic",
        "https://www.linkedin.com/company/intacticgroup",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Intactic",
      publisher: { "@id": `${SITE_URL}/#organization` },
      inLanguage: "en",
    },
  ],
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Site-wide settings from SQLite (admin-editable, instant — SiteControl
  // 2026-12-03): delivered into every client component via context, so
  // the footer's email/phones follow the admin panel live.
  const settings = await getSettings();
  return (
    <html
      lang="en"
      className="scroll-smooth"
      // The intro gate script (first inline <script> of <body>) stamps
      // data-intro="play"|"skip" on <html> BEFORE hydration — by design,
      // so the very first paint already honors the decision. React sees
      // an attribute the server never rendered and would log a hydration
      // attribute-mismatch diff in dev (next-themes ships the same
      // suppressHydrationWarning for the same reason). Nothing else on
      // <html> is mutated; children are NOT suppressed.
      suppressHydrationWarning
    >
      <body
        className={`${plusJakartaSans.variable} ${manrope.variable} font-body antialiased`}
      >
        {/* Tag-manager bootstrap (origin parity) — runs before any tag
            or beacon so reporting never fragments across mirror hosts */}
        <script dangerouslySetInnerHTML={{ __html: PARITY_SHIM }} />
        {/* Intro gate (src/lib/intro-gate.ts) — the FIRST-PAINT decision
            for the brand intro: this browser's first visit to the public
            site → data-intro="play"; every later load (refresh, any <a>
            navigation, return visit) and exempt surfaces (/admin, legal
            pages) → data-intro="skip". It runs before ANY body markup is
            parsed, so nothing can paint before the decision; globals.css
            turns the attribute into the pre-paint rules that keep the
            page invisible under the intro and keep the veil off for
            every skip (no navy flash, no page glimpse — the "এক ঝলকে
            পেজ দেখা" bug is structurally impossible now). */}
        <script dangerouslySetInnerHTML={{ __html: INTRO_GATE_SCRIPT }} />
        <script
          type="application/ld+json"
          // structured data for search engines — Organization + WebSite
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SettingsProvider value={settings}>
          {children}
          <SmoothScroll />
          <Toaster />
          <CookieNotice />
          {/* Animated brand mark (client request, 2026-12-12; gate
              contract 2026-12-18: "শুধু প্রথমবার, একবার") — the
              blueprint draw-in intro plays ONCE per browser, on the
              first screen of the first visit, and never again: no
              replay between pages, no replay on refresh, no replay on
              return visits. /admin + utility pages are exempt. The
              pre-paint gate above owns the decision; this component
              only executes it. */}
          <LogoIntroOverlay />
        </SettingsProvider>
      </body>
    </html>
  );
}
