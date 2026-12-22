import Link from "next/link";
import type { Category } from "@/lib/types";
import { Breadcrumbs, type Crumb } from "../ui/Breadcrumbs";
import { ApplianceVisual } from "../product/ApplianceVisual";
import { cn } from "@/lib/cn";

export function CategoryHeader({
  title,
  text,
  crumbs,
  category,
  activeSub,
  count,
}: {
  title: string;
  text?: string;
  crumbs: Crumb[];
  category?: Category;
  activeSub?: string;
  count?: number;
}) {
  return (
    <section className="relative overflow-hidden border-b border-line bg-porcelain">
      <div className="container-x relative grid items-end gap-6 pb-8 pt-6 md:grid-cols-[1fr_auto] md:pb-10 md:pt-8">
        <div className="relative z-10 min-w-0">
          <Breadcrumbs items={crumbs} />
          <h1 className="mt-5 font-display text-[clamp(30px,5.2vw,72px)] hyphens-auto break-words font-bold leading-[0.98] tracking-[-0.04em] text-carbon">
            {title}
            {count !== undefined ? <sup className="ml-2 align-super text-[0.3em] font-semibold tracking-normal text-red">{count}</sup> : null}
          </h1>
          {text ? <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-steel">{text}</p> : null}
          {category ? (
            <nav aria-label="Подкатегории" className="no-scrollbar -mx-1 mt-6 flex gap-2 overflow-x-auto px-1">
              <Link
                href={`/catalog/${category.slug}`}
                className={cn(
                  "shrink-0 rounded-full border px-4 py-2 text-[14px] font-medium transition",
                  !activeSub ? "border-carbon bg-carbon text-white" : "border-line bg-white text-graphite hover:border-carbon",
                )}
              >
                Все
              </Link>
              {category.subcategories.map((s) => (
                <Link
                  key={s.slug}
                  href={`/catalog/${category.slug}/${s.slug}`}
                  className={cn(
                    "shrink-0 rounded-full border px-4 py-2 text-[14px] font-medium transition",
                    activeSub === s.slug ? "border-carbon bg-carbon text-white" : "border-line bg-white text-graphite hover:border-carbon",
                  )}
                >
                  {s.name}
                </Link>
              ))}
            </nav>
          ) : null}
        </div>
        {category ? (
          <div className="pointer-events-none absolute -bottom-6 right-0 hidden size-[260px] md:block lg:right-10 lg:size-[300px]" aria-hidden>
            <div className="absolute inset-6 rounded-full border-[26px] border-red/90" />
            <div className="absolute inset-0">
              <ApplianceVisual kind={category.kind} finish="steel" />
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
