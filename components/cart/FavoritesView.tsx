"use client";

import { useMemo } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useShop, useUi } from "@/store/shop";
import { useHydrated } from "@/lib/useHydrated";
import { getProductBySlug, popularProducts } from "@/lib/catalog";
import { formatPrice, pluralize } from "@/lib/specs";
import { ProductCard } from "@/components/product/ProductCard";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Skeleton } from "@/components/ui/Skeleton";
import { Icon } from "@/components/icons/Icon";
import { EmptyState } from "./EmptyState";
import type { Product } from "@/lib/types";

export function FavoritesView() {
  const hydrated = useHydrated();
  const favorites = useShop((s) => s.favorites);
  const addManyToCart = useShop((s) => s.addManyToCart);
  const toast = useUi((s) => s.pushToast);
  const reduce = useReducedMotion();

  const items = useMemo(() => favorites.map(getProductBySlug).filter((p): p is Product => !!p), [favorites]);
  const sum = items.reduce((a, p) => a + p.price, 0);

  if (!hydrated)
    return (
      <div className="container-x grid grid-cols-2 gap-3 py-8 md:gap-5 lg:grid-cols-4" aria-busy="true" aria-label="Загрузка избранного">
        {[0, 1, 2, 3].map((i) => (
          <Skeleton key={i} className="aspect-[4/6] rounded-[22px]" />
        ))}
      </div>
    );

  if (!items.length)
    return (
      <div className="container-x py-8 md:py-12">
        <EmptyState
          icon="heart"
          title="В избранном пока пусто"
          text="Нажмите на сердечко на карточке товара, чтобы сохранить модель и вернуться к ней позже — список хранится на этом устройстве."
        />
        <section className="mt-16" aria-labelledby="fav-pop-h">
          <h2 id="fav-pop-h" className="mb-6 font-display text-[clamp(26px,3vw,40px)] font-bold tracking-[-0.03em]">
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

  const addAll = () => {
    addManyToCart(items.map((p) => p.slug));
    toast({ kind: "cart", title: "Избранное добавлено в корзину", text: `${items.length} ${pluralize(items.length, ["товар", "товара", "товаров"])}`, href: "/cart" });
  };
  const clear = () => {
    if (!window.confirm("Очистить избранное?")) return;
    const { toggleFavorite } = useShop.getState();
    items.forEach((p) => toggleFavorite(p.slug));
  };

  return (
    <div className="container-x py-8 md:py-10">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <p className="text-[15px] text-steel">
          {items.length} {pluralize(items.length, ["товар", "товара", "товаров"])} на сумму <span className="font-semibold text-carbon">{formatPrice(sum)}</span>
        </p>
        <div className="flex flex-wrap gap-2">
          <Button onClick={addAll}>
            <Icon name="bag" size={18} /> Добавить всё в корзину
          </Button>
          <ButtonLink href="/compare" variant="outline">
            <Icon name="compare" size={18} /> Сравнение
          </ButtonLink>
          <Button variant="ghost" onClick={clear}>
            <Icon name="trash" size={18} /> Очистить
          </Button>
        </div>
      </div>
      <ul className="grid grid-cols-2 gap-x-3 gap-y-8 md:gap-x-5 lg:grid-cols-4">
        <AnimatePresence initial={false}>
          {items.map((p) => (
            <motion.li
              key={p.slug}
              layout={!reduce}
              initial={reduce ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: reduce ? 1 : 0.94 }}
              transition={{ duration: 0.3 }}
            >
              <ProductCard p={p} />
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </div>
  );
}
