"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import { parseIntent, popularQueries, searchBrands, searchCategories, searchProducts } from "@/lib/search";
import { categories } from "@/lib/catalog";
import { useShop } from "@/store/shop";
import { ProductCard } from "../product/ProductCard";
import { ApplianceVisual } from "../product/ApplianceVisual";
import { Icon } from "../icons/Icon";
import { AlmaRing } from "../ui/Logo";
import { pluralize } from "@/lib/specs";

export function SearchResults() {
  const sp = useSearchParams();
  const router = useRouter();
  const q = (sp.get("q") ?? "").trim();
  const [value, setValue] = useState(q);
  const pushSearch = useShop((s) => s.pushSearch);

  useEffect(() => setValue(q), [q]);

  const results = useMemo(() => searchProducts(q, 48), [q]);
  const intent = useMemo(() => (q ? parseIntent(q) : null), [q]);
  const cats = useMemo(() => searchCategories(q).slice(0, 6), [q]);
  const brands = useMemo(() => searchBrands(q).slice(0, 4), [q]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const v = value.trim();
    if (!v) return;
    pushSearch(v);
    router.push(`/search?q=${encodeURIComponent(v)}`);
  };

  const empty = q.length >= 2 && !results.length && !cats.length && !brands.length;

  return (
    <>
      <section className="border-b border-line bg-porcelain">
        <div className="container-x pb-8 pt-8 md:pb-10 md:pt-12">
          <h1 className="font-display text-[clamp(30px,4.4vw,60px)] font-bold leading-[1] tracking-[-0.04em] text-carbon">
            {q ? (
              <>
                Результаты по&nbsp;запросу <span className="text-red">«{q}»</span>
              </>
            ) : (
              "Поиск по каталогу"
            )}
          </h1>
          <form role="search" onSubmit={submit} className="mt-6 flex max-w-2xl items-center gap-2 rounded-full border border-line bg-white p-1.5 pl-5 focus-within:border-carbon">
            <Icon name="search" size={20} className="shrink-0 text-steel" />
            <label htmlFor="search-page-input" className="sr-only">
              Поиск товаров
            </label>
            <input
              id="search-page-input"
              type="search"
              inputMode="search"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder="Например, стиралка 8 кг"
              className="h-11 min-w-0 flex-1 bg-transparent text-[16px] text-carbon outline-none placeholder:text-steel/70"
            />
            <button type="submit" className="h-11 shrink-0 rounded-full bg-carbon px-5 text-[15px] font-semibold text-white transition hover:bg-graphite">
              Найти
            </button>
          </form>
          {q ? (
            <p className="mt-4 text-[14px] text-steel" aria-live="polite">
              {results.length
                ? `Найдено ${results.length} ${pluralize(results.length, ["товар", "товара", "товаров"])}`
                : "Товары не найдены"}
            </p>
          ) : null}
        </div>
      </section>

      <div className="container-x py-8 pb-24 md:py-10 md:pb-20">
        {intent ? (
          <Link href={intent.href} className="group mb-6 flex items-center gap-4 rounded-3xl bg-carbon p-4 text-white md:p-5">
            <span className="relative grid size-14 shrink-0 place-items-center">
              <AlmaRing className="absolute inset-0 size-full" thickness={0.14} />
              <span className="size-8">
                <ApplianceVisual kind={intent.category.kind} finish="steel" shadow={false} />
              </span>
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[12px] uppercase tracking-[0.18em] text-white/55">Подобрали фильтры в каталоге</span>
              <span className="block truncate font-display text-[19px] font-semibold md:text-[22px]">{intent.label}</span>
            </span>
            <span className="hidden text-[14px] font-semibold text-white/80 sm:inline">Открыть</span>
            <Icon name="arrow-right" className="shrink-0 transition group-hover:translate-x-1" />
          </Link>
        ) : null}

        {cats.length || brands.length ? (
          <nav aria-label="Категории и бренды" className="mb-8 flex flex-wrap gap-2">
            {cats.map((c) => (
              <Link key={c.slug} href={`/catalog/${c.slug}`} className="inline-flex items-center gap-2 rounded-full bg-porcelain px-4 py-2 text-[14px] font-medium text-carbon transition hover:bg-line">
                <Icon name="grid" size={15} className="text-steel" /> {c.name}
              </Link>
            ))}
            {brands.map((b) => (
              <Link key={b.slug} href={`/brands/${b.slug}`} className="rounded-full border border-line px-4 py-2 text-[14px] font-medium text-carbon transition hover:border-carbon">
                Бренд {b.name}
              </Link>
            ))}
          </nav>
        ) : null}

        {results.length ? (
          <ul className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 md:grid-cols-3 xl:grid-cols-4">
            {results.map((p, i) => (
              <li key={p.slug}>
                <ProductCard p={p} priority={i < 4} />
              </li>
            ))}
          </ul>
        ) : null}

        {empty || !q || q.length < 2 ? (
          <div className="mx-auto max-w-3xl py-6 text-center md:py-10">
            {empty ? (
              <>
                <p className="font-display text-[clamp(24px,3vw,36px)] font-bold tracking-[-0.03em] text-carbon">Ничего не нашлось</p>
                <p className="mt-3 text-[16px] leading-relaxed text-steel">
                  Проверьте написание или попробуйте другой запрос. Можно искать по названию, бренду, модели или артикулу.
                </p>
              </>
            ) : (
              <p className="text-[16px] text-steel">Введите название товара, бренд, модель или артикул.</p>
            )}
            <p className="mt-8 text-[11px] font-semibold uppercase tracking-[0.2em] text-steel">Популярные запросы</p>
            <ul className="mt-3 flex flex-wrap justify-center gap-2">
              {popularQueries.map((p) => (
                <li key={p}>
                  <Link href={`/search?q=${encodeURIComponent(p)}`} className="inline-flex rounded-full border border-line px-4 py-2 text-[14px] text-graphite transition hover:border-carbon hover:text-carbon">
                    {p}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-10 text-[11px] font-semibold uppercase tracking-[0.2em] text-steel">Категории</p>
            <ul className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-6">
              {categories.slice(0, 12).map((c) => (
                <li key={c.slug}>
                  <Link href={`/catalog/${c.slug}`} className="flex flex-col items-center rounded-2xl bg-porcelain p-3 text-[12.5px] font-medium text-carbon transition hover:bg-line">
                    <span className="block aspect-square w-3/4">
                      <ApplianceVisual kind={c.kind} finish="steel" shadow={false} />
                    </span>
                    <span className="mt-1 leading-tight">{c.short}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </>
  );
}
