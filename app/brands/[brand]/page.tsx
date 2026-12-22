import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { activeBrands, getBrand, getCategory, productsByBrand } from "@/lib/catalog";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { AlmaRing } from "@/components/ui/Logo";
import { ApplianceVisual } from "@/components/product/ApplianceVisual";
import { ProductCard } from "@/components/product/ProductCard";
import { CatalogShell } from "@/components/catalog/CatalogShell";
import { pluralize } from "@/lib/specs";

type Params = Promise<{ brand: string }>;

export function generateStaticParams() {
  return activeBrands().map((b) => ({ brand: b.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { brand } = await params;
  const b = getBrand(brand);
  if (!b) return {};
  return {
    title: `${b.name} — бытовая техника в Бишкеке`,
    description: `Техника ${b.name} (${b.country}) в Alma Техно: ${productsByBrand(b.slug).length} моделей. ${b.description} Доставка, рассрочка, гарантия.`,
    alternates: { canonical: `/brands/${b.slug}` },
    openGraph: { title: `${b.name} — Alma Техно`, url: `/brands/${b.slug}` },
  };
}

export default async function BrandPage({ params }: { params: Params }) {
  const { brand } = await params;
  const b = getBrand(brand);
  if (!b) notFound();
  const list = productsByBrand(b.slug);
  const cats = Array.from(new Set(list.map((p) => p.category)))
    .map((s) => getCategory(s))
    .filter((c) => c !== undefined)
    .map((c) => ({ c, n: list.filter((p) => p.category === c.slug).length }));
  const sale = list.filter((p) => p.oldPrice);
  const hero = [...list].sort((a, b) => b.popularity - a.popularity)[0];

  return (
    <>
      <section className="relative overflow-hidden bg-carbon text-white">
        <div className="container-x relative grid gap-6 pb-12 pt-6 md:grid-cols-[1fr_380px] md:items-end md:pb-16 md:pt-8 lg:grid-cols-[1fr_440px]">
          <div className="relative z-10">
            <Breadcrumbs items={[{ href: "/brands", label: "Бренды" }, { href: `/brands/${b.slug}`, label: b.name }]} tone="light" />
            <p className="mt-10 text-[13px] font-semibold uppercase tracking-[0.2em] text-red md:mt-14">{b.country}</p>
            <h1 className="mt-2 font-display text-[clamp(56px,10vw,150px)] font-extrabold leading-[0.88] tracking-[-0.06em]">{b.name}</h1>
            <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-white/70">{b.description}</p>
            <p className="mt-4 text-[14px] text-white/50">
              {list.length} {pluralize(list.length, ["модель", "модели", "моделей"])} в каталоге
            </p>
          </div>
          {hero ? (
            <div className="relative mx-auto hidden aspect-square w-full max-w-[440px] md:block" aria-hidden>
              <AlmaRing className="absolute inset-0 size-full" glow thickness={0.15} />
              <div className="absolute inset-[18%]">
                <ApplianceVisual kind={hero.kind} finish={hero.finish} />
              </div>
            </div>
          ) : null}
        </div>
      </section>

      <nav aria-label={`Категории ${b.name}`} className="border-b border-line bg-porcelain">
        <ul className="container-x no-scrollbar flex gap-2 overflow-x-auto py-4">
          {cats.map(({ c, n }) => (
            <li key={c.slug} className="shrink-0">
              <Link
                href={`/catalog/${c.slug}?brand=${b.slug}`}
                className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-[14px] font-medium text-graphite transition hover:border-carbon hover:text-carbon"
              >
                {c.short}
                <span className="text-[12px] text-steel">{n}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {sale.length ? (
        <section className="container-x pt-10 md:pt-14" aria-labelledby="brand-sale">
          <h2 id="brand-sale" className="font-display text-[clamp(26px,3vw,40px)] font-bold tracking-[-0.03em]">
            {b.name} со скидкой
          </h2>
          <ul className="no-scrollbar -mx-4 mt-6 flex snap-x gap-3 overflow-x-auto px-4 pb-2 sm:gap-5 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0 xl:grid-cols-4">
            {sale.slice(0, 4).map((p) => (
              <li key={p.slug} className="w-[46%] shrink-0 snap-start md:w-auto">
                <ProductCard p={p} />
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section className="container-x py-10 pb-24 md:py-14 md:pb-20" aria-labelledby="brand-all">
        <h2 id="brand-all" className="mb-6 font-display text-[clamp(26px,3vw,40px)] font-bold tracking-[-0.03em]">
          Все товары {b.name}
        </h2>
        <CatalogShell products={list} title={`Все товары ${b.name}`} />
      </section>
    </>
  );
}
