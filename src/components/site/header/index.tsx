"use client";

import { usePathname } from "next/navigation";
import { HeaderDesktop } from "./desktop";
import { HeaderMobile } from "./mobile";

/**
 * Header orchestrator — device-split view (AGENT_INSTRUCTIONS.md §2.3).
 *
 * Both trees always mount; the switch is pure CSS at the single site-wide
 * device breakpoint — **640px (sm)**, client request 2026-12-08: "সাইট
 * মোবাইলের স্ক্রিনের চেয়ে বড় হলেই আমাদের পিসি ভিউ দেখাবে — রোটেটেড
 * ফোন বা ট্যাব হলেও" — so there is no hydration flash and no
 * double-running state:
 *   - desktop.tsx  → root carries `hidden sm:block`
 *       (inside it, the seven-label row is ≥1024 (`lg`); 640–1023 runs
 *       the compact tier — logo + Menu trigger + CTA — whose trigger
 *       opens the SAME mega panel with every section as a row. Seven
 *       labels + logo + CTA physically cannot share the pill below
 *       1024px, audit 2026-12-03.)
 *   - mobile.tsx   → root wrapper carries `sm:hidden`
 * (Breakpoint history: md→lg audit 2026-12-03, lg→sm client request
 * 2026-12-08 — the drawer now exists ONLY under 640px.)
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
