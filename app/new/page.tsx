import type { Metadata } from "next";
import { newProducts, products } from "@/lib/catalog";
import { CategoryHeader } from "@/components/catalog/CategoryHeader";
import { CatalogShell } from "@/components/catalog/CatalogShell";

export const metadata: Metadata = {
  title: "Новинки бытовой техники",
  description: "Новые модели холодильников, стиральных машин, телевизоров, кондиционеров и техники для кухни в Alma Техно. Цены в сомах, доставка по Бишкеку.",
  alternates: { canonical: "/new" },
};

const MIN = 8;

/** Новинки: товары с отметкой isNew, дополненные последними поступлениями, если их мало */
function listNew() {
  const marked = newProducts();
  if (marked.length >= MIN) return marked;
  const rest = products
    .filter((p) => !p.isNew)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, MIN - marked.length);
  return [...marked, ...rest];
}

export default function NewPage() {
  const list = listNew();
  return (
    <>
      <CategoryHeader
        title="Новинки"
        text="Свежие поступления: модели этого сезона и последние новинки от Samsung, LG, Bosch и других брендов."
        crumbs={[{ href: "/new", label: "Новинки" }]}
        count={list.length}
      />
      <div className="container-x py-8 pb-24 md:py-10 md:pb-20">
        <CatalogShell products={list} title="Новинки" />
      </div>
    </>
  );
}
