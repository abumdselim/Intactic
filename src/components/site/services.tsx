"use client";

import { useState } from "react";
import type { ComponentType, MouseEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { RollArrow } from "./services-icons";
import {
  IconServiceAI,
  IconServiceDesign,
  IconServiceDev,
  IconUiUx,
  IconBrand,
  IconProduct,
  IconWeb,
  IconMobileUi,
  IconSaas,
  IconGraphics,
  IconRedesign,
  IconMobileDev,
  IconWebDev,
  IconIosDev,
  IconFlutter,
  IconSoftware,
  IconWebflow,
  IconShopify,
  IconEcommerce,
  IconAi,
  IconAiProduct,
  IconAiStrategy,
  IconAiWorkflow,
  IconAiIntegration,
  IconEnterpriseAi,
} from "./services-icons";

/**
 * "From strategy to scale & everything in between." — the Services section
 * (id="services", roadmap item 1), built as a client-directed replica of
 * the reference section (client request, 2026-12-08: "the brand design এর এই
 * সেকশনটা হুবুহু same-to-same… ব্যাকগ্রাউন্ড pure black… প্রতিটা এন্ট্রির
 * জন্য একটা একটা করে খুবই মডার্ন ও প্রফেশনাল আইকন… কনটেন্ট হুবুহু").
 *
 *   • CANVAS — absolute black (#000) on every view (the client's explicit
 *     word); desktop gains a whisper-quiet ambient depth layer
 *     (.services-bg in globals.css — the reference's decorative
 *     background re-imagined as pure CSS light, no copied assets).
 *   • LAYOUT — the reference's structure exactly: display heading →
 *     category rail (horizontal scroller on phones, vertical column on
 *     md+) → two balanced service columns (4+4 / 3+3 rows per category).
 *     Switching tabs swaps the lists; the active tab grows a description
 *     lead and the roll-arrow (»→).
 *   • ROWS — white service names, a hairline separator above each row
 *     (white/16, never the first); on hover (pointer devices) / focus
 *     (keyboard) / open (tapped on phones) the name takes the
 *     reference's multi-hue gradient + semibold, the description
 *     reveals, and the service glyph rotates 15° while scaling up on
 *     the house butter curve (0.6s [0.22,1,0.36,1]).
 *   • ICONOGRAPHY — the reference's artwork thumbnails are replaced by
 *     the house icon set (services-icons.tsx, 24-grid / 1.6 stroke /
 *     round caps / one pixel accent) — the client's explicit directive.
 *   • CONTENT — copied verbatim from the reference per the client's
 *     directive ("আমরা ঠিক একই কাজ করি"); rows link to /contact until
 *     dedicated service pages exist.
 *   • The multi-hue gradient (title + active underline) is scoped to
 *     THIS section only — a deliberate replica exception to the site's
 *     one-orange rule, recorded in the work log.
 *   • Entrance: rise reveals staggered, once; everything snaps under
 *     prefers-reduced-motion.
 */

const EASE = [0.22, 1, 0.36, 1] as const;

/** The reference's five-stop accent gradient (89.75°), as full literals so
 *  Tailwind's scanner sees each class (no interpolation in class strings). */
const GRAD_BG =
  "bg-[linear-gradient(89.75deg,#19206D_-1.65%,#3057A5_30.42%,#DC93AF_49.49%,#FCB15D_75.06%,#46BFA0_100.62%)]";
/** Title in its open state (tapped row on phones). */
const GRAD_OPEN = `font-semibold bg-clip-text text-transparent ${GRAD_BG}`;
/** Title under pointer hover (desktop only). */
const GRAD_HOVER =
  "md:group-hover/row:font-semibold md:group-hover/row:bg-clip-text md:group-hover/row:text-transparent md:group-hover/row:bg-[linear-gradient(89.75deg,#19206D_-1.65%,#3057A5_30.42%,#DC93AF_49.49%,#FCB15D_75.06%,#46BFA0_100.62%)]";
/** Title under keyboard focus (desktop only). */
const GRAD_FOCUS =
  "md:group-focus-within/row:font-semibold md:group-focus-within/row:bg-clip-text md:group-focus-within/row:text-transparent md:group-focus-within/row:bg-[linear-gradient(89.75deg,#19206D_-1.65%,#3057A5_30.42%,#DC93AF_49.49%,#FCB15D_75.06%,#46BFA0_100.62%)]";
/** The active tab's gradient hairline. */
const GRAD_UNDERLINE = GRAD_BG;

type Service = {
  title: string;
  body: string;
  href: string;
  icon: ComponentType<{ className?: string }>;
};

type Category = {
  key: string;
  label: string;
  lead: string;
  tabIcon: ComponentType<{ className?: string }>;
  services: Service[];
};

const CATEGORIES: Category[] = [
  {
    key: "design",
    label: "Design",
    lead: "Strategy-led design that turns ideas into usable digital products.",
    tabIcon: IconServiceDesign,
    services: [
      {
        title: "UI/UX Design",
        body: "Intuitive interfaces shaped around real users and business goals.",
        href: "/contact",
        icon: IconUiUx,
      },
      {
        title: "Brand Design",
        body: "Distinct brand systems built to stay consistent across channels.",
        href: "/contact",
        icon: IconBrand,
      },
      {
        title: "Digital Product Design",
        body: "End-to-end product design from discovery through validation.",
        href: "/contact",
        icon: IconProduct,
      },
      {
        title: "Website Design",
        body: "Conversion-focused websites built around user needs and goals.",
        href: "/contact",
        icon: IconWeb,
      },
      {
        title: "Mobile App UI UX Design",
        body: "Mobile experiences designed for clarity, speed, and daily use.",
        href: "/contact",
        icon: IconMobileUi,
      },
      {
        title: "SaaS UI UX Design",
        body: "Scalable SaaS experiences that simplify complex product workflows.",
        href: "/contact",
        icon: IconSaas,
      },
      {
        title: "Creative Graphics Design",
        body: "Visual assets that keep campaigns clear, cohesive, and on-brand.",
        href: "/contact",
        icon: IconGraphics,
      },
      {
        title: "Website Redesign",
        body: "Modernize dated websites with stronger UX, visuals, and flows.",
        href: "/contact",
        icon: IconRedesign,
      },
    ],
  },
  {
    key: "development",
    label: "Development",
    lead: "Engineering that turns product strategy into scalable software.",
    tabIcon: IconServiceDev,
    services: [
      {
        title: "Mobile App Development",
        body: "Reliable mobile apps built for performance, growth, and scale.",
        href: "/contact",
        icon: IconMobileDev,
      },
      {
        title: "Web Development",
        body: "Fast, scalable web experiences built for modern businesses.",
        href: "/contact",
        icon: IconWebDev,
      },
      {
        title: "iOS App Development",
        body: "Native iOS apps optimized for Apple devices and user standards.",
        href: "/contact",
        icon: IconIosDev,
      },
      {
        title: "Flutter App Development",
        body: "Cross-platform apps with consistent performance across devices.",
        href: "/contact",
        icon: IconFlutter,
      },
      {
        title: "Software Development",
        body: "Custom software engineered around your workflows and goals.",
        href: "/contact",
        icon: IconSoftware,
      },
      {
        title: "Webflow Development",
        body: "Responsive Webflow builds that are flexible and easy to manage.",
        href: "/contact",
        icon: IconWebflow,
      },
      {
        title: "Shopify Development",
        body: "High-converting Shopify stores built for smooth buying journeys.",
        href: "/contact",
        icon: IconShopify,
      },
      {
        title: "Ecommerce Development",
        body: "Scalable online stores designed for seamless shopping flows.",
        href: "/contact",
        icon: IconEcommerce,
      },
    ],
  },
  {
    key: "ai",
    label: "Artificial Intelligence",
    lead: "Practical AI solutions built around real business use cases.",
    tabIcon: IconServiceAI,
    services: [
      {
        title: "Artificial Intelligence",
        body: "Intelligent solutions that improve experiences, automate tasks, and drive business value.",
        href: "/contact",
        icon: IconAi,
      },
      {
        title: "AI Product Development",
        body: "Take AI products from first idea to a launched, usable product.",
        href: "/contact",
        icon: IconAiProduct,
      },
      {
        title: "AI Strategy Consulting",
        body: "Identify high-value AI opportunities and build actionable roadmaps for adoption.",
        href: "/contact",
        icon: IconAiStrategy,
      },
      {
        title: "AI Workflow Automation",
        body: "Connect your tools so routine work runs itself, end to end.",
        href: "/contact",
        icon: IconAiWorkflow,
      },
      {
        title: "AI Integration",
        body: "Embed AI into existing products and systems to improve functionality and efficiency.",
        href: "/contact",
        icon: IconAiIntegration,
      },
      {
        title: "Enterprise AI",
        body: "Scalable AI solutions that streamline complex operations and support business growth.",
        href: "/contact",
        icon: IconEnterpriseAi,
      },
    ],
  },
];

const blockReveal = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.65, ease: EASE },
  }),
};

