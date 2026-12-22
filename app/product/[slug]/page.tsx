import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { brandName, companionProducts, getCategory, getProductBySlug, products, similarProducts, subName } from "@/lib/catalog";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ProductGallery } from "@/components/product/ProductGallery";
import { ProductBuyBox, RecentlyViewed, StickyBuyBar } from "@/components/product/ProductBuyBox";
import { ProductCard } from "@/components/product/ProductCard";
import { DimensionsDiagram } from "@/components/product/DimensionsDiagram";
import { AccordionItem } from "@/components/ui/Accordion";
import { Icon } from "@/components/icons/Icon";
import { site } from "@/data/site";
import { formatPrice } from "@/lib/specs";
import { totalStock } from "@/lib/catalog";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProductBySlug(slug);
  if (!p) return {};
  const title = `${p.name} — цена ${formatPrice(p.price)}`;
  return {
    title,
    description: `${p.name} (${p.model}) в Бишкеке по цене ${formatPrice(p.price)}. ${p.description.slice(0, 110)} Доставка, рассрочка, гарантия ${p.warrantyMonths} мес.`,
    alternates: { canonical: `/product/${p.slug}` },
    openGraph: { title, url: `/product/${p.slug}`, type: "website" },
  };
}

const sectionNav = [
  { id: "overview", label: "Обзор" },
  { id: "specs", label: "Характеристики" },
  { id: "size", label: "Размеры" },
  { id: "kit", label: "Комплектация" },
  { id: "warranty", label: "Гарантия" },
  { id: "reviews", label: "Отзывы" },
];

