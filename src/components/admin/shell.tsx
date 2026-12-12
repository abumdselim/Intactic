"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Building2,
  ExternalLink,
  FileText,
  Home,
  Inbox,
  LayoutDashboard,
  LogOut,
  Menu,
  Package,
  Settings2,
  X,
  Search,
} from "lucide-react";
import { LogoMark } from "@/components/site/logo";
import { logoutAction } from "@/app/admin/actions";

/**
 * SiteControl shell — the admin's chrome. Desktop ≥ lg: fixed navy
 * sidebar. Below lg: a top bar with a slide-over drawer (the same
 * interaction contract as the site's mobile menu). Every page inside
 * the (protected) group renders through this shell.
 */

const NAV = [
  { href: "/admin", label: "Dashboard", Icon: LayoutDashboard, exact: true },
  { href: "/admin/leads", label: "Leads", Icon: Inbox },
  { href: "/admin/industries", label: "Industries", Icon: Building2 },
  { href: "/admin/products", label: "Products", Icon: Package },
  { href: "/admin/case-studies", label: "Case studies", Icon: FileText },
  { href: "/admin/homepage", label: "Homepage", Icon: Home },
  { href: "/admin/pages", label: "Pages", Icon: FileText },
  { href: "/admin/seo", label: "SEO", Icon: Search },
  { href: "/admin/settings", label: "Settings", Icon: Settings2 },
];

function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  return (
    <nav className="flex flex-col gap-1">
      {NAV.map(({ href, label, Icon, exact }) => {
        const active = exact ? pathname === href : pathname.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
            onClick={onNavigate}
            className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-[13.5px] font-medium transition-colors ${
              active
                ? "bg-orange-brand text-navy"
                : "text-white/70 hover:bg-white/[0.06] hover:text-white"
            }`}
          >
            <Icon className="h-4 w-4 shrink-0" />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}

function SidebarInner({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <div className="flex h-full flex-col">
      <Link
        href="/admin"
        onClick={onNavigate}
        className="flex items-center gap-2.5 px-4 pt-6 pb-5"
      >
        <LogoMark className="h-7 w-7" />
        <div className="leading-tight">
          <p className="font-heading text-[14px] font-bold text-white">
            SiteControl
          </p>
          <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-white/40">
            Intactic admin
          </p>
        </div>
      </Link>

      <div className="px-3">
        <NavLinks onNavigate={onNavigate} />
      </div>

      <div className="mt-auto flex flex-col gap-1 px-3 pb-5">
        <a
          href="/"
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-[13.5px] font-medium text-white/70 transition-colors hover:bg-white/[0.06] hover:text-white"
        >
          <ExternalLink className="h-4 w-4 shrink-0" />
          View live site
        </a>
        <form action={logoutAction}>
          <button
            type="submit"
            className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-[13.5px] font-medium text-white/70 transition-colors hover:bg-white/[0.06] hover:text-white"
          >
            <LogOut className="h-4 w-4 shrink-0" />
            Sign out
          </button>
        </form>
        <p className="mt-2 px-3.5 text-[10px] leading-relaxed text-white/30">
          Saves go live instantly —
          <br />
          no deploy, no git.
        </p>
      </div>
    </div>
  );
}

export function AdminShell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-dvh bg-[#f2f5fa]">
      {/* desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-60 bg-navy-deep lg:block">
        <SidebarInner />
      </aside>

      {/* mobile top bar + drawer */}
      <header className="sticky top-0 z-40 flex items-center gap-3 border-b border-navy/10 bg-navy-deep px-4 py-3 lg:hidden">
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen(true)}
          className="flex h-9 w-9 items-center justify-center rounded-lg text-white transition-colors hover:bg-white/10"
        >
          <Menu className="h-5 w-5" />
        </button>
        <div className="flex items-center gap-2">
          <LogoMark className="h-6 w-6" />
          <span className="font-heading text-[14px] font-bold text-white">
            SiteControl
          </span>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true">
          <button
            type="button"
            aria-label="Close menu overlay"
            className="absolute inset-0 bg-navy-deep/60 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />
          <div className="absolute inset-y-0 left-0 w-72 max-w-[85vw] bg-navy-deep shadow-2xl">
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
              className="absolute right-3 top-5 flex h-9 w-9 items-center justify-center rounded-lg text-white/70 transition-colors hover:bg-white/10 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
            <SidebarInner onNavigate={() => setOpen(false)} />
          </div>
        </div>
      )}

      {/* content area — clears the sidebar on desktop */}
      <main className="lg:pl-60">
        <div className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 lg:py-10">
          {children}
        </div>
      </main>
    </div>
  );
}
