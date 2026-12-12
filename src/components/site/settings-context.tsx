"use client";

import { createContext, useContext } from "react";

/**
 * Site-wide settings delivered from the server root layout (SQLite via
 * getSettings()) into every client component that shows contact info
 * (footer, contact page affordances). The admin Settings module writes
 * the SiteSetting table; the very next request re-renders the tree with
 * the new values — instant, git-free (client request, 2026-12-03).
 */
export type PublicSettings = {
  email: string;
  phonePrimary: string;
  phonePrimaryHref: string;
  phoneSecondary: string;
  phoneSecondaryHref: string;
  phoneFooter: string;
  phoneFooterHref: string;
  locations: string;
  navbarCtaLabel: string;
  footerBlurb: string;
  copyrightLine: string;
  facebookHref: string;
  linkedinHref: string;
  footerSitemapJson: string;
  footerCompanyJson: string;
};

const SettingsContext = createContext<PublicSettings | null>(null);

export function SettingsProvider({
  value,
  children,
}: {
  value: PublicSettings;
  children: React.ReactNode;
}) {
  return (
    <SettingsContext.Provider value={value}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings(): PublicSettings | null {
  return useContext(SettingsContext);
}
