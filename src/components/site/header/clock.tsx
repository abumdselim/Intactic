"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Live local clock in square brackets — shared corporate utility detail,
 * used by both device header views.
 */
export function Clock({ className }: { className?: string }) {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const update = () =>
      setTime(
        new Date().toLocaleTimeString("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <span
      className={cn(
        "tabular-clock text-[11px] uppercase tracking-[0.18em] text-white/45",
        className
      )}
      suppressHydrationWarning
    >
      [ {time ?? "--:--:--"} ]
    </span>
  );
}
