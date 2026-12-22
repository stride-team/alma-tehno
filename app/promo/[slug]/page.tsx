import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { campaigns, getCampaign } from "@/data/campaigns";
import { getProductBySlug, discountPercent } from "@/lib/catalog";
import type { Product } from "@/lib/types";
import { waLink } from "@/data/site";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { AlmaRing } from "@/components/ui/Logo";
import { ApplianceVisual } from "@/components/product/ApplianceVisual";
import { ProductCard } from "@/components/product/ProductCard";
import { CampaignCard, campaignTheme } from "@/components/promo/CampaignCard";
import { ButtonLink } from "@/components/ui/Button";
import { WhatsAppIcon, Icon } from "@/components/icons/Icon";
import { pluralize } from "@/lib/specs";
import { cn } from "@/lib/cn";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return campaigns.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const c = getCampaign(slug);
  if (!c) return {};
  return {
    title: `${c.title} — акция`,
    description: `${c.subtitle}. ${c.description}`,
    alternates: { canonical: `/promo/${c.slug}` },
    openGraph: { title: c.title, description: c.subtitle, url: `/promo/${c.slug}` },
  };
}

export default async function PromoPage({ params }: { params: Params }) {
  const { slug } = await params;
  const c = getCampaign(slug);
  if (!c) notFound();
  const t = campaignTheme[c.theme];
  const list = c.productSlugs.map(getProductBySlug).filter((p): p is Product => Boolean(p));
  const maxDiscount = Math.max(0, ...list.map(discountPercent));
  const dark = c.theme !== "light";
  const others = campaigns.filter((x) => x.slug !== c.slug);
  const wa = waLink(`Здравствуйте! Интересует акция «${c.title}». Помогите подобрать технику.`);

  return (
    <>
      <section className={cn("relative overflow-hidden", t.bg, t.text)}>
        <div className="container-x relative grid gap-8 pb-12 pt-6 md:grid-cols-[1.05fr_1fr] md:items-center md:pb-20 md:pt-8">
          <div className="relative z-10">
            <Breadcrumbs items={[{ href: "/sale", label: "Акции" }, { href: `/promo/${c.slug}`, label: c.title }]} tone={dark ? "light" : "dark"} />
            <span className={cn("mt-10 inline-flex rounded-full px-3 py-1 text-[12px] font-semibold uppercase tracking-wider md:mt-16", t.pill)}>
              {maxDiscount ? `Скидки до ${maxDiscount}%` : "Специальное предложение"}
            </span>
            <h1 className="mt-4 max-w-[14ch] font-display text-[clamp(40px,6.4vw,92px)] font-bold leading-[0.95] tracking-[-0.045em]">{c.title}</h1>
            <p className={cn("mt-5 max-w-lg text-[18px] font-medium leading-snug", dark ? "text-white" : "text-carbon")}>{c.subtitle}</p>
            <p className={cn("mt-3 max-w-lg text-[15.5px] leading-relaxed", t.sub)}>{c.description}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="#promo-products" variant={c.theme === "red" ? "dark" : "primary"} size="lg">
                {list.length} {pluralize(list.length, ["товар", "товара", "товаров"])} в акции
              </ButtonLink>
              <ButtonLink href={wa} external variant={dark ? "outline-light" : "outline"} size="lg">
                <WhatsAppIcon size={20} /> Консультант
              </ButtonLink>
            </div>
          </div>

          {/* Композиция: кольцо + техника из акции */}
          <div className="relative mx-auto aspect-square w-full max-w-[340px] md:max-w-[560px]" aria-hidden>
            <AlmaRing
              className={cn("absolute inset-[4%] size-[92%]", c.theme === "red" && "opacity-30 mix-blend-multiply")}
              glow={c.theme === "dark"}
              thickness={0.15}
            />
            {c.theme === "red" ? <div className="absolute inset-[16%] rounded-full bg-white/10" /> : null}
            <div className="absolute inset-x-[2%] bottom-[16%] top-[14%] flex items-center justify-center">
              {c.kinds.map((k, i) => (
                <div
                  key={k}
                  className={cn(
                    "drop-shadow-2xl",
                    i === 0 ? "z-10 w-[50%]" : "w-[34%]",
                    i === 0 ? "order-2" : i === 1 ? "order-1 -mr-[6%] translate-y-[-6%]" : "order-3 -ml-[6%] translate-y-[-10%]",
                  )}
                >
                  <ApplianceVisual kind={k} finish={c.theme === "dark" ? (i === 0 ? "black" : "steel") : i === 0 ? "steel" : "white"} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="promo-products" className="container-x scroll-mt-24 py-12 md:py-16" aria-labelledby="promo-products-title">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="promo-products-title" className="font-display text-[clamp(28px,3.4vw,44px)] font-bold tracking-[-0.03em]">
            Товары акции
          </h2>
          <p className="text-[14px] text-steel">Цены указаны с учётом скидки</p>
        </div>
        <ul className="mt-6 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 md:grid-cols-3 xl:grid-cols-4">
          {list.map((p, i) => (
            <li key={p.slug}>
              <ProductCard p={p} priority={i < 4} />
            </li>
          ))}
        </ul>
      </section>

      <section className="container-x pb-12 md:pb-16" aria-label="Консультация">
        <div className="relative overflow-hidden rounded-3xl bg-carbon p-8 text-white md:flex md:items-center md:justify-between md:gap-10 md:p-12">
          <AlmaRing className="pointer-events-none absolute -right-16 -top-16 size-64 opacity-90" thickness={0.14} />
          <div className="relative max-w-xl">
            <h2 className="font-display text-[clamp(26px,3vw,40px)] font-bold leading-tight tracking-[-0.03em]">Поможем собрать выгодный комплект</h2>
            <p className="mt-3 text-[15.5px] leading-relaxed text-white/70">
              Напишите консультанту в WhatsApp: подберём технику по размерам ниши, бюджету и подскажем, как получить максимальную скидку.
            </p>
          </div>
          <ButtonLink href={wa} external size="lg" className="relative mt-6 md:mt-0">
            <WhatsAppIcon size={20} /> Написать в WhatsApp
          </ButtonLink>
        </div>
      </section>

      <section className="container-x pb-24 md:pb-20" aria-labelledby="other-promo-title">
        <div className="flex items-end justify-between gap-4">
          <h2 id="other-promo-title" className="font-display text-[clamp(24px,2.6vw,34px)] font-bold tracking-[-0.03em]">
            Другие акции
          </h2>
          <Link href="/sale" className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-carbon hover:text-red">
            Все скидки <Icon name="arrow-right" size={16} />
          </Link>
        </div>
        <ul className="mt-6 grid gap-4 md:grid-cols-2 md:gap-5">
          {others.map((o) => (
            <li key={o.slug}>
              <CampaignCard c={o} count={o.productSlugs.length} className="h-full min-h-[300px]" />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
