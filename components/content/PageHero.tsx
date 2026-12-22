import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";
import { AlmaRing } from "@/components/ui/Logo";
import { cn } from "@/lib/cn";

/** Шапка контентной страницы: светлая (porcelain) или тёмная (carbon) с фирменным кольцом */
export function PageHero({
  title,
  text,
  crumbs,
  eyebrow,
  tone = "light",
  art,
  children,
}: {
  title: ReactNode;
  text?: ReactNode;
  crumbs: Crumb[];
  eyebrow?: string;
  tone?: "light" | "dark";
  art?: ReactNode;
  children?: ReactNode;
}) {
  const dark = tone === "dark";
  return (
    <section className={cn("relative overflow-hidden", dark ? "bg-carbon text-white" : "border-b border-line bg-porcelain")}>
      <div className="container-x relative grid items-center gap-8 pb-10 pt-6 md:grid-cols-[1.25fr_1fr] md:pb-16 md:pt-8">
        <div className="relative z-10">
          <Breadcrumbs items={crumbs} tone={dark ? "light" : "dark"} />
          {eyebrow ? (
            <p className="mt-8 flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.22em] text-red">
              <span className="inline-block size-2 rounded-full border-2 border-current" />
              {eyebrow}
            </p>
          ) : null}
          <h1
            className={cn(
              "font-display text-[clamp(36px,5.6vw,80px)] font-bold leading-[0.96] tracking-[-0.045em]",
              eyebrow ? "mt-4" : "mt-8",
              dark ? "text-white" : "text-carbon",
            )}
          >
            {title}
          </h1>
          {text ? <p className={cn("mt-5 max-w-xl text-[17px] leading-relaxed", dark ? "text-white/65" : "text-steel")}>{text}</p> : null}
          {children ? <div className="mt-8 flex flex-wrap gap-3">{children}</div> : null}
        </div>
        <div className="relative hidden aspect-square w-full max-w-[420px] justify-self-end md:block" aria-hidden>
          <AlmaRing className="absolute inset-[6%] h-[88%] w-[88%] opacity-95" glow={dark} />
          {art ? <div className="absolute inset-0">{art}</div> : null}
        </div>
      </div>
    </section>
  );
}
