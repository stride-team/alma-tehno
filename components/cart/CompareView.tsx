"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useShop, useUi, COMPARE_LIMIT } from "@/store/shop";
import { useHydrated } from "@/lib/useHydrated";
import { brandName, categoryName, getProductBySlug, totalStock } from "@/lib/catalog";
import { formatPrice, formatSpec, pluralize, specLabel } from "@/lib/specs";
import { ApplianceVisual } from "@/components/product/ApplianceVisual";
import { Price } from "@/components/ui/Price";
import { Tabs } from "@/components/ui/Tabs";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Skeleton } from "@/components/ui/Skeleton";
import { Icon } from "@/components/icons/Icon";
import { EmptyState } from "./EmptyState";
import { cn } from "@/lib/cn";
import type { Product } from "@/lib/types";

interface Row {
  key: string;
  label: string;
  values: string[];
  /** Сырые значения для сравнения «одинаковые / разные» */
  raw: string[];
  render?: (p: Product, i: number) => ReactNode;
}

const stockText = (p: Product) => {
  const n = totalStock(p);
  return n > 3 ? "В наличии" : n > 0 ? "Осталось мало" : "Под заказ";
};

function buildRows(list: Product[]): Row[] {
  const base: Row[] = [
    {
      key: "price",
      label: "Цена",
      values: list.map((p) => formatPrice(p.price)),
      raw: list.map((p) => String(p.price)),
      render: (p) => <Price value={p.price} old={p.oldPrice} size="sm" className="flex-col !gap-0 [&>span]:whitespace-nowrap" />,
    },
    { key: "brand", label: "Бренд", values: list.map((p) => brandName(p.brand)), raw: list.map((p) => p.brand) },
    { key: "stock", label: "Наличие", values: list.map(stockText), raw: list.map(stockText) },
    { key: "warranty", label: "Гарантия", values: list.map((p) => `${p.warrantyMonths} мес.`), raw: list.map((p) => String(p.warrantyMonths)) },
    {
      key: "dims",
      label: "Габариты (Ш×В×Г)",
      values: list.map((p) => `${p.dimensions.w} × ${p.dimensions.h} × ${p.dimensions.d} см`),
      raw: list.map((p) => `${p.dimensions.w}x${p.dimensions.h}x${p.dimensions.d}`),
    },
    { key: "weight", label: "Вес", values: list.map((p) => `${p.dimensions.weight} кг`), raw: list.map((p) => String(p.dimensions.weight)) },
  ];
  const keys: string[] = [];
  list.forEach((p) => Object.keys(p.specs).forEach((k) => !keys.includes(k) && keys.push(k)));
  const specRows: Row[] = keys.map((k) => ({
    key: `spec-${k}`,
    label: specLabel(k),
    values: list.map((p) => formatSpec(k, p.specs[k])),
    raw: list.map((p) => formatSpec(k, p.specs[k])),
  }));
  return [...base, ...specRows];
}

const isDiff = (r: Row) => new Set(r.raw).size > 1;

