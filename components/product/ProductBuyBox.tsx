"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { Product } from "@/lib/types";
import { Price } from "../ui/Price";
import { Badge } from "../ui/Badge";
import { Icon, WhatsAppIcon } from "../icons/Icon";
import { useProductActions } from "./useProductActions";
import { brandName, discountPercent, getProductBySlug } from "@/lib/catalog";
import { formatPrice, formatSpec, specLabel } from "@/lib/specs";
import { stores } from "@/data/stores";
import { waLink } from "@/data/site";
import { useShop } from "@/store/shop";
import { ProductCard } from "./ProductCard";
import { useHydrated } from "@/lib/useHydrated";
import { cn } from "@/lib/cn";

const finishLabel: Record<Product["finish"], string> = {
  steel: "#C9CAC8",
  white: "#F4F4F2",
  black: "#1A1A1A",
  graphite: "#4A4C50",
  beige: "#E2D6C2",
};

export function ProductBuyBox({ p }: { p: Product }) {
  const a = useProductActions(p);
  const [qty, setQty] = useState(1);
  const off = discountPercent(p);
  const wa = waLink(`Здравствуйте! Интересует ${p.name} (арт. ${p.sku}) за ${formatPrice(p.price)}. Есть в наличии?`);
  const monthly = Math.ceil(p.price / 12 / 10) * 10;

  return (
    <div className="flex flex-col">
      <div className="flex flex-wrap items-center gap-2">
        <Link href={`/brands/${p.brand}`} className="text-[13px] font-semibold uppercase tracking-[0.18em] text-steel hover:text-red">
          {brandName(p.brand)}
        </Link>
        {p.isNew ? <Badge tone="dark">Новинка</Badge> : null}
        {off ? <Badge>Скидка {off}%</Badge> : null}
      </div>
      <h1 className="mt-3 font-display text-[clamp(26px,3vw,40px)] font-bold leading-[1.08] tracking-[-0.03em] text-carbon">{p.name}</h1>
      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] text-steel">
        <span>
          Артикул: <span className="font-medium text-graphite">{p.sku}</span>
        </span>
        <span>
          Модель: <span className="font-medium text-graphite">{p.model}</span>
        </span>
        {p.rating ? (
          <a href="#reviews" className="inline-flex items-center gap-1 text-graphite hover:text-red">
            <Icon name="star" size={15} fill="currentColor" className="text-red" />
            {p.rating.toFixed(1)} · {p.reviews} отзывов
          </a>
        ) : null}
      </div>

      <div className="mt-7 rounded-3xl bg-porcelain p-5 md:p-6">
        <Price value={p.price} old={p.oldPrice} size="xl" />
        <p className="mt-1 text-[13px] text-steel">
          или от <span className="font-semibold text-carbon">{formatPrice(monthly)}/мес</span> в рассрочку на 12 месяцев
        </p>

        {p.colors?.length ? (
          <div className="mt-5">
            <p className="mb-2 text-[13px] text-steel">Цвет</p>
            <div className="flex flex-wrap gap-2">
              {p.colors.map((c) => (
                <Link
                  key={c.name}
                  href={`/product/${c.slug}`}
                  aria-current={c.finish === p.finish ? "true" : undefined}
                  className={cn("flex items-center gap-2 rounded-full border bg-white py-1.5 pl-1.5 pr-4 text-[13px] font-medium", c.finish === p.finish ? "border-carbon" : "border-line hover:border-carbon/40")}
                >
                  <span className="size-6 rounded-full border border-black/10" style={{ background: finishLabel[c.finish] }} />
                  {c.name}
                </Link>
              ))}
            </div>
          </div>
        ) : null}

        <div className="mt-5 flex gap-2">
          <div className="flex h-14 items-center rounded-full border border-line bg-white">
            <button type="button" aria-label="Уменьшить количество" onClick={() => setQty((q) => Math.max(1, q - 1))} className="grid size-12 place-items-center text-carbon">
              <Icon name="minus" size={16} />
            </button>
            <span className="w-6 text-center font-semibold tabular-nums" aria-live="polite">
              {qty}
            </span>
            <button type="button" aria-label="Увеличить количество" onClick={() => setQty((q) => Math.min(20, q + 1))} className="grid size-12 place-items-center text-carbon">
              <Icon name="plus" size={16} />
            </button>
          </div>
          <motion.button
            type="button"
            whileTap={{ scale: 0.97 }}
            onClick={() => a.addToCart(qty)}
            className="relative flex h-14 flex-1 items-center justify-center gap-2 overflow-hidden rounded-full bg-red text-[16px] font-semibold text-white shadow-[0_14px_30px_-14px_rgba(237,16,23,0.9)] transition hover:bg-red-deep"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span key={a.inCart ? "in" : "out"} initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -20, opacity: 0 }} className="flex items-center gap-2">
                {a.inCart ? <Icon name="check" size={19} /> : <Icon name="bag" size={19} />}
                {a.inCart ? `В корзине · ${a.inCart} шт.` : "В корзину"}
              </motion.span>
            </AnimatePresence>
          </motion.button>
        </div>
        <div className="mt-2 grid grid-cols-[1fr_auto_auto] gap-2">
          <a href={wa} target="_blank" rel="noopener noreferrer" className="flex h-12 items-center justify-center gap-2 rounded-full bg-white text-[14.5px] font-semibold text-[#128C4A] ring-1 ring-line hover:ring-[#1FAF5A]">
            <WhatsAppIcon size={18} /> Уточнить в WhatsApp
          </a>
          <button
            type="button"
            onClick={a.toggleFav}
            aria-pressed={a.isFav}
            aria-label={a.isFav ? "Убрать из избранного" : "В избранное"}
            className={cn("grid size-12 place-items-center rounded-full bg-white ring-1 ring-line hover:ring-carbon", a.isFav && "text-red")}
          >
            <Icon name="heart" size={19} fill={a.isFav ? "currentColor" : "none"} />
          </button>
          <button
            type="button"
            onClick={a.toggleCompare}
            aria-pressed={a.isCompared}
            aria-label={a.isCompared ? "Убрать из сравнения" : "Сравнить"}
            className={cn("grid size-12 place-items-center rounded-full bg-white ring-1 ring-line hover:ring-carbon", a.isCompared && "text-red")}
          >
            <Icon name="compare" size={19} />
          </button>
        </div>
      </div>

      <div className="mt-6">
        <p className="mb-3 text-[13px] font-semibold uppercase tracking-[0.14em] text-carbon">Наличие в магазинах</p>
        <ul className="divide-y divide-line rounded-2xl border border-line">
          {stores.map((s) => {
            const n = p.stock[s.id] ?? 0;
            return (
              <li key={s.id} className="flex items-center justify-between gap-3 px-4 py-3 text-[14px]">
                <span>
                  <span className="block font-medium text-carbon">{s.city}</span>
                  <span className="text-[12.5px] text-steel">{s.address}</span>
                </span>
                <span className={cn("flex items-center gap-1.5 text-[13px] font-medium", n > 0 ? "text-emerald-700" : "text-steel")}>
                  <span className={cn("size-2 rounded-full", n > 3 ? "bg-emerald-500" : n > 0 ? "bg-amber-400" : "bg-steel/40")} />
                  {n > 3 ? "Много" : n > 0 ? `${n} шт.` : "Под заказ, 3–7 дней"}
                </span>
              </li>
            );
          })}
        </ul>
      </div>

      <dl className="mt-6 grid grid-cols-2 gap-3">
        {p.keySpecs.map((k) => (
          <div key={k} className="rounded-2xl border border-line p-4">
            <dt className="text-[12px] text-steel">{specLabel(k)}</dt>
            <dd className="mt-1 font-display text-lg font-semibold tracking-tight text-carbon">{formatSpec(k, p.specs[k])}</dd>
          </div>
        ))}
      </dl>

      <ul className="mt-6 grid gap-3 text-[14px] text-graphite sm:grid-cols-3">
        <li className="flex items-center gap-2">
          <Icon name="truck" size={20} className="text-red" /> Доставка 1–2 дня
        </li>
        <li className="flex items-center gap-2">
          <Icon name="shield" size={20} className="text-red" /> Гарантия {p.warrantyMonths} мес.
        </li>
        <li className="flex items-center gap-2">
          <Icon name="card" size={20} className="text-red" /> Рассрочка 0%
        </li>
      </ul>
    </div>
  );
}

