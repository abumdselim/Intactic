"use client";

import { usePathname } from "next/navigation";
import { Logo, LogoLink } from "./logo";
import { useSettings } from "./settings-context";
import { parseFooterLinks } from "@/lib/content";
import {
  IconDownload,
  IconFacebookF,
  IconLinkedInIn,
  IconMail,
  IconPhone,
  TrailArrow,
} from "./icons";

/* Link columns (work log 90, audit P9): the ADMIN EDITABLE copies ride
   the settings JSON; these code arrays are the safety net when the
   setting is absent or malformed (parseFooterLinks falls back). */
const SITEMAP = [
  { label: "Capabilities", href: "#capabilities" },
  { label: "Services", href: "#services" },
  // Real route (log 46) — the portfolio is a page, not a home anchor.
  { label: "Products", href: "/products" },
  // Real route (client request, 2026-12-08) — the case-study index is a
  // page at /case-studies, same rule as Products above.
  { label: "Case Studies", href: "/case-studies" },
  // Real route (work log 103) — the industries index exists now; the shelf
  // on the homepage links the ten sector pages, this links the front door.
  { label: "Industries", href: "/industries" },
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
 * "Get in touch" block (client request, 2026-12-08, second pass: the
 * cramped micro-strip "এখনো প্রফেশনাল হোলোনা" — rebuilt as corporate
 * contact ROWS): each channel is one full-width row — a hairline icon
 * disc (the same 10px-radius chip language as the socials above), a
 * tracked micro-label over a BIG confident value, and the house
 * TrailArrow that warms orange and slides on hover; hairlines between
 * the rows; the block closes with the /contact action as a ghost pill
 * (the hero-ghost-pill language verbatim — outlined at rest, wipes
 * solid white on hover with navy contents). Shadow-free, color-only
 * transitions, tap-friendly rows on mobile.
 */
function ContactRow({
  label,
  Icon,
  href,
  children,
}: {
  label: string;
  Icon: (props: { className?: string }) => React.ReactNode;
  href: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      className="group -mx-2 flex items-center gap-4 rounded-[10px] px-2 py-4 transition-colors duration-200 hover:bg-white/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
    >
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-white transition-colors duration-200 group-hover:border-white group-hover:bg-white group-hover:text-navy-deep">
        <Icon className="h-4 w-4" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[10.5px] font-medium uppercase tracking-[0.2em] text-white/55">
          {label}
        </span>
        <span className="font-heading mt-1 block truncate text-[17px] font-semibold leading-tight text-white transition-colors duration-200 group-hover:text-orange-brand sm:text-[18px]">
          {children}
        </span>
      </span>
      <TrailArrow className="h-2.5 w-[20px] shrink-0 text-white/40 transition-all duration-200 group-hover:translate-x-1 group-hover:text-orange-brand" />
    </a>
  );
}

export function Footer() {
  const pathname = usePathname();
  // SiteControl (2026-12-03): the footer's email/phones are admin-editable
  // settings delivered from the root layout — fall back to the values that
  // were live before the panel existed if the context is ever absent.
  const ctx = useSettings();
  const email = ctx?.email ?? "hello@intactic.net";
  const phoneFooter = ctx?.phoneFooter ?? "096 7879 1213";
  const phoneFooterHref = ctx?.phoneFooterHref ?? "tel:09678791213";
  // Work log 90 (audit P9): columns, socials, blurb and copyright are
  // admin-editable; malformed JSON falls back to the code columns.
  const sitemapLinks = parseFooterLinks(
    ctx?.footerSitemapJson ?? "",
    SITEMAP
  );
  const companyLinks = parseFooterLinks(
    ctx?.footerCompanyJson ?? "",
    COMPANY
  );
  const blurb = ctx?.footerBlurb ?? "A design-led software company crafting end-to-end digital products — from first sketch to production and beyond.";
  const copyright = ctx?.copyrightLine ?? "© Intactic Group 2026. All rights reserved.";
  // socials list: email entry follows the admin setting; the two platform
  // chips follow their settings hrefs
  const socials = SOCIALS.map((s) => {
    if (s.href.startsWith("mailto:"))
      return { ...s, label: `Email — ${email}`, href: `mailto:${email}` };
    if (s.Icon === IconFacebookF && ctx?.facebookHref)
      return { ...s, href: ctx.facebookHref };
    if (s.Icon === IconLinkedInIn && ctx?.linkedinHref)
      return { ...s, href: ctx.linkedinHref };
    return s;
  });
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
            {/* brand lockup — client request (2026-12-08, this turn):
                "ফুটারে আমাদের লোগোটা আরো বড় করতে হবে" — a second size
                step up (h-12 ≈ 48px mobile / h-14 ≈ 56px PC vs the old
                h-9/h-10) so the lockup anchors the column like a proper
                corporate masthead. Wrapped in LogoLink: click → homepage
                from anywhere, and the mark can't be saved/dragged/
                selected (logo.tsx). */}
            <LogoLink>
              <Logo className="h-12 w-auto sm:h-12 md:h-14 lg:h-14" />
            </LogoLink>
            <p className="mt-6 max-w-[38ch] text-sm leading-relaxed text-white/90">
              {blurb}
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

            {/* company profile — client request, 2026-12-08 (this turn):
                the neon-yellow disc is retired; the download disc now
                carries the ONE brand orange (--orange-brand #ff7a29 —
                the token every accent and CTA on the site uses),
                navy-deep glyph. Still h-11 ≈ 44px, still flat and
                shadow-free at every state. */}
            <a
              href="/company-profile.pdf"
              download
              className="group mt-8 inline-flex items-center gap-4"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-orange-brand text-navy-deep shadow-none transition-transform duration-200 group-hover:scale-[1.05] group-active:scale-[0.97]">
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
                {sitemapLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={at(link.href)}
                      className="text-sm text-white transition-colors hover:text-orange-brand"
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
                {companyLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-white transition-colors hover:text-orange-brand"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* contact — corporate grade, second pass (client request,
              2026-12-08: the two-column micro strip "এখনো প্রফেশনাল
              হোলোনা"): full-width contact ROWS — hairline icon disc +
              tracked micro-label over a big value + sliding TrailArrow,
              hairline-separated — closing with the /contact action as
              the hero-ghost pill. The hotline reads in the client's
              local display format — "096 7879 1213". */}
          <div>
            <ColumnHeading>Get in touch</ColumnHeading>
            <div className="mt-5 border-t border-white/10">
              <ContactRow label="Call us" Icon={IconPhone} href={phoneFooterHref}>
                <span className="tabular-clock">{phoneFooter}</span>
              </ContactRow>
              <div className="border-t border-white/10">
                <ContactRow label="Email us" Icon={IconMail} href={`mailto:${email}`}>
                  {email}
                </ContactRow>
              </div>
            </div>

            {/* corporate conversion path — the one action of the block,
                the hero-ghost-pill language (outlined at rest, wipes
                solid white on hover with navy contents) */}
            <a
              href="/contact"
              className="hero-ghost-pill group mt-4 inline-flex items-center gap-2.5 rounded-full border border-white/40 bg-white/[0.04] px-5 py-3 text-[14px] font-semibold text-white"
            >
              Start a conversation
              <TrailArrow className="h-2.5 w-[20px]" />
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pb-2 pt-6 text-xs text-white/85">
          <p>{copyright}</p>
          <a href={at("#top")} className="transition-colors hover:text-orange-brand">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
