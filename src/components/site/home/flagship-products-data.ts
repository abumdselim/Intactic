/**
 * Flagship-products strip data (work log 90, audit P7) — extracted
 * verbatim from flagship-products.tsx for homepage:flagship-products.
 * Lucide point icons stay in the component (by index); logos ARE part
 * of the data (plain strings — P10 will make them image-upload fields).
 * jsonLd is NOT editable — the component builds it from these fields.
 */
export type FlagshipItemData = {
  n: string;
  name: string;
  description: string;
  logo: string;
  logoW: number;
  logoH: number;
  logoAlt: string;
  points: { text: string }[];
  links: { label: string; href: string; external: boolean }[];
};

export type FlagshipSectionData = { products: FlagshipItemData[] };

export const FLAGSHIP_SECTION_DATA: FlagshipSectionData = {
  products: [
    {
      n: "01",
      name: "Ainangon",
      description:
        "Bangladesh's first AI-driven chamber management system and Legal AI — one digital command centre for the country's chambers and courts.",
      logo: "/products/ainangon/ainangon-logo.png",
      logoW: 1400,
      logoH: 284,
      logoAlt:
        "Ainangon — the product wordmark in Bengali beside a scales-of-justice icon.",
      points: [
        {
          text: "Chamber management with live cause lists and hearing countdowns",
        },
        {
          text: "AI judgment synthesizer — ratio decidendi from any judgment PDF",
        },
        {
          text: "Statute-true calculators — Court Fees, Limitation, Penal Code",
        },
        {
          text: "The complete law library of Bangladesh, in Bangla and English",
        },
      ],
      links: [
        { label: "Explore Ainangon", href: "/products/ainangon", external: false },
      ],
    },
    {
      n: "02",
      name: "Shamlai",
      description:
        "The offline-first Bangla POS and credit ledger for Bangladesh's shops — the whole shop in Bangla, and it keeps selling when the internet drops.",
      logo: "/products/shamlai/shamlai-wordmark.png",
      logoW: 1400,
      logoH: 444,
      logoAlt: "Shamlai — the product wordmark in Bengali over an underline bar.",
      points: [
        {
          text: "Bangla-sentence POS that writes sales offline — zero hallucination",
        },
        { text: "Baki-r khata digitised — dues, collections and SMS receipts" },
        { text: "Offline-first sync — the ledger heals itself on reconnect" },
        { text: "Inventory and P&L — low-stock alerts and profit trends" },
      ],
      links: [
        { label: "Explore Shamlai", href: "/products/shamlai", external: false },
      ],
    },
    {
      n: "03",
      name: "Pdfing Pro",
      description:
        "The privacy-focused PDF suite — 109 free tools that run in your browser, so your files never leave your device.",
      logo: "/products/pdfingpro/pdfingpro-logo.png",
      logoW: 1400,
      logoH: 297,
      logoAlt: "Pdfing Pro — the product wordmark in white.",
      points: [
        { text: "Local-first processing — your files never leave your device" },
        { text: "109 free tools — merge, split, convert, compress, sign, redact" },
        { text: "In-browser OCR, QR tools and batch workflows for whole folders" },
        {
          text: "Installable PWA and desktop app — works offline, no account needed",
        },
      ],
      links: [
        {
          label: "Explore Pdfing Pro",
          href: "/products/pdfingpro",
          external: false,
        },
      ],
    },
    {
      n: "04",
      name: "Pharmasys",
      description:
        "The AI-driven, offline-first pharmacy ERP with a 25,929-medicine DGDA-verified database — from the counter POS to the regulatory shield.",
      logo: "/products/pharmasys/pharmasys-logo.png",
      logoW: 1400,
      logoH: 230,
      logoAlt:
        "Pharmasys — the product wordmark in white with a pulse-heart icon.",
      points: [
        {
          text: "25,929-medicine Bangladeshi database with DGDA DAR verification",
        },
        { text: "Prescription sentinel — instant antibiotic & narcotics alerts" },
        { text: "1-click generic alternatives and price-saver finder" },
        { text: "Offline-first — the counter never waits for the internet" },
      ],
      links: [
        {
          label: "Explore Pharmasys",
          href: "/products/pharmasys",
          external: false,
        },
      ],
    },
  ],
};
