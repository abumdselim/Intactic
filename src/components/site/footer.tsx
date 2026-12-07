"use client";

import { usePathname } from "next/navigation";
import { Logo, LogoLink } from "./logo";
import { useSettings } from "./settings-context";
import {
  IconDownload,
  IconFacebookF,
  IconLinkedInIn,
  IconMail,
  IconPhone,
  TrailArrow,
} from "./icons";

const SITEMAP = [
  { label: "Capabilities", href: "#capabilities" },
  { label: "Services", href: "#services" },
  // Real route (log 46) — the portfolio is a page, not a home anchor.
  { label: "Products", href: "/products" },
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

/** Corporate monochrome social chips (client request, 2026-12-08:
 * "সাইটের ওভার অল ডীজাইনের সাথে মিলিয়ে আরো বেশি প্রফেশনাল আইকনে
 * রিপ্লেস করতে হবে"): the loud platform-brand fills (Facebook blue,
 * LinkedIn blue, white/amber) are retired. Every chip is now the SAME
 * quiet surface — hairline white/15 border on a near-invisible white
 * wash, white glyph — and on hover it fills SOLID WHITE with the dark
 * navy glyph: the exact white-wipe interaction language of the hero
 * ghost pill and the industry Explore-more pill. Shadow-free, quiet
 * color-only transitions (the footer's own "Start a conversation"
 * rhythm — no lift, no scale). */
const SOCIALS = [
  {
    label: "Facebook — @getintactic",
    href: "https://www.facebook.com/getintactic",
    Icon: IconFacebookF,
  },
  {
    label: "LinkedIn — Intactic Group",
    href: "https://www.linkedin.com/company/intacticgroup",
    Icon: IconLinkedInIn,
  },
  {
    label: "Email — hello@intactic.net",
    href: "mailto:hello@intactic.net",
    Icon: IconMail,
  },
];

/**
 * Column heading (client request, 2026-12-03): the gradient dash is GONE,
 * the titles are a step bigger (13px, top of the FONT_SYSTEM micro-label
 * range). Weight stays 600 + bright white (locked exception, work log 34).
 */
function ColumnHeading({ children }: { children: string }) {
  return (
    <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-white">
      {children}
    </p>
  );
}

/**
 * One structured contact row of the corporate-grade "Get in touch" block
 * (client request, 2026-12-03): bare icon freed from its chip, quiet
 * tracked micro-label, bright value, hairline separators between rows.
 */
function ContactRow({
  label,
  Icon,
  children,
  first = false,
}: {
  label: string;
  Icon: (props: { className?: string }) => React.ReactNode;
  children: React.ReactNode;
  first?: boolean;
}) {
  return (
    <div
      className={
        first ? "pb-5" : "border-t border-white/10 py-5"
      }
    >
      <p className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-white/85">
        <Icon className="h-3.5 w-3.5" />
        {label}
      </p>
      <div className="mt-1.5">{children}</div>
    </div>
  );
}

export function Footer() {
  const pathname = usePathname();
  // SiteControl (2026-12-03): the footer's email/phones are admin-editable
  // settings delivered from the root layout — fall back to the values that
  // were live before the panel existed if the context is ever absent.
  const ctx = useSettings();
  const email = ctx?.email ?? "hello@intactic.net";
  const phoneFooter = ctx?.phoneFooter ?? "+880 1410 788786";
  const phoneFooterHref = ctx?.phoneFooterHref ?? "tel:+8801410788786";
  // socials list: the email entry follows the admin setting
  const socials = SOCIALS.map((s) =>
    s.href.startsWith("mailto:")
      ? { ...s, label: `Email — ${email}`, href: `mailto:${email}` }
      : s
  );
  // Home-section anchors only resolve on the home page; from the official
  // pages they navigate home first ("/#capabilities" lands flush).
  const at = (href: string) =>
    href.startsWith("#") && pathname !== "/" ? `/${href}` : href;

  return (
    <footer
      data-header-theme="dark"
      className="relative overflow-hidden border-t border-white/10 bg-navy-deep text-white"
    >
      {/* Client request (2026-12-03): flat corporate navy — the gradient
          hairline and the blurred gradient watermark are both REMOVED.
          The only top edge now is the solid white/10 hairline above. */}

      <div className="relative mx-auto max-w-[1400px] px-5 pb-6 pt-16 md:px-10 md:pt-20">
        <div className="grid gap-12 md:grid-cols-[1.4fr_0.85fr_0.85fr_1.3fr] md:gap-8 lg:gap-10">
          {/* brand */}
          <div>
            {/* brand lockup — client request (2026-12-03): the footer logo
                is a step BIGGER (h-9 ≈ 36px vs the old h-7 ≈ 28px) so the
                lockup anchors the column like a proper corporate masthead.
                Wrapped in LogoLink: click → homepage from anywhere, and
                the mark can't be saved/dragged/selected (logo.tsx). */}
            <LogoLink>
              <Logo className="h-9 w-auto md:h-10" />
            </LogoLink>
            <p className="mt-6 max-w-[38ch] text-sm leading-relaxed text-white/90">
              A design-led software company crafting end-to-end digital
              products — from first sketch to production and beyond.
            </p>
            <div className="mt-7 flex gap-3">
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-[8px] border border-white/15 bg-white/[0.03] text-white transition-colors duration-200 hover:border-white hover:bg-white hover:text-navy-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
                >
                  <Icon className="h-[18px] w-auto" />
                </a>
              ))}
            </div>

            {/* company profile — client request, 2026-12-03 (this turn):
                the neon yellow disc goes SMALLER (h-11 ≈ 44px, icon 18px,
                down from h-14 ≈ 56px) and carries NO shadow at any state
                — flat brand-yellow circle, hairline of nothing else. */}
            <a
              href="/company-profile.pdf"
              download
              className="group mt-8 inline-flex items-center gap-4"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#fffc00] text-navy-deep shadow-none transition-transform duration-200 group-hover:scale-[1.05] group-active:scale-[0.97]">
                <IconDownload className="h-[18px] w-[18px]" />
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
              <ul className="mt-6 flex flex-col gap-3">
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
              <ul className="mt-6 flex flex-col gap-3">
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

          {/* contact — corporate grade (client request, 2026-12-03):
              chip boxes removed, icons bare next to tracked micro-labels,
              hairline-separated rows, closing with the /contact CTA.
              Update (client request, 2026-12-03, log 41→44): the hotline
              moves BACK UNDER the "Get in touch" heading — as the FIRST
              structured row of the block ("Call us", mirroring the
              approved "Email us" row spec: bare icon, tracked micro-label,
              bright value, hairline separators). */}
          <div>
            <ColumnHeading>Get in touch</ColumnHeading>
            <div className="mt-6 flex flex-col">
              <ContactRow label="Call us" Icon={IconPhone} first>
                <a
                  href={phoneFooterHref}
                  className="tabular-clock font-heading block text-[15px] font-medium text-white transition-colors hover:text-amber-brand"
                >
                  {phoneFooter}
                </a>
              </ContactRow>
              <ContactRow label="Email us" Icon={IconMail}>
                <a
                  href={`mailto:${email}`}
                  className="font-heading block text-[15px] font-medium text-white transition-colors hover:text-amber-brand"
                >
                  {email}
                </a>
              </ContactRow>

              {/* corporate conversion path — the one action of the block */}
              <div className="border-t border-white/10 pt-5">
                <a
                  href="/contact"
                  className="group font-heading inline-flex items-center gap-2.5 text-[15px] font-semibold text-white transition-colors hover:text-amber-brand"
                >
                  Start a conversation
                  <TrailArrow className="h-2.5 w-[20px] transition-transform duration-200 group-hover:translate-x-1" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pb-2 pt-6 text-xs text-white/85">
          <p>© Intactic Group 2026. All rights reserved.</p>
          <a href={at("#top")} className="transition-colors hover:text-amber-brand">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