/** Rows split into the reference's two balanced columns. */
function columnsOf(services: Service[]): Service[][] {
  const half = Math.ceil(services.length / 2);
  return [services.slice(0, half), services.slice(half)];
}

export function Services() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState("design");
  const [openRow, setOpenRow] = useState<string | null>(null);

  const category = CATEGORIES.find((c) => c.key === active) ?? CATEGORIES[0];
  const columns = columnsOf(category.services);

  /** Phones: the first tap opens the row (description + Learn-more
   *  pill); once open, taps navigate. Pointer-capable viewports never
   *  intercept — the row navigates directly (the reference's desktop
   *  behavior). */
  const onRowLinkClick = (key: string, e: MouseEvent<HTMLAnchorElement>) => {
    const isPhone =
      typeof window !== "undefined" &&
      window.matchMedia("(max-width: 767px)").matches;
    if (isPhone && openRow !== key) {
      e.preventDefault();
      setOpenRow(key);
    }
  };

  return (
    <section
      id="services"
      data-header-theme="dark"
      className="relative w-full overflow-hidden bg-black text-white"
    >
      {/* desktop ambient depth — the reference's decorative background,
          drawn as pure CSS light (no copied assets); quiet on purpose */}
      <div
        aria-hidden="true"
        className="services-bg pointer-events-none absolute inset-0 hidden md:block"
      />

      <div className="relative mx-auto w-full max-w-[1400px] px-5 pt-[56px] pb-[56px] md:px-10 md:pt-[min(140px,7.3vw)] md:pb-[min(140px,7.3vw)]">
        <motion.h2
          variants={blockReveal}
          initial={reduce ? "show" : "hidden"}
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          custom={0}
          className="font-heading max-w-[877px] text-[28px] font-bold leading-[120%] tracking-[-0.03em] text-white md:text-[min(80px,4.17vw)] md:tracking-[-0.02em]"
        >
          From strategy to scale &amp; everything in between.
        </motion.h2>

        <div className="mt-8 flex flex-col md:mt-[min(80px,4.17vw)] md:flex-row md:items-start">
          {/* ── category rail — phones: horizontal scroller · md+: vertical
              column with hairline separators, an active lead + roll arrow */}
          <motion.div
            role="tablist"
            aria-label="Service categories"
            variants={blockReveal}
            initial={reduce ? "show" : "hidden"}
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            custom={1}
            className="-mr-5 flex flex-row gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mr-0 md:w-[min(408px,21.25vw)] md:flex-col md:gap-0 md:overflow-visible md:self-start md:pb-0"
          >
            {CATEGORIES.map((cat, i) => {
              const isActive = cat.key === active;
              const prevActive = i > 0 && CATEGORIES[i - 1].key === active;
              return (
                <button
                  key={cat.key}
                  role="tab"
                  aria-selected={isActive}
                  data-active={isActive}
                  type="button"
                  onClick={() => {
                    setActive(cat.key);
                    setOpenRow(null);
                  }}
                  className={cn(
                    "group/tab relative flex w-auto shrink-0 cursor-pointer flex-col justify-center px-2 text-left transition-colors duration-300 data-[active=true]:bg-white/[0.1] md:data-[active=true]:bg-transparent",
                    "md:w-full md:min-h-[min(65px,4.53vw)] md:px-0 md:py-[min(20px,1.04vw)] md:data-[active=true]:pt-[min(8px,0.42vw)]",
                    i > 0 &&
                      !prevActive &&
                      "md:before:absolute md:before:inset-x-0 md:before:top-0 md:before:h-px md:before:bg-white/[0.16] md:before:content-['']"
                  )}
                >
                  {/* mobile hairline under every tab — gradient when active */}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "pointer-events-none absolute inset-x-0 bottom-0 h-px bg-white/[0.1] transition-colors duration-300 md:hidden",
                      isActive && GRAD_UNDERLINE
                    )}
                  />
                  {/* desktop — gradient hairline under the active tab only */}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "pointer-events-none absolute inset-x-0 bottom-0 hidden h-px opacity-0 transition-opacity duration-300 md:block md:group-data-[active=true]/tab:opacity-100",
                      isActive && GRAD_UNDERLINE
                    )}
                  />

                  {/* icon + label + roll arrow */}
                  <span className="flex h-[41px] w-full items-center gap-2 md:h-auto md:gap-[min(24px,1.25vw)]">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center md:h-[min(48px,2.5vw)] md:w-[min(48px,2.5vw)]">
                      <cat.tabIcon className="h-6 w-6 text-white md:h-[min(48px,2.5vw)] md:w-[min(48px,2.5vw)]" />
                    </span>
                    <span className="min-w-0 whitespace-nowrap font-heading text-[16px] font-normal leading-[100%] tracking-[-0.01em] text-white group-data-[active=true]/tab:font-medium md:flex-1 md:whitespace-normal md:text-[min(24px,1.25vw)] md:leading-[120%] md:tracking-[0] md:group-data-[active=true]/tab:font-semibold">
                      {cat.label}
                    </span>
                    <RollArrow className="hidden h-auto w-[min(22.9px,1.19vw)] shrink-0 text-white md:block md:opacity-0 md:transition-opacity md:duration-300 md:group-data-[active=true]/tab:opacity-100" />
                  </span>

                  {/* the active tab's lead — desktop only, aligned under
                      the label (icon + gap) exactly like the reference */}
                  <span className="hidden h-0 overflow-hidden opacity-0 transition-opacity duration-300 md:block md:group-data-[active=true]/tab:h-auto md:group-data-[active=true]/tab:opacity-100">
                    <span className="block pt-[min(3px,0.16vw)] pl-[calc(min(48px,2.5vw)+min(24px,1.25vw))] text-[min(16px,0.83vw)] font-normal leading-[140%] tracking-[-0.02em] text-white/80">
                      {cat.lead}
                    </span>
                  </span>
                </button>
              );
            })}
          </motion.div>

          {/* ── the active category's two balanced service columns — the
              keyed wrapper re-mounts on tab switch (rise re-staggers) */}
          <div
            key={category.key}
            className="mt-5 flex w-full flex-col md:ml-[min(124px,6.46vw)] md:mt-0 md:flex-1 md:flex-row md:gap-[min(87px,6vw)]"
          >
            {columns.map((column, ci) => (
              <motion.ul
                key={ci}
                className={cn(
                  "flex w-full flex-col",
                  ci === 1 && "mt-5 md:mt-0",
                  "md:flex-1 md:max-w-[min(508px,26.46vw)]"
                )}
              >
                {column.map((service, ri) => {
                  const key = `${category.key}-${ci}-${ri}`;
                  const isOpen = openRow === key;
                  return (
                    <motion.li
                      key={key}
                      initial={reduce ? false : { opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: ri * 0.06, duration: 0.6, ease: EASE }}
                      className={cn(
                        "group/row relative flex items-center justify-between gap-2 py-4 first:pt-0 md:items-center md:gap-[min(24px,1.25vw)] md:py-[min(16px,0.83vw)] md:first:pt-0 md:last:pb-0",
                        "before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-white/[0.16] before:content-[''] first:before:content-none"
                      )}
                    >
                      <a
                        href={service.href}
                        aria-label={service.title}
                        onClick={(e) => onRowLinkClick(key, e)}
                        className="absolute inset-0 z-10 rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                      />
                      <div className="flex min-w-0 flex-col">
                        <span
                          className={cn(
                            "w-full font-heading text-[20px] font-medium leading-[110%] tracking-[-0.02em] text-white transition-colors duration-300 md:w-fit md:text-[min(28px,1.46vw)] md:leading-[120%]",
                            GRAD_HOVER,
                            GRAD_FOCUS,
                            isOpen && GRAD_OPEN
                          )}
                        >
                          {service.title}
                        </span>
                        <div
                          className={cn(
                            "h-0 overflow-hidden opacity-0 transition-opacity duration-300",
                            "group-hover/row:h-auto group-hover/row:opacity-100",
                            "md:group-focus-within/row:h-auto md:group-focus-within/row:opacity-100",
                            isOpen && "h-auto opacity-100"
                          )}
                        >
                          <p className="mt-2 w-[min(240px,62vw)] text-[16px] font-normal leading-[140%] tracking-[-0.02em] text-white/60 md:mt-[min(7px,0.36vw)] md:w-[min(307px,16vw)] md:text-[min(16px,0.83vw)]">
                            {service.body}
                          </p>
                          {/* Learn more — the reference's white pill, phones
                              only; glyph + label ride in black */}
                          <a
                            href={service.href}
                            className="relative z-20 mt-[18px] inline-flex h-[37px] w-fit shrink-0 items-center gap-[10px] rounded-[48px] bg-white px-6 text-black transition-transform duration-200 active:scale-[0.97] md:hidden"
                          >
                            <RollArrow className="w-[19px] text-black" />
                            <span className="whitespace-nowrap font-heading text-[14px] font-medium leading-[120%] tracking-[0]">
                              Learn more
                            </span>
                          </a>
                        </div>
                      </div>
                      {/* the service glyph — the reference's artwork slot
                          carrying the house icon; rotates + scales on
                          open, on the butter curve */}
                      <div className="flex shrink-0 items-center justify-start">
                        <service.icon
                          className={cn(
                            "h-12 w-12 text-white transition-transform duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] md:h-[min(96px,5.2vw)] md:w-[min(96px,5.2vw)]",
                            "md:group-hover/row:rotate-[15deg] md:group-hover/row:scale-[1.2] md:group-focus-within/row:rotate-[15deg] md:group-focus-within/row:scale-[1.2]",
                            isOpen && "rotate-[15deg] scale-[1.2]"
                          )}
                        />
                      </div>
                    </motion.li>
                  );
                })}
              </motion.ul>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
