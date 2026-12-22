import { formatPrice } from "@/lib/specs";
import { cn } from "@/lib/cn";

export function Price({ value, old, size = "md", className, tone = "dark" }: { value: number; old?: number; size?: "sm" | "md" | "lg" | "xl"; className?: string; tone?: "dark" | "light" }) {
  const sizes = { sm: "text-base", md: "text-lg", lg: "text-2xl", xl: "text-[clamp(28px,3.4vw,40px)]" };
  return (
    <span className={cn("inline-flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5", className)}>
      <span className={cn("font-display font-bold tracking-tight tabular-nums", sizes[size], old ? "text-red" : tone === "dark" ? "text-carbon" : "text-white")}>
        {formatPrice(value)}
      </span>
      {old ? (
        <span className={cn("text-steel line-through tabular-nums", size === "xl" ? "text-lg" : "text-sm")}>
          <span className="sr-only">Старая цена: </span>
          {formatPrice(old)}
        </span>
      ) : null}
    </span>
  );
}
