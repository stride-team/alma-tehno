import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Icon } from "../icons/Icon";

export function SectionHeading({
  eyebrow,
  title,
  text,
  link,
  tone = "dark",
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  text?: ReactNode;
  link?: { href: string; label: string };
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <div className={cn("mb-10 flex flex-col gap-6 md:mb-14 md:flex-row md:items-end md:justify-between", className)}>
      <div className="max-w-3xl">
        {eyebrow ? (
          <p className={cn("mb-4 flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.22em]", tone === "dark" ? "text-red" : "text-red")}>
            <span className="inline-block size-2 rounded-full border-2 border-current" />
            {eyebrow}
          </p>
        ) : null}
        <h2 className={cn("h-section", tone === "dark" ? "text-carbon" : "text-white")}>{title}</h2>
        {text ? <p className={cn("mt-5 max-w-xl text-[17px] leading-relaxed", tone === "dark" ? "text-steel" : "text-white/60")}>{text}</p> : null}
      </div>
      {link ? (
        <Link
          href={link.href}
          className={cn(
            "group inline-flex shrink-0 items-center gap-3 text-[15px] font-semibold",
            tone === "dark" ? "text-carbon" : "text-white",
          )}
        >
          {link.label}
          <span className="grid size-10 place-items-center rounded-full border border-current/20 transition group-hover:border-red group-hover:bg-red group-hover:text-white">
            <Icon name="arrow-right" size={18} className="transition group-hover:translate-x-0.5" />
          </span>
        </Link>
      ) : null}
    </div>
  );
}
