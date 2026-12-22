import type { Metadata } from "next";
import Link from "next/link";
import { categories, products, productsByCategory } from "@/lib/catalog";
import { CategoryHeader } from "@/components/catalog/CategoryHeader";
import { CatalogShell } from "@/components/catalog/CatalogShell";
import { ApplianceVisual } from "@/components/product/ApplianceVisual";

export const metadata: Metadata = {
  title: "Каталог бытовой техники",
  description: "Весь каталог Alma Техно: холодильники, стиральные машины, встраиваемая техника, телевизоры, кондиционеры и мелкая техника с доставкой по Бишкеку.",
  alternates: { canonical: "/catalog" },
};

export default function CatalogPage() {
  return (
    <>
      <CategoryHeader title="Каталог техники" text="12 категорий, проверенные бренды и честные цены в сомах." crumbs={[{ href: "/catalog", label: "Каталог" }]} count={products.length} />
      <section className="container-x py-10" aria-label="Категории">
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {categories.map((c) => (
            <li key={c.slug}>
              <Link href={`/catalog/${c.slug}`} className="group flex h-full flex-col rounded-2xl bg-porcelain p-4 transition hover:bg-carbon hover:text-white">
                <span className="mx-auto block aspect-square w-3/4 transition duration-500 group-hover:scale-105">
                  <ApplianceVisual kind={c.kind} finish="steel" shadow={false} />
                </span>
                <span className="mt-2 text-[14px] font-semibold leading-tight">{c.short}</span>
                <span className="text-[12px] text-steel group-hover:text-white/60">{productsByCategory(c.slug).length} моделей</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <section className="container-x pb-20" aria-label="Все товары">
        <h2 className="mb-6 font-display text-3xl font-bold tracking-tight">Все товары</h2>
        <CatalogShell products={products} title="Все товары" />
      </section>
    </>
  );
}