export default async function ProductPage({ params }: { params: Params }) {
  const { slug } = await params;
  const p = getProductBySlug(slug);
  if (!p) notFound();
  const cat = getCategory(p.category)!;
  const similar = similarProducts(p);
  const companions = companionProducts(p);

  const ld = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    sku: p.sku,
    mpn: p.model,
    description: p.description,
    image: `${site.url}/product/${p.slug}/opengraph-image`,
    brand: { "@type": "Brand", name: brandName(p.brand) },
    category: cat.name,
    ...(p.rating ? { aggregateRating: { "@type": "AggregateRating", ratingValue: p.rating, reviewCount: p.reviews } } : {}),
    offers: {
      "@type": "Offer",
      url: `${site.url}/product/${p.slug}`,
      priceCurrency: "KGS",
      price: p.price,
      availability: totalStock(p) > 0 ? "https://schema.org/InStock" : "https://schema.org/BackOrder",
      itemCondition: "https://schema.org/NewCondition",
      seller: { "@type": "Organization", name: site.name },
    },
  };

  return (
    <>
      <div className="container-x pt-5 md:pt-7">
        <Breadcrumbs
          items={[
            { href: "/catalog", label: "Каталог" },
            { href: `/catalog/${cat.slug}`, label: cat.short },
            { href: `/catalog/${cat.slug}/${p.sub}`, label: subName(cat.slug, p.sub) },
            { href: `/product/${p.slug}`, label: p.model },
          ]}
        />
      </div>

      <section className="container-x grid gap-8 py-6 md:py-8 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <ProductGallery p={p} />
        </div>
        <ProductBuyBox p={p} />
      </section>

      <nav aria-label="Разделы товара" className="sticky top-16 z-20 mt-6 border-y border-line bg-white/90 backdrop-blur lg:top-[76px]">
        <div className="container-x no-scrollbar flex gap-6 overflow-x-auto">
          {sectionNav.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="shrink-0 py-4 text-[14px] font-medium text-graphite hover:text-red">
              {s.label}
            </a>
          ))}
        </div>
      </nav>

      <section id="overview" className="bg-carbon py-16 text-white md:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <p className="mb-4 text-[12px] font-semibold uppercase tracking-[0.22em] text-red">Обзор</p>
            <h2 className="h-section">{p.model}</h2>
            <p className="mt-6 max-w-lg text-[17px] leading-relaxed text-white/70">{p.description}</p>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {p.features.map((f, i) => (
              <li key={f.title} className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
                <span className="font-display text-sm font-bold text-red">0{i + 1}</span>
                <h3 className="mt-3 font-display text-xl font-semibold tracking-tight">{f.title}</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-white/60">{f.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="specs" className="container-x py-16 md:py-20">
        <div className="grid gap-10 lg:grid-cols-[320px_1fr]">
          <h2 className="font-display text-3xl font-bold tracking-tight">Характеристики</h2>
          <div>
            {p.fullSpecs.map((g, gi) => (
              <AccordionItem key={g.group} title={g.group} defaultOpen={gi === 0}>
                <dl className="divide-y divide-line">
                  {g.items.map(([k, v]) => (
                    <div key={k} className="grid grid-cols-2 gap-4 py-3 text-[14.5px]">
                      <dt className="text-steel">{k}</dt>
                      <dd className="font-medium text-carbon">{v}</dd>
                    </div>
                  ))}
                </dl>
              </AccordionItem>
            ))}
          </div>
        </div>
      </section>

      <section id="size" className="border-t border-line bg-white py-16 md:py-20">
        <div className="container-x">
          <h2 className="mb-10 font-display text-3xl font-bold tracking-tight">Размеры и установка</h2>
          <DimensionsDiagram p={p} />
        </div>
      </section>

      <section className="container-x grid gap-6 py-16 md:grid-cols-2 md:py-20">
        <div id="kit" className="rounded-3xl bg-porcelain p-7 md:p-10">
          <Icon name="box" size={28} className="text-red" />
          <h2 className="mt-4 font-display text-2xl font-bold tracking-tight">Комплектация</h2>
          <ul className="mt-5 space-y-2.5">
            {p.kit.map((k) => (
              <li key={k} className="flex items-center gap-3 text-[15px] text-graphite">
                <Icon name="check" size={16} className="text-red" /> {k}
              </li>
            ))}
          </ul>
        </div>
        <div id="warranty" className="rounded-3xl bg-carbon p-7 text-white md:p-10">
          <Icon name="shield" size={28} className="text-red" />
          <h2 className="mt-4 font-display text-2xl font-bold tracking-tight">Гарантия {p.warrantyMonths} месяцев</h2>
          <p className="mt-4 text-[15px] leading-relaxed text-white/65">
            Официальная гарантия производителя {brandName(p.brand)}. Обслуживание — в авторизованных сервисных центрах Кыргызстана. Возврат и обмен в течение {site.warranty.returnDays} дней при сохранении товарного вида.
          </p>
          <Link href="/warranty" className="mt-6 inline-flex items-center gap-2 text-[15px] font-semibold hover:text-red">
            Условия гарантии <Icon name="arrow-right" size={17} />
          </Link>
        </div>
      </section>

      <section id="reviews" className="container-x pb-16">
        <div className="flex flex-col items-start gap-6 rounded-3xl border border-line p-7 md:flex-row md:items-center md:p-10">
          <div className="flex-1">
            <h2 className="font-display text-2xl font-bold tracking-tight">Отзывы покупателей</h2>
            {p.rating ? (
              <p className="mt-2 flex items-center gap-2 text-[15px] text-graphite">
                <span className="flex text-red">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Icon key={i} name="star" size={18} fill={i < Math.round(p.rating!) ? "currentColor" : "none"} />
                  ))}
                </span>
                <span className="font-semibold">{p.rating.toFixed(1)}</span> на основе {p.reviews} оценок покупателей
              </p>
            ) : (
              <p className="mt-2 text-[15px] text-steel">У этой модели пока нет отзывов. Купили её в Alma? Расскажите о впечатлениях в Instagram.</p>
            )}
          </div>
          <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center gap-2 rounded-full border border-line px-6 text-[15px] font-semibold hover:border-carbon">
            Оставить отзыв <Icon name="external" size={16} />
          </a>
        </div>
      </section>

      {similar.length ? (
        <section className="bg-porcelain py-16 md:py-20" aria-labelledby="similar-h">
          <div className="container-x">
            <h2 id="similar-h" className="mb-8 font-display text-3xl font-bold tracking-tight">
              Аналогичные товары
            </h2>
            <ul className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 lg:grid-cols-4">
              {similar.map((x) => (
                <li key={x.slug}>
                  <ProductCard p={x} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {companions.length ? (
        <section className="container-x py-16 md:py-20" aria-labelledby="comp-h">
          <h2 id="comp-h" className="mb-8 font-display text-3xl font-bold tracking-tight">
            Совместимая техника
          </h2>
          <ul className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 lg:grid-cols-4">
            {companions.map((x) => (
              <li key={x.slug}>
                <ProductCard p={x} />
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <RecentlyViewed current={p.slug} />
      <StickyBuyBar p={p} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </>
  );
}
