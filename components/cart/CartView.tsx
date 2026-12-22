"use client";

import Link from "next/link";
import { useMemo } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useShop, useUi } from "@/store/shop";
import { useHydrated } from "@/lib/useHydrated";
import { brandName, companionProducts, popularProducts } from "@/lib/catalog";
import { orderLines, orderText } from "@/lib/order";
import { formatPrice, pluralize } from "@/lib/specs";
import { site, waLink } from "@/data/site";
import { ApplianceVisual } from "@/components/product/ApplianceVisual";
import { ProductCard, StockLabel } from "@/components/product/ProductCard";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Skeleton } from "@/components/ui/Skeleton";
import { Icon, WhatsAppIcon } from "@/components/icons/Icon";
import { EmptyState } from "./EmptyState";
import type { Product } from "@/lib/types";

function QtyStepper({ p, qty }: { p: Product; qty: number }) {
  const setQty = useShop((s) => s.setQty);
  return (
    <div className="inline-flex h-11 items-center rounded-full border border-line bg-white" role="group" aria-label={`Количество: ${p.name}`}>
      <button
        type="button"
        onClick={() => setQty(p.slug, Math.max(1, qty - 1))}
        disabled={qty <= 1}
        aria-label="Уменьшить количество"
        className="grid size-11 place-items-center rounded-full text-carbon transition hover:text-red disabled:text-steel/40"
      >
        <Icon name="minus" size={16} />
      </button>
      <span className="w-8 text-center text-[15px] font-semibold tabular-nums" aria-live="polite">
        {qty}
      </span>
      <button
        type="button"
        onClick={() => setQty(p.slug, qty + 1)}
        disabled={qty >= 99}
        aria-label="Увеличить количество"
        className="grid size-11 place-items-center rounded-full text-carbon transition hover:text-red disabled:text-steel/40"
      >
        <Icon name="plus" size={16} />
      </button>
    </div>
  );
}

function CartSkeleton() {
  return (
    <div className="container-x grid gap-8 py-8 lg:grid-cols-[1fr_380px]" aria-busy="true" aria-label="Загрузка корзины">
      <div className="space-y-4">
        {[0, 1].map((i) => (
          <Skeleton key={i} className="h-40 rounded-3xl" />
        ))}
      </div>
      <Skeleton className="h-80 rounded-3xl" />
    </div>
  );
}

