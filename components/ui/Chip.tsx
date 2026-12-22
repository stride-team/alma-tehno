import { cn } from "@/lib/cn";
import { Icon } from "../icons/Icon";
import type { ReactNode } from "react";

export function Chip({ children, onRemove, active, onClick, className }: { children: ReactNode; onRemove?: () => void; active?: boolean; onClick?: () => void; className?: string }) {
  if (onRemove)
    return (
      <button
        type="button"
        onClick={onRemove}
        className={cn("group inline-flex h-9 items-center gap-1.5 rounded-full bg-carbon pl-4 pr-3 text-[13px] font-medium text-white transition hover:bg-red", className)}
      >
        {children}
        <Icon name="close" size={14} className="opacity-70 group-hover:opacity-100" />
        <span className="sr-only">Убрать фильтр</span>
      </button>
    );
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "inline-flex h-9 items-center rounded-full border px-4 text-[13px] font-medium transition",
        active ? "border-carbon bg-carbon text-white" : "border-line bg-white text-graphite hover:border-carbon",
        className,
      )}
    >
      {children}
    </button>
  );
}
