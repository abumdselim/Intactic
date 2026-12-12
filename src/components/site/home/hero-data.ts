/**
 * Hero section data (work log 90, audit P7) — extracted verbatim from
 * hero.tsx so the admin can edit it as homepage:hero. JSON-safe by
 * design: no components, no functions — DocEditable strings/arrays.
 * The hero's reserved-headline line-count probe depends on phrase
 * LENGTH (31ch max) — keep new phrases within it (see hero.tsx notes).
 */
export type HeroSectionData = {
  phrases: string[];
  ctaPrimary: { label: string; href: string };
  ctaSecondary: { label: string; href: string };
};

export const HERO_SECTION_DATA: HeroSectionData = {
  phrases: [
    "Software, crafted end to end.",
    "Design, led from first sketch.",
    "Code, engineered to scale.",
    "Products, shipped with care.",
    "Partners, trusted from day one.",
  ],
  ctaPrimary: { label: "Talk to us", href: "/contact" },
  ctaSecondary: { label: "Explore our products", href: "/products" },
};
