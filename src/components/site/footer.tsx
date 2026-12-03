"use client";

import { usePathname } from "next/navigation";
import { Logo } from "./logo";
import {
  IconDownload,
  IconFacebook,
  IconLinkedIn,
  IconMail,
  IconPhone,
  IconGlobe,
} from "./icons";

const SITEMAP = [
  { label: "Capabilities", href: "#capabilities" },
  { label: "Services", href: "#services" },
  { label: "Products", href: "#products" },
  { label: "Case Studies", href: "#work" },
  { label: "Insights", href: "#blog" },
];

const COMPANY = [
  { label: "About us", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Cookies Policy", href: "/cookies" },
  { label: "Terms & Conditions", href: "/terms" },
];

const SOCIALS = [
  {
    label: "Facebook — @getintactic",
    href: "https://www.facebook.com/getintactic",
    Icon: IconFacebook,
  },
  {
    label: "LinkedIn — Intactic Group",
    href: "https://www.linkedin.com/company/intacticgroup",
    Icon: IconLinkedIn,
  },
  {
    label: "Email — hello@intactic.net",
    href: "mailto:hello@intactic.net",
    Icon: IconMail,
  },
];

function ColumnHeading({ children }: { children: string }) {
  // Client request (2026-12-03): link headings lightly bold, bright white.
  return (
    <p className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-white">
      <span className="bg-gradient-brand h-px w-4 shrink-0" aria-hidden="true" />
      {children}
    </p>
  );
}

export function Footer() {
  const pathname = usePathname();
  // Home-section anchors only resolve on the home page; from the official
  // pages they navigate home first ("/#capabilities" lands flush).
  const at = (href: string) =>
    href.startsWith("#") && pathname !== "/" ? `/${href}` : href;

  return (
    <footer
      data-header-theme="dark"
      className="relative overflow-hidden bg-navy-deep text-white"
    >
      {/* gradient hairline */}
      <div aria-hidden="true" className="bg-gradient-brand h-px w-full opacity-70" />
      {/* blurred gradient watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 left-1/2 h-72 w-[72vw] -translate-x-1/2 opacity-40 blur-3xl"
        style={{
          background:
            "radial-gradient(closest-side, rgba(245,165,36,0.45), rgba(255,122,41,0.2), rgba(7,15,32,0))",
        }}
      />

      <div className="relative mx-auto max-w-[1400px] px-5 pb-6 pt-16 md:px-10 md:pt-20">
        <div className="grid gap-12 md:grid-cols-[1.4fr_0.85fr_0.85fr_1.3fr] md:gap-8 lg:gap-10">
          {/* brand */}
          <div>
            <Logo />
            <p className="mt-5 max-w-[38ch] text-sm leading-relaxed text-white/90">
              A design-led software company crafting end-to-end digital
              products — from first sketch to production and beyond.
            </p>
            <div className="mt-7 flex gap-3">
              {SOCIALS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-brand hover:text-amber-brand"
                >
                  <Icon className="h-[18px] w-[18px]" />
                </a>
              ))}
            </div>

            {/* company profile — client request, 2026-12-03: the corporate
                deck download, named the standard corporate way. Neon circle
                button (#fffc00) exactly like the client's reference. */}
            <a
              href="/company-profile.pdf"
              download
              className="group mt-8 inline-flex items-center gap-4"
            >
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#fffc00] text-navy-deep transition-transform duration-200 group-hover:scale-[1.06] group-active:scale-[0.97]">
                <IconDownload className="h-[22px] w-[22px]" />
              </span>
              <span className="leading-tight">
                <span className="font-heading block text-[15px] font-medium text-white">
                  Company Profile
                </span>
                <span className="mt-0.5 block text-[13px] text-white/85">
                  PDF · 0.3 MB
                </span>
              </span>
            </a>
          </div>

          {/* link columns — side by side on mobile */}
          <div className="grid grid-cols-2 gap-8 sm:gap-12 md:contents">
            <div>
              <ColumnHeading>Sitemap</ColumnHeading>
              <ul className="mt-5 flex flex-col gap-3">
                {SITEMAP.map((link) => (
                  <li key={link.label}>
                    <a
                      href={at(link.href)}
                      className="text-sm text-white transition-colors hover:text-amber-brand"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <ColumnHeading>Company</ColumnHeading>
              <ul className="mt-5 flex flex-col gap-3">
                {COMPANY.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-white transition-colors hover:text-amber-brand"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* contact */}
          <div>
            <ColumnHeading>Get in touch</ColumnHeading>
            <div className="mt-6 flex flex-col gap-6">
              {/* email */}
              <div className="group flex items-start gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/[0.05] text-white transition-colors duration-200 group-hover:border-amber-brand/60 group-hover:text-amber-brand">
                  <IconMail className="h-[17px] w-[17px]" />
                </span>
                <div>
                  <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-white/85">
                    Email us
                  </p>
                  <a
                    href="mailto:hello@intactic.net"
                    className="font-heading mt-1 block text-[15px] font-medium text-white transition-colors hover:text-amber-brand"
                  >
                    hello@intactic.net
                  </a>
                </div>
              </div>

              {/* phone */}
              <div className="group flex items-start gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/[0.05] text-white transition-colors duration-200 group-hover:border-amber-brand/60 group-hover:text-amber-brand">
                  <IconPhone className="h-[17px] w-[17px]" />
                </span>
                <div>
                  <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-white/85">
                    Call us
                  </p>
                  <div className="mt-1 flex flex-col gap-0.5">
                    <a
                      href="tel:+8809678791213"
                      className="tabular-clock text-[15px] font-medium text-white transition-colors hover:text-amber-brand"
                    >
                      +880 9678 791213
                    </a>
                    <a
                      href="tel:+8801410177888"
                      className="tabular-clock text-[15px] font-medium text-white transition-colors hover:text-amber-brand"
                    >
                      +880 1410 177888
                    </a>
                  </div>
                </div>
              </div>

              {/* base */}
              <div className="group flex items-start gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/[0.05] text-white transition-colors duration-200 group-hover:border-amber-brand/60 group-hover:text-amber-brand">
                  <IconGlobe className="h-[17px] w-[17px]" />
                </span>
                <div>
                  <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-white/85">
                    Based in
                  </p>
                  <p className="font-heading mt-1 text-[15px] font-medium text-white">
                    Dhaka <span className="text-white/70">·</span> Singapore
                  </p>
                  <p className="mt-0.5 text-xs text-white/85">
                    Serving clients globally, across time zones.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pb-2 pt-6 text-xs text-white/85">
          <p>© Intactic Group 2026. All rights reserved.</p>
          <a href={at("#top")} className="transition-colors hover:text-amber-brand">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
