"use client";

import { usePathname } from "next/navigation";
import { HeaderDesktop } from "./desktop";
import { HeaderMobile } from "./mobile";

/**
 * Header orchestrator — device-split view (AGENT_INSTRUCTIONS.md §2.3).
 *
 * Both trees always mount; the switch is pure CSS at the single site-wide
 * `md` (768px) breakpoint, so there is no hydration flash and no
 * double-running state:
 *   - desktop.tsx  → root carries `hidden md:block`
 *   - mobile.tsx   → root wrapper carries `md:hidden`
 *
 * Shared content lives in nav-data.ts; shared pieces (Clock) sit beside
 * the views that use them.
 *
 * Official pages (2026-12-03, client request): on every route except the
 * home page — /contact, /about, /privacy, /terms — the pill is PINNED:
 * born at the first paint and never hidden by the scroll rhythm.
 */
export function Header() {
  const pathname = usePathname();
  const pinned = pathname !== "/";
  return (
    <>
      <HeaderDesktop pinned={pinned} />
      <HeaderMobile pinned={pinned} />
    </>
  );
}
