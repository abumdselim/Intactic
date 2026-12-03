import type { Metadata } from "next";
import { Inter_Tight, Inter, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { SmoothScroll } from "@/components/site/smooth-scroll";
import { CookieNotice } from "@/components/site/cookie-notice";

// Inter Tight — corporate neo-grotesk display face (PP Neue Montreal class),
// used site-wide for headings/UI via --font-heading.
const interTight = Inter_Tight({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400"],
  style: ["italic", "normal"],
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
      <body
        className={`${interTight.variable} ${inter.variable} ${instrumentSerif.variable} font-body antialiased`}
      >
        {children}
        <SmoothScroll />
        <Toaster />
        <CookieNotice />
      </body>
    </html>
  );
}
