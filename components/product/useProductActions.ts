"use client";

import { useShop, useUi, COMPARE_LIMIT } from "@/store/shop";
import type { Product } from "@/lib/types";
import { useHydrated } from "@/lib/useHydrated";

export function useProductActions(p: Product) {
  const hydrated = useHydrated();
  const isFav = useShop((s) => s.favorites.includes(p.slug)) && hydrated;
  const isCompared = useShop((s) => s.compare.includes(p.slug)) && hydrated;
  const inCart = useShop((s) => s.cart.find((l) => l.slug === p.slug)?.qty ?? 0);
  const toast = useUi((s) => s.pushToast);

  return {
    isFav,
    isCompared,
    inCart: hydrated ? inCart : 0,
    addToCart: (qty = 1) => {
      useShop.getState().addToCart(p.slug, qty);
      toast({ kind: "cart", title: "Добавлено в корзину", text: p.name, href: "/cart" });
    },
    toggleFav: () => {
      const added = useShop.getState().toggleFavorite(p.slug);
      toast({ kind: "favorite", title: added ? "Добавлено в избранное" : "Убрано из избранного", text: p.name, href: added ? "/favorites" : undefined });
    },
    toggleCompare: () => {
      const r = useShop.getState().toggleCompare(p.slug);
      if (r === "full") toast({ kind: "info", title: `Можно сравнить до ${COMPARE_LIMIT} товаров`, text: "Уберите один из товаров в сравнении", href: "/compare" });
      else toast({ kind: "compare", title: r === "added" ? "Добавлено к сравнению" : "Убрано из сравнения", text: p.name, href: r === "added" ? "/compare" : undefined });
    },
  };
}
