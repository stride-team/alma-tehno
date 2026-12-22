import { cn } from "@/lib/cn";
import type { ReactNode } from "react";

export function Badge({ tone = "red", children, className }: { tone?: "red" | "dark" | "light" | "green"; children: ReactNode; className?: string }) {
  const tones = {
    red: "bg-red text-white",
    dark: "bg-carbon text-white",
    light: "bg-white text-carbon border border-line",
    green: "bg-emerald-50 text-emerald-700",
  };
  return (
    <span className={cn("inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide leading-none", tones[tone], className)}>
      {children}
    </span>
  );
}
