import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { categories, getCategory, productsByCategory } from "@/lib/catalog";
import { CategoryHeader } from "@/components/catalog/CategoryHeader";
import { CatalogShell } from "@/components/catalog/CatalogShell";

type Params = Promise<{ category: string; sub: string }>;

export function generateStaticParams() {
  return categories.flatMap((c) => c.subcategories.map((s) => ({ category: c.slug, sub: s.slug })));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { category, sub } = await params;
  const c = getCategory(category);
  const s = c?.subcategories.find((x) => x.slug === sub);
  if (!c || !s) return {};
  return {
    title: `${c.short}: ${s.name.toLowerCase()} — купить в Бишкеке`,
    description: `${s.name} ${c.short.toLowerCase()} в Alma Техно. Цены в сомах, доставка, установка и рассрочка.`,
    alternates: { canonical: `/catalog/${c.slug}/${s.slug}` },
  };
}

export default async function SubCategoryPage({ params }: { params: Params }) {
  const { category, sub } = await params;
  const c = getCategory(category);
  const s = c?.subcategories.find((x) => x.slug === sub);
  if (!c || !s) notFound();
  const list = productsByCategory(c.slug, s.slug);
  return (
    <>
      <CategoryHeader
        title={`${c.short}: ${s.name.toLowerCase()}`}
        text={c.description}
        crumbs={[
          { href: "/catalog", label: "Каталог" },
          { href: `/catalog/${c.slug}`, label: c.short },
          { href: `/catalog/${c.slug}/${s.slug}`, label: s.name },
        ]}
        category={c}
        activeSub={s.slug}
        count={list.length}
      />
      <div className="container-x py-8 pb-20 md:py-10">
        <CatalogShell products={list} category={c} title={s.name} />
      </div>
    </>
  );
}