function ProductHead({ p, compact = false }: { p: Product; compact?: boolean }) {
  const addToCart = useShop((s) => s.addToCart);
  const toggleCompare = useShop((s) => s.toggleCompare);
  const inCart = useShop((s) => s.cart.some((l) => l.slug === p.slug));
  const toast = useUi((s) => s.pushToast);
  const add = () => {
    addToCart(p.slug);
    toast({ kind: "cart", title: "Добавлено в корзину", text: p.name, href: "/cart" });
  };
  const remove = () => {
    toggleCompare(p.slug);
    toast({ kind: "compare", title: "Убрано из сравнения", text: p.name });
  };
  return (
    <div className={cn("relative flex h-full flex-col", compact ? "flex-row items-center gap-3" : "gap-3")}>
      <button
        type="button"
        onClick={remove}
        aria-label={`Убрать из сравнения: ${p.name}`}
        title="Убрать из сравнения"
        className={cn(
          "absolute right-0 top-0 z-[2] grid place-items-center rounded-full bg-white text-steel shadow-sm transition hover:text-red",
          compact ? "hidden" : "size-9",
        )}
      >
        <Icon name="close" size={16} />
      </button>
      <Link
        href={`/product/${p.slug}`}
        tabIndex={compact ? -1 : undefined}
        aria-hidden={compact || undefined}
        className={cn("relative block shrink-0 overflow-hidden rounded-2xl bg-porcelain", compact ? "size-12 rounded-xl" : "h-36 w-full md:h-48")}
      >
        <span className="absolute inset-[10%]">
          <ApplianceVisual kind={p.kind} finish={p.finish} shadow={!compact} />
        </span>
      </Link>
      <div className="flex min-w-0 flex-1 flex-col">
        {!compact ? <span className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-steel">{brandName(p.brand)}</span> : null}
        <Link
          href={`/product/${p.slug}`}
          tabIndex={compact ? -1 : undefined}
          className={cn("font-medium leading-snug transition hover:text-red", compact ? "line-clamp-1 text-[13px]" : "mt-1 line-clamp-2 text-[14.5px]")}
        >
          {p.name}
        </Link>
        {compact ? (
          <span className="text-[13px] font-bold tabular-nums">{formatPrice(p.price)}</span>
        ) : (
          <div className="mt-auto flex flex-col items-start gap-2 pt-3 sm:flex-row sm:items-end sm:justify-between">
            <Price value={p.price} old={p.oldPrice} size="sm" className="flex-col !gap-0 [&>span]:whitespace-nowrap" />
            <button
              type="button"
              onClick={add}
              aria-label={`Добавить в корзину: ${p.name}`}
              className={cn(
                "grid size-10 shrink-0 place-items-center rounded-full text-white transition-colors",
                inCart ? "bg-carbon" : "bg-red hover:bg-red-deep",
              )}
            >
              <Icon name={inCart ? "check" : "bag"} size={17} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export function CompareView() {
  const hydrated = useHydrated();
  const compare = useShop((s) => s.compare);
  const clearCompare = useShop((s) => s.clearCompare);
  const reduce = useReducedMotion();
  const [onlyDiff, setOnlyDiff] = useState(false);
  const [cat, setCat] = useState<string>("");

  const all = useMemo(() => compare.map(getProductBySlug).filter((p): p is Product => !!p), [compare]);
  const cats = useMemo(() => {
    const m = new Map<string, number>();
    all.forEach((p) => m.set(p.category, (m.get(p.category) ?? 0) + 1));
    return [...m.entries()].map(([value, n]) => ({ value, label: `${categoryName(value)} · ${n}` }));
  }, [all]);
  const activeCat = cats.some((c) => c.value === cat) ? cat : (cats[0]?.value ?? "");
  const list = useMemo(() => (cats.length > 1 ? all.filter((p) => p.category === activeCat) : all), [all, cats.length, activeCat]);
  const rows = useMemo(() => buildRows(list), [list]);
  const shown = onlyDiff && list.length > 1 ? rows.filter(isDiff) : rows;

  // Синхронизация горизонтальной прокрутки таблицы и «липкой» шапки
  const bodyRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const headRowRef = useRef<HTMLDivElement>(null);
  const [stuck, setStuck] = useState(false);
  const [top, setTop] = useState(0);

  const sectionRef = useRef<HTMLElement>(null);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      // Шапка сайта может сворачиваться при прокрутке — меряем её фактический нижний край
      const hb = Math.max(0, document.querySelector("header")?.getBoundingClientRect().bottom ?? 0);
      setTop((t) => (Math.abs(t - hb) > 0.5 ? hb : t));
      const row = headRowRef.current?.getBoundingClientRect();
      const sec = sectionRef.current?.getBoundingClientRect();
      setStuck(!!row && !!sec && row.bottom < hb && sec.bottom > hb + 120);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [hydrated, list.length]);

  const onBodyScroll = () => {
    if (stickyRef.current && bodyRef.current) stickyRef.current.scrollLeft = bodyRef.current.scrollLeft;
  };

  if (!hydrated)
    return (
      <div className="container-x py-8" aria-busy="true" aria-label="Загрузка сравнения">
        <div className="grid grid-cols-[140px_repeat(3,1fr)] gap-4">
          <Skeleton className="h-64" />
          <Skeleton className="h-64" />
          <Skeleton className="h-64" />
          <Skeleton className="h-64" />
        </div>
        <Skeleton className="mt-6 h-96" />
      </div>
    );

  if (!all.length)
    return (
      <div className="container-x py-8 md:py-12">
        <EmptyState
          icon="compare"
          title="Добавьте товары к сравнению"
          text={
            <>
              Нажмите на значок сравнения на карточке товара — можно сравнить до {COMPARE_LIMIT} моделей бок о бок: цену, габариты, гарантию и
              характеристики. Удобнее всего сравнивать модели одной категории.
            </>
          }
        />
      </div>
    );

  const n = list.length;
  const gridStyle = {
    gridTemplateColumns: `var(--first-col) repeat(${n}, minmax(var(--col), 1fr))`,
    minWidth: `calc(var(--first-col) + ${n} * var(--col))`,
  } as CSSProperties;
  const vars = { "--first-col": "clamp(100px, 22vw, 240px)", "--col": "clamp(136px, 34vw, 260px)" } as CSSProperties;
  const diffCount = rows.filter(isDiff).length;

  return (
    <div className="container-x py-8 md:py-10" style={vars}>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <p className="text-[15px] text-steel">
          {all.length} из {COMPARE_LIMIT} {pluralize(COMPARE_LIMIT, ["товара", "товаров", "товаров"])} в сравнении
          {cats.length > 1 ? " · выберите категорию, чтобы сравнивать похожие модели" : null}
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <label className="inline-flex cursor-pointer items-center gap-3 rounded-full bg-porcelain py-2 pl-2 pr-4 text-[14px] font-medium">
            <input type="checkbox" className="peer sr-only" checked={onlyDiff} onChange={(e) => setOnlyDiff(e.target.checked)} disabled={n < 2} />
            <span
              aria-hidden
              className="relative h-6 w-10 rounded-full bg-line transition-colors peer-checked:bg-red peer-focus-visible:ring-2 peer-focus-visible:ring-red peer-focus-visible:ring-offset-2 after:absolute after:left-0.5 after:top-0.5 after:size-5 after:rounded-full after:bg-white after:shadow after:transition-transform peer-checked:after:translate-x-4"
            />
            Показать только различия
            {n > 1 ? <span className="text-steel">({diffCount})</span> : null}
          </label>
          <ButtonLink href="/catalog" variant="outline" size="sm">
            <Icon name="plus" size={16} /> Добавить товар
          </ButtonLink>
          <Button variant="ghost" size="sm" onClick={() => window.confirm("Очистить список сравнения?") && clearCompare()}>
            <Icon name="trash" size={16} /> Очистить
          </Button>
        </div>
      </div>

      {cats.length > 1 ? <Tabs label="Категории в сравнении" tabs={cats} value={activeCat} onChange={setCat} className="mb-6" /> : null}

      <section ref={sectionRef} aria-label="Таблица сравнения" className="relative">
        {/* Компактная липкая шапка — появляется, когда основная уходит за край экрана */}
        <div className="sticky z-20 h-0" style={{ top }}>
          <div
            ref={stickyRef}
            aria-hidden={!stuck}
            className={cn(
              "no-scrollbar overflow-x-hidden border-b border-line bg-white/95 shadow-[0_12px_24px_-18px_rgba(11,11,11,0.35)] backdrop-blur transition-opacity duration-200",
              stuck ? "opacity-100" : "pointer-events-none opacity-0",
            )}
            inert={!stuck}
          >
            <div className="grid" style={gridStyle}>
              <div className="sticky left-0 z-[1] flex items-center bg-white/95 py-3 pr-3 text-[12.5px] font-semibold text-steel">
                {n} {pluralize(n, ["модель", "модели", "моделей"])}
              </div>
              {list.map((p) => (
                <div key={p.slug} className="px-2 py-3 md:px-3">
                  <ProductHead p={p} compact />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div ref={bodyRef} onScroll={onBodyScroll} className="overflow-x-auto overscroll-x-contain" tabIndex={0} aria-label="Прокрутите таблицу по горизонтали">
          <div role="table" aria-label="Сравнение характеристик" aria-colcount={n + 1}>
            <div role="rowgroup">
              <div role="row" ref={headRowRef} className="grid" style={gridStyle}>
                <div role="columnheader" className="sticky left-0 z-[3] flex items-end bg-white pb-4 pr-3 text-[13px] text-steel">
                  <span className="sr-only">Характеристика</span>
                  <span aria-hidden className="hidden md:block">
                    Различия подсвечены <span className="ml-1 inline-block size-2.5 rounded-full bg-red/70 align-middle" />
                  </span>
                </div>
                <AnimatePresence initial={false} mode="popLayout">
                  {list.map((p) => (
                    <motion.div
                      role="columnheader"
                      key={p.slug}
                      layout={!reduce}
                      initial={reduce ? false : { opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: reduce ? 1 : 0.95 }}
                      transition={{ duration: 0.3 }}
                      className="px-2 pb-4 md:px-3"
                    >
                      <ProductHead p={p} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>
            <div role="rowgroup">
              {shown.length ? (
                shown.map((r) => {
                  const diff = n > 1 && isDiff(r);
                  return (
                    <div role="row" key={r.key} className="group grid border-t border-line" style={gridStyle}>
                      <div
                        role="rowheader"
                        className="sticky left-0 z-[1] flex items-start gap-2 bg-white py-3.5 pr-3 text-[13px] font-medium text-steel md:text-[14px]"
                      >
                        {diff ? <span aria-hidden className="mt-[7px] size-1.5 shrink-0 rounded-full bg-red" /> : null}
                        <span>{r.label}</span>
                        {diff ? <span className="sr-only">(различается)</span> : null}
                      </div>
                      {list.map((p, i) => (
                        <div
                          role="cell"
                          key={p.slug}
                          className={cn(
                            "px-2 py-3.5 text-[14px] text-carbon transition-colors md:px-3 md:text-[15px]",
                            diff && "bg-red/[0.04] font-semibold",
                          )}
                        >
                          {r.render ? r.render(p, i) : r.values[i]}
                        </div>
                      ))}
                    </div>
                  );
                })
              ) : (
                <div role="row" className="border-t border-line py-10 text-center text-[15px] text-steel">
                  <div role="cell">Все характеристики у выбранных моделей совпадают.</div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {all.length < COMPARE_LIMIT ? (
        <p className="mt-8 rounded-2xl bg-porcelain p-5 text-[14px] text-graphite">
          Можно добавить ещё {COMPARE_LIMIT - all.length} {pluralize(COMPARE_LIMIT - all.length, ["модель", "модели", "моделей"])}.{" "}
          <Link href={list[0] ? `/catalog/${list[0].category}` : "/catalog"} className="font-semibold text-red hover:underline">
            {list[0] ? `Смотреть ${categoryName(list[0].category).toLowerCase()}` : "Перейти в каталог"}
          </Link>
        </p>
      ) : null}
    </div>
  );
}
