import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={cn("h-7 w-7", className)}
    >
      <defs>
        <linearGradient id="intactic-mark" x1="4" y1="28" x2="28" y2="4">
          <stop offset="0" stopColor="#16294d" />
          <stop offset="0.4" stopColor="#f5a524" />
          <stop offset="1" stopColor="#ff7a29" />
        </linearGradient>
      </defs>
      <path d="M6 27 L14 5 L18 5 L10 27 Z" fill="url(#intactic-mark)" />
      <path d="M16 27 L24 5 L27 5 L19 27 Z" fill="url(#intactic-mark)" opacity="0.85" />
      <path d="M18.5 12.5 L27 5 L27 14 L22.5 17.5 Z" fill="#ff7a29" opacity="0.9" />
    </svg>
  );
}

export function Logo({
  className,
  tone = "light",
}: {
  className?: string;
  tone?: "light" | "dark";
}) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark />
      <span
        className={cn(
          "font-heading text-[1.35rem] font-semibold tracking-tight",
          tone === "light" ? "text-white" : "text-ink"
        )}
      >
        Intactic
      </span>
    </span>
  );
}
