import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { categories, getCategory, productsByCategory } from "@/lib/catalog";
import { CategoryHeader } from "@/components/catalog/CategoryHeader";
import { CatalogShell } from "@/components/catalog/CatalogShell";
import { site } from "@/data/site";

type Params = Promise<{ category: string }>;

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { category } = await params;
  const c = getCategory(category);
  if (!c) return {};
  return {
    title: `${c.name} — купить в Бишкеке`,
    description: `${c.description} Цены в сомах, доставка по Бишкеку и Кара-Балте, рассрочка. ${site.name}.`,
    alternates: { canonical: `/catalog/${c.slug}` },
    openGraph: { title: `${c.name} — ${site.name}`, url: `/catalog/${c.slug}` },
  };
}

export default async function CategoryPage({ params }: { params: Params }) {
  const { category } = await params;
  const c = getCategory(category);
  if (!c) notFound();
  const list = productsByCategory(c.slug);
  return (
    <>
      <CategoryHeader
        title={c.name}
        text={c.description}
        crumbs={[{ href: "/catalog", label: "Каталог" }, { href: `/catalog/${c.slug}`, label: c.short }]}
        category={c}
        count={list.length}
      />
      <div className="container-x py-8 pb-20 md:py-10">
        <CatalogShell products={list} category={c} title={c.name} />
      </div>
    </>
  );
}
