import Link from "next/link";
import { site } from "@/data/site";
import { cn } from "@/lib/cn";

export interface Crumb {
  href: string;
  label: string;
}

export function Breadcrumbs({ items, tone = "dark", className }: { items: Crumb[]; tone?: "dark" | "light"; className?: string }) {
  const all = [{ href: "/", label: "Главная" }, ...items];
  const ld = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.label, item: `${site.url}${c.href}` })),
  };
  return (
    <nav aria-label="Хлебные крошки" className={cn("text-[13px]", className)}>
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {all.map((c, i) => (
          <li key={c.href} className="flex items-center gap-2">
            {i > 0 ? <span className={tone === "dark" ? "text-steel/60" : "text-white/40"}>/</span> : null}
            {i === all.length - 1 ? (
              <span aria-current="page" className={tone === "dark" ? "text-steel" : "text-white/60"}>
                {c.label}
              </span>
            ) : (
              <Link href={c.href} className={cn("transition", tone === "dark" ? "text-graphite hover:text-red" : "text-white/80 hover:text-white")}>
                {c.label}
              </Link>
            )}
          </li>
        ))}
      </ol>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </nav>
  );
}
