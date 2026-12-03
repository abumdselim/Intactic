"use client";

import { usePathname } from "next/navigation";
import { HeaderDesktop } from "./desktop";
import { HeaderMobile } from "./mobile";

/**
 * Header orchestrator — device-split view (AGENT_INSTRUCTIONS.md §2.3).
 *
 * Both trees always mount; the switch is pure CSS at the single site-wide
 * `lg` (1024px) breakpoint, so there is no hydration flash and no
 * double-running state:
 *   - desktop.tsx  → root carries `hidden lg:block`
 *   - mobile.tsx   → root wrapper carries `lg:hidden`
 * (Breakpoint moved md→lg, audit 2026-12-03: at 768–1023px the desktop
 * pill cluster — logo + 7 nav items + CTA — exceeded the viewport and
 * clipped; the mobile header + drawer are correct there.)
 *
 * Shared content lives in nav-data.ts; shared pieces (Clock) sit beside
 * the views that use them.
 *
 * Official pages (2026-12-03, client request): on routes without their
 * own hero — /contact, /about, /privacy, /terms — the pill is PINNED:
 * born at first paint and never hidden by the scroll rhythm.
 *
 * Industry pages (2026-12-03, client request: "হেডার পিল স্ক্রলে হাইড
 * আনহাইড... মূল হোমপেজের মতই"): `live` mounts the header in HOME mode —
 * free cluster over a dark hero at first paint, pill born on scroll,
 * hide/show rhythm — because every industry page opens with a full dark
 * hero designed for exactly that behavior.
 */
export function Header({ live = false }: { live?: boolean }) {
  const pathname = usePathname();
  const pinned = !live && pathname !== "/";
  return (
    <>
      <HeaderDesktop pinned={pinned} />
      <HeaderMobile pinned={pinned} />
    </>
  );
}
