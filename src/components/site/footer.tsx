import { Logo } from "./logo";
import { IconFacebook, IconLinkedIn, IconMail } from "./icons";

const SITEMAP = [
  { label: "Capabilities", href: "#capabilities" },
  { label: "Services", href: "#services" },
  { label: "Products", href: "#products" },
  { label: "Case Studies", href: "#work" },
  { label: "Insights", href: "#blog" },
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

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy-deep text-white">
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
        <div className="grid gap-12 md:grid-cols-[1.5fr_1fr_1.3fr] md:gap-10">
          {/* brand */}
          <div>
            <Logo />
            <p className="mt-5 max-w-[38ch] text-sm leading-relaxed text-white/55">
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
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white/75 transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-brand hover:text-amber-brand"
                >
                  <Icon className="h-[18px] w-[18px]" />
                </a>
              ))}
            </div>
          </div>

          {/* sitemap */}
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-white/40">
              Sitemap
            </p>
            <ul className="mt-5 flex flex-col gap-3">
              {SITEMAP.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-white/65 transition-colors hover:text-amber-brand"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* contact */}
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-white/40">
              Get in touch
            </p>
            <a
              href="mailto:hello@intactic.net"
              className="font-heading mt-5 block text-lg text-white transition-colors hover:text-amber-brand"
            >
              hello@intactic.net
            </a>
            <div className="mt-3 flex flex-col gap-1.5">
              <a
                href="tel:+8809678791213"
                className="tabular-clock text-sm text-white/70 transition-colors hover:text-amber-brand"
              >
                +880 9678 791213
              </a>
              <a
                href="tel:+8801410177888"
                className="tabular-clock text-sm text-white/70 transition-colors hover:text-amber-brand"
              >
                +880 1410 177888
              </a>
            </div>
            <p className="mt-5 text-[11px] uppercase tracking-[0.18em] text-white/40">
              Globally based — Dhaka · Singapore
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pb-2 pt-6 text-xs text-white/45">
          <p>© 2021–2026 Intactic. All rights reserved.</p>
          <a href="#top" className="transition-colors hover:text-amber-brand">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
