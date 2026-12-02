import Image from "next/image";
import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <Image
      src="/brand/intactic-mark.png"
      alt=""
      aria-hidden="true"
      width={912}
      height={1003}
      className={cn("h-7 w-auto", className)}
    />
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
    <Image
      src={tone === "light" ? "/brand/intactic-logo-white.png" : "/brand/intactic-logo-dark.png"}
      alt="Intactic"
      width={6367}
      height={1044}
      priority
      className={cn("h-[20px] w-auto sm:h-[22px] md:h-6 lg:h-7", className)}
    />
  );
}
