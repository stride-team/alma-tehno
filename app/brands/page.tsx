import type { Metadata } from "next";
import Link from "next/link";
import { activeBrands, getCategory, productsByBrand } from "@/lib/catalog";
import { CategoryHeader } from "@/components/catalog/CategoryHeader";
import { Icon } from "@/components/icons/Icon";
import { pluralize } from "@/lib/specs";

export const metadata: Metadata = {
  title: "Бренды бытовой техники",
  description: "Samsung, LG, Bosch, Beko, Electrolux, Haier, Midea и другие бренды в Alma Техно. Официальная гарантия, доставка по Бишкеку и Кара-Балте.",
  alternates: { canonical: "/brands" },
};

export default function BrandsPage() {
  const list = activeBrands()
    .map((b) => {
      const items = productsByBrand(b.slug);
      const cats = Array.from(new Set(items.map((p) => p.category)))
        .map((s) => getCategory(s))
        .filter((c) => c !== undefined);
      return { b, count: items.length, cats };
    })
    .sort((a, b) => b.count - a.count);

  return (
    <>
      <CategoryHeader
        title="Бренды"
        text="Работаем с проверенными производителями. Выберите бренд, чтобы увидеть все его модели в нашем каталоге."
        crumbs={[{ href: "/brands", label: "Бренды" }]}
        count={list.length}
      />
      <section className="container-x py-10 pb-24 md:pb-20" aria-label="Список брендов">
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {list.map(({ b, count, cats }) => (
            <li key={b.slug}>
              <Link
                href={`/brands/${b.slug}`}
                className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white p-6 transition duration-300 hover:border-carbon hover:bg-carbon hover:text-white"
              >
                <span className="flex items-start justify-between gap-3">
                  <span className="text-[12px] font-medium uppercase tracking-[0.16em] text-steel group-hover:text-white/60">{b.country}</span>
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-porcelain text-carbon transition group-hover:bg-red group-hover:text-white">
                    <Icon name="arrow-up-right" size={16} />
                  </span>
                </span>
                <span className="mt-8 block font-display text-[clamp(34px,3.2vw,46px)] font-extrabold leading-none tracking-[-0.05em]">{b.name}</span>
                <span className="mt-3 text-[14px] text-steel group-hover:text-white/70">
                  {count} {pluralize(count, ["модель", "модели", "моделей"])}
                </span>
                <span className="mt-6 flex flex-wrap gap-1.5 pt-1">
                  {cats.slice(0, 4).map((c) => (
                    <span key={c.slug} className="rounded-full bg-porcelain px-2.5 py-1 text-[12px] font-medium text-graphite group-hover:bg-white/10 group-hover:text-white/85">
                      {c.short}
                    </span>
                  ))}
                  {cats.length > 4 ? (
                    <span className="rounded-full px-2 py-1 text-[12px] font-medium text-steel group-hover:text-white/60">+{cats.length - 4}</span>
                  ) : null}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