/** Закреплённая кнопка покупки на мобильных */
export function StickyBuyBar({ p }: { p: Product }) {
  const a = useProductActions(p);
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <AnimatePresence>
      {show ? (
        <motion.div
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          exit={{ y: 100 }}
          transition={{ type: "spring", stiffness: 380, damping: 36 }}
          className="fixed inset-x-0 bottom-[calc(60px+env(safe-area-inset-bottom))] z-30 border-t border-line bg-white/95 px-4 py-3 backdrop-blur-xl md:bottom-0 lg:hidden"
        >
          <div className="mx-auto flex max-w-3xl items-center gap-3">
            <div className="min-w-0 flex-1">
              <p className="truncate text-[12.5px] text-steel">{p.name}</p>
              <Price value={p.price} size="sm" />
            </div>
            <a href={waLink(`Здравствуйте! Интересует ${p.name} (арт. ${p.sku}).`)} target="_blank" rel="noopener noreferrer" aria-label="Уточнить в WhatsApp" className="grid size-12 place-items-center rounded-full bg-[#1FAF5A] text-white">
              <WhatsAppIcon size={20} />
            </a>
            <button type="button" onClick={() => a.addToCart()} className="h-12 rounded-full bg-red px-6 text-[15px] font-semibold text-white">
              {a.inCart ? `В корзине · ${a.inCart}` : "В корзину"}
            </button>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

/** Запоминает просмотр и показывает «Недавно просмотренные» */
export function RecentlyViewed({ current }: { current: string }) {
  const hydrated = useHydrated();
  const recent = useShop((s) => s.recent);
  const push = useShop((s) => s.pushRecent);
  useEffect(() => {
    push(current);
  }, [current, push]);
  if (!hydrated) return null;
  const list = recent
    .filter((s) => s !== current)
    .map((s) => getProductBySlug(s))
    .filter((x): x is Product => !!x)
    .slice(0, 4);
  if (!list.length) return null;
  return (
    <section className="container-x py-14" aria-labelledby="recent-h">
      <h2 id="recent-h" className="mb-8 font-display text-3xl font-bold tracking-tight">
        Недавно просмотренные
      </h2>
      <ul className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 lg:grid-cols-4">
        {list.map((x) => (
          <li key={x.slug}>
            <ProductCard p={x} />
          </li>
        ))}
      </ul>
    </section>
  );
}