export function CartView() {
  const hydrated = useHydrated();
  const cart = useShop((s) => s.cart);
  const removeFromCart = useShop((s) => s.removeFromCart);
  const clearCart = useShop((s) => s.clearCart);
  const toast = useUi((s) => s.pushToast);
  const reduce = useReducedMotion();

  const lines = useMemo(() => orderLines(cart), [cart]);
  const count = lines.reduce((a, l) => a + l.qty, 0);
  const full = lines.reduce((a, l) => a + (l.product.oldPrice ?? l.product.price) * l.qty, 0);
  const subtotal = lines.reduce((a, l) => a + l.product.price * l.qty, 0);
  const discount = full - subtotal;
  // TODO: требует подтверждения клиента — условия доставки из data/site.ts
  const freeFrom = site.delivery.freeFrom;
  const delivery = subtotal >= freeFrom ? 0 : site.delivery.priceCity;
  const left = Math.max(0, freeFrom - subtotal);
  const total = subtotal + delivery;

  const suggestions = useMemo(() => {
    const inCart = new Set(cart.map((l) => l.slug));
    const cartLines = orderLines(cart);
    const cartCats = new Set(cartLines.map((l) => l.product.category));
    // Сначала сопутствующие из других категорий, затем популярные — без товаров из корзины
    const pool = cartLines.flatMap((l) => companionProducts(l.product, 6)).filter((p) => !cartCats.has(p.category));
    const popular = popularProducts(24);
    const out: Product[] = [];
    for (const p of [...pool, ...popular.filter((p) => !cartCats.has(p.category)), ...popular]) {
      if (!inCart.has(p.slug) && !out.some((x) => x.slug === p.slug)) out.push(p);
      if (out.length >= 4) break;
    }
    return out;
  }, [cart]);

  if (!hydrated) return <CartSkeleton />;

  if (!lines.length)
    return (
      <div className="container-x py-8 md:py-12">
        <EmptyState icon="bag" title="Корзина пока пуста" text="Загляните в каталог или начните с самых популярных моделей — добавленные товары появятся здесь.">
          <ButtonLink href="/catalog" size="lg">
            Перейти в каталог <Icon name="arrow-right" size={18} />
          </ButtonLink>
          <ButtonLink href="/favorites" size="lg" variant="outline">
            Избранное
          </ButtonLink>
        </EmptyState>
        <section className="mt-16" aria-labelledby="pop-h">
          <h2 id="pop-h" className="mb-6 font-display text-[clamp(26px,3vw,40px)] font-bold tracking-[-0.03em]">
            Популярное сейчас
          </h2>
          <ul className="grid grid-cols-2 gap-x-3 gap-y-8 md:gap-x-5 lg:grid-cols-4">
            {popularProducts(4).map((p) => (
              <li key={p.slug}>
                <ProductCard p={p} />
              </li>
            ))}
          </ul>
        </section>
      </div>
    );

  const remove = (p: Product) => {
    removeFromCart(p.slug);
    toast({ kind: "info", title: "Товар удалён из корзины", text: p.name });
  };

  const onClear = () => {
    if (window.confirm("Очистить корзину? Все товары будут удалены.")) clearCart();
  };

  return (
    <div className="container-x py-8 pb-28 md:py-10 lg:pb-10">
      <p className="mb-6 text-[15px] text-steel">
        {count} {pluralize(count, ["товар", "товара", "товаров"])} на сумму <span className="font-semibold text-carbon">{formatPrice(subtotal)}</span>
      </p>
      <div className="grid items-start gap-8 lg:grid-cols-[1fr_380px] xl:gap-12">
        <section aria-label="Товары в корзине">
          <ul className="border-t border-line">
            <AnimatePresence initial={false}>
              {lines.map(({ product: p, qty }) => (
                <motion.li
                  key={p.slug}
                  layout={!reduce}
                  initial={reduce ? false : { opacity: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, height: 0 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden border-b border-line"
                >
                  <div className="grid grid-cols-[88px_1fr] gap-4 py-5 sm:grid-cols-[128px_1fr] md:gap-6 md:py-6">
                    <Link href={`/product/${p.slug}`} className="relative block aspect-square overflow-hidden rounded-2xl bg-porcelain" tabIndex={-1} aria-hidden>
                      <span className="absolute inset-[10%]">
                        <ApplianceVisual kind={p.kind} finish={p.finish} shadow={false} />
                      </span>
                    </Link>
                    <div className="grid min-w-0 gap-4 md:grid-cols-[1fr_auto_auto] md:items-center md:gap-6">
                      <div className="min-w-0">
                        <div className="flex items-center gap-3">
                          <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-steel">{brandName(p.brand)}</span>
                          <StockLabel p={p} />
                        </div>
                        <h3 className="mt-1 text-[15px] font-medium leading-snug md:text-[17px]">
                          <Link href={`/product/${p.slug}`} className="line-clamp-2 transition hover:text-red">
                            {p.name}
                          </Link>
                        </h3>
                        <p className="mt-1 text-[12.5px] text-steel">Арт. {p.sku}</p>
                        <p className="mt-2 text-[13.5px] text-graphite">
                          <span className="font-semibold tabular-nums">{formatPrice(p.price)}</span>
                          <span className="text-steel"> / шт.</span>
                          {p.oldPrice ? <span className="ml-2 text-steel line-through tabular-nums">{formatPrice(p.oldPrice)}</span> : null}
                        </p>
                      </div>
                      <div className="flex items-center justify-between gap-3 md:contents">
                        <QtyStepper p={p} qty={qty} />
                        <div className="text-right md:w-36">
                          <span className="block font-display text-lg font-bold tracking-tight tabular-nums md:text-xl">{formatPrice(p.price * qty)}</span>
                          {p.oldPrice ? (
                            <span className="block text-[12.5px] font-medium text-red tabular-nums">−{formatPrice((p.oldPrice - p.price) * qty)}</span>
                          ) : null}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="-mt-3 flex justify-end pb-4 md:-mt-4">
                    <button
                      type="button"
                      onClick={() => remove(p)}
                      className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[13px] font-medium text-steel transition hover:bg-porcelain hover:text-red"
                    >
                      <Icon name="trash" size={16} /> Удалить
                      <span className="sr-only">: {p.name}</span>
                    </button>
                  </div>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <Link href="/catalog" className="inline-flex items-center gap-2 text-[14px] font-semibold text-carbon transition hover:text-red">
              <Icon name="chevron-left" size={16} /> Продолжить покупки
            </Link>
            <Button variant="ghost" size="sm" onClick={onClear}>
              <Icon name="trash" size={16} /> Очистить корзину
            </Button>
          </div>
        </section>

        <aside aria-labelledby="sum-h" className="rounded-3xl bg-porcelain p-6 md:p-8 lg:sticky lg:top-28">
          <h2 id="sum-h" className="font-display text-2xl font-bold tracking-tight">
            Ваш заказ
          </h2>
          <dl className="mt-6 space-y-3 text-[15px]">
            <div className="flex justify-between gap-4">
              <dt className="text-steel">Товары ({count})</dt>
              <dd className="tabular-nums">{formatPrice(full)}</dd>
            </div>
            {discount > 0 ? (
              <div className="flex justify-between gap-4">
                <dt className="text-steel">Скидка</dt>
                <dd className="font-semibold text-red tabular-nums">−{formatPrice(discount)}</dd>
              </div>
            ) : null}
            <div className="flex justify-between gap-4">
              <dt className="text-steel">Доставка по Бишкеку</dt>
              <dd className={delivery ? "tabular-nums" : "font-semibold text-emerald-700"}>{delivery ? formatPrice(delivery) : "Бесплатно"}</dd>
            </div>
          </dl>
          <div className="mt-5 rounded-2xl bg-white p-4">
            {left > 0 ? (
              <p className="text-[13.5px] text-graphite">
                До бесплатной доставки осталось <span className="font-semibold text-carbon">{formatPrice(left)}</span>
              </p>
            ) : (
              <p className="flex items-center gap-2 text-[13.5px] font-medium text-emerald-700">
                <Icon name="truck" size={18} /> Доставка по Бишкеку бесплатно
              </p>
            )}
            <div
              className="mt-3 h-1.5 overflow-hidden rounded-full bg-line"
              role="progressbar"
              aria-label="Прогресс до бесплатной доставки"
              aria-valuemin={0}
              aria-valuemax={freeFrom}
              aria-valuenow={Math.min(subtotal, freeFrom)}
            >
              <motion.div
                className="h-full origin-left rounded-full bg-red"
                initial={false}
                animate={{ scaleX: Math.min(1, subtotal / freeFrom) }}
                transition={{ duration: reduce ? 0 : 0.6, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>
          </div>
          <div className="mt-6 flex items-baseline justify-between gap-4 border-t border-line pt-5">
            <span className="text-[15px] font-semibold">Итого</span>
            <span className="font-display text-[32px] font-bold leading-none tracking-tight tabular-nums">{formatPrice(total)}</span>
          </div>
          <div className="mt-6 grid gap-3">
            <ButtonLink href="/checkout" size="lg" className="w-full">
              Оформить заказ <Icon name="arrow-right" size={18} />
            </ButtonLink>
            <ButtonLink href={waLink(orderText({ items: cart }))} external variant="outline" size="lg" className="w-full">
              <WhatsAppIcon size={20} className="text-[#25D366]" /> Отправить корзину в WhatsApp
            </ButtonLink>
          </div>
          <ul className="mt-6 space-y-2 text-[13px] text-steel">
            <li className="flex gap-2">
              <Icon name="card" size={18} className="shrink-0" /> Рассрочка на {site.installment.months.join(" / ")} мес. {site.installment.note}
            </li>
            <li className="flex gap-2">
              <Icon name="shield" size={18} className="shrink-0" /> Официальная гарантия, возврат в течение {site.warranty.returnDays} дней
            </li>
          </ul>
        </aside>
      </div>

      <div className="fixed inset-x-0 bottom-[calc(60px+env(safe-area-inset-bottom))] z-30 md:bottom-0 border-t border-line bg-white/95 px-4 py-3 backdrop-blur lg:hidden">
        <div className="mx-auto flex max-w-xl items-center justify-between gap-3">
          <div className="min-w-0">
            <span className="block text-[12px] text-steel">Итого, {count} {pluralize(count, ["товар", "товара", "товаров"])}</span>
            <span className="block font-display text-lg font-bold leading-tight tabular-nums">{formatPrice(total)}</span>
          </div>
          <ButtonLink href="/checkout" className="shrink-0">
            Оформить <Icon name="arrow-right" size={16} />
          </ButtonLink>
        </div>
      </div>

      {suggestions.length ? (
        <section className="mt-16 md:mt-24" aria-labelledby="need-h">
          <h2 id="need-h" className="mb-6 font-display text-[clamp(26px,3vw,40px)] font-bold tracking-[-0.03em]">
            Вам может понадобиться
          </h2>
          <ul className="grid grid-cols-2 gap-x-3 gap-y-8 md:gap-x-5 lg:grid-cols-4">
            {suggestions.map((p) => (
              <li key={p.slug}>
                <ProductCard p={p} />
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}
