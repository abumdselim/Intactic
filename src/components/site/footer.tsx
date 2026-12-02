import { Logo } from "./logo";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-white/10 bg-navy-deep text-white">
      <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-4 px-5 py-7 md:px-10">
        <Logo />
        <p className="text-xs text-white/45">
          © 2021–2026 Intactic. All rights reserved.
        </p>
        <div className="flex gap-6 text-xs text-white/55">
          <a href="#top" className="transition-colors hover:text-amber-brand">
            Back to top
          </a>
          <a href="#contact" className="transition-colors hover:text-amber-brand">
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}
