import * as React from "react"

// Site-wide device breakpoint (client request, 2026-12-08): anything
// bigger than a phone renders the PC view — 640px, the same `sm` the
// header's device split uses. (Only the admin sidebar consumes this
// hook today; kept aligned so the constant stays the source of truth.)
const MOBILE_BREAKPOINT = 640

export function useIsMobile() {
  const [isMobile, setIsMobile] = React.useState<boolean | undefined>(undefined)

  React.useEffect(() => {
    const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`)
    const onChange = () => {
      setIsMobile(window.innerWidth < MOBILE_BREAKPOINT)
    }
    mql.addEventListener("change", onChange)
    setIsMobile(window.innerWidth < MOBILE_BREAKPOINT)
    return () => mql.removeEventListener("change", onChange)
  }, [])

  return !!isMobile
}
