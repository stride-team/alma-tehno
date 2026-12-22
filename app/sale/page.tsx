import type { Metadata } from "next";
import { saleProducts, discountPercent } from "@/lib/catalog";
import { campaigns } from "@/data/campaigns";
import { CatalogShell } from "@/components/catalog/CatalogShell";
import { CampaignCard } from "@/components/promo/CampaignCard";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { AlmaRing } from "@/components/ui/Logo";
import { ApplianceVisual } from "@/components/product/ApplianceVisual";
import { pluralize } from "@/lib/specs";

export const metadata: Metadata = {
  title: "Акции и скидки на бытовую технику",
  description: "Скидки на холодильники, стиральные машины, телевизоры и встраиваемую технику в Alma Техно. Специальные предложения недели и комплекты со скидкой.",
  alternates: { canonical: "/sale" },
};

export default function SalePage() {
  const list = saleProducts();
  const maxDiscount = Math.max(0, ...list.map(discountPercent));
  return (
    <>
      <section className="relative overflow-hidden bg-carbon text-white">
        <div className="container-x relative pb-14 pt-6 md:pb-24 md:pt-8">
          <Breadcrumbs items={[{ href: "/sale", label: "Акции" }]} tone="light" />
          <p className="relative z-10 mt-10 text-[13px] font-semibold uppercase tracking-[0.2em] text-red md:mt-16">Специальные цены</p>
          <h1 className="relative z-10 mt-3 max-w-[11ch] font-display text-[clamp(44px,8vw,112px)] font-bold leading-[0.92] tracking-[-0.05em]">
            Акции и&nbsp;скидки
          </h1>
          <p className="relative z-10 mt-6 max-w-md text-[17px] leading-relaxed text-white/70">
            {list.length} {pluralize(list.length, ["товар", "товара", "товаров"])} со скидкой до {maxDiscount}% — цены действуют, пока товар есть в наличии.
          </p>
          <a href="#sale-products" className="relative z-10 mt-8 inline-flex h-12 items-center rounded-full bg-red px-6 text-[15px] font-semibold text-white transition hover:bg-red-deep">
            Смотреть товары со скидкой
          </a>
          <div
            className="pointer-events-none relative -mb-28 -mr-20 ml-auto mt-6 size-[300px] md:absolute md:right-[2%] md:top-1/2 md:m-0 md:size-[340px] lg:size-[460px] md:-translate-y-1/2"
            aria-hidden
          >
            <AlmaRing className="absolute inset-0 size-full" thickness={0.17} />
            <div className="absolute inset-[22%]">
              <ApplianceVisual kind="washer" finish="steel" />
            </div>
          </div>
        </div>
      </section>

      <section className="container-x py-12 md:py-16" aria-labelledby="campaigns-title">
        <h2 id="campaigns-title" className="font-display text-[clamp(28px,3.4vw,44px)] font-bold tracking-[-0.03em]">
          Текущие акции
        </h2>
        <ul className="mt-6 grid gap-4 md:grid-cols-3 md:gap-5">
          {campaigns.map((c) => (
            <li key={c.slug}>
              <CampaignCard c={c} count={c.productSlugs.length} className="h-full" />
            </li>
          ))}
        </ul>
      </section>

      <section id="sale-products" className="container-x scroll-mt-24 pb-24 md:pb-20" aria-labelledby="sale-title">
        <h2 id="sale-title" className="mb-6 font-display text-[clamp(28px,3.4vw,44px)] font-bold tracking-[-0.03em]">
          Все товары со скидкой
        </h2>
        <CatalogShell products={list} title="Товары со скидкой" />
      </section>
    </>
  );
}
