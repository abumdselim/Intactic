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
 */
export function Header() {
  return (
    <>
      <HeaderDesktop />
      <HeaderMobile />
    </>
  );
}
