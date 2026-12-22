"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export interface CartLine {
  slug: string;
  qty: number;
}

export type ToastKind = "cart" | "favorite" | "compare" | "info";
export interface Toast {
  id: number;
  kind: ToastKind;
  title: string;
  text?: string;
  href?: string;
}

interface ShopState {
  cart: CartLine[];
  favorites: string[];
  compare: string[];
  recent: string[];
  searchHistory: string[];
  addToCart: (slug: string, qty?: number) => void;
  addManyToCart: (slugs: string[]) => void;
  setQty: (slug: string, qty: number) => void;
  removeFromCart: (slug: string) => void;
  clearCart: () => void;
  toggleFavorite: (slug: string) => boolean;
  toggleCompare: (slug: string) => "added" | "removed" | "full";
  clearCompare: () => void;
  pushRecent: (slug: string) => void;
  pushSearch: (q: string) => void;
  clearSearchHistory: () => void;
}

export const COMPARE_LIMIT = 4;

export const useShop = create<ShopState>()(
  persist(
    (set, get) => ({
      cart: [],
      favorites: [],
      compare: [],
      recent: [],
      searchHistory: [],
      addToCart: (slug, qty = 1) =>
        set((s) => {
          const line = s.cart.find((l) => l.slug === slug);
          if (line) return { cart: s.cart.map((l) => (l.slug === slug ? { ...l, qty: Math.min(99, l.qty + qty) } : l)) };
          return { cart: [...s.cart, { slug, qty }] };
        }),
      addManyToCart: (slugs) => slugs.forEach((s) => get().addToCart(s)),
      setQty: (slug, qty) =>
        set((s) => ({
          cart: qty <= 0 ? s.cart.filter((l) => l.slug !== slug) : s.cart.map((l) => (l.slug === slug ? { ...l, qty: Math.min(99, qty) } : l)),
        })),
      removeFromCart: (slug) => set((s) => ({ cart: s.cart.filter((l) => l.slug !== slug) })),
      clearCart: () => set({ cart: [] }),
      toggleFavorite: (slug) => {
        const has = get().favorites.includes(slug);
        set((s) => ({ favorites: has ? s.favorites.filter((f) => f !== slug) : [slug, ...s.favorites] }));
        return !has;
      },
      toggleCompare: (slug) => {
        const list = get().compare;
        if (list.includes(slug)) {
          set({ compare: list.filter((c) => c !== slug) });
          return "removed";
        }
        if (list.length >= COMPARE_LIMIT) return "full";
        set({ compare: [...list, slug] });
        return "added";
      },
      clearCompare: () => set({ compare: [] }),
      pushRecent: (slug) => set((s) => ({ recent: [slug, ...s.recent.filter((r) => r !== slug)].slice(0, 12) })),
      pushSearch: (q) => {
        const v = q.trim();
        if (v.length < 2) return;
        set((s) => ({ searchHistory: [v, ...s.searchHistory.filter((h) => h.toLowerCase() !== v.toLowerCase())].slice(0, 8) }));
      },
      clearSearchHistory: () => set({ searchHistory: [] }),
    }),
    {
      name: "alma-shop",
      version: 1,
      storage: createJSONStorage(() => localStorage),
    },
  ),
);

interface UiState {
  toasts: Toast[];
  searchOpen: boolean;
  catalogOpen: boolean;
  pushToast: (t: Omit<Toast, "id">) => void;
  dismissToast: (id: number) => void;
  setSearchOpen: (v: boolean) => void;
  setCatalogOpen: (v: boolean) => void;
}

let toastId = 0;

export const useUi = create<UiState>()((set) => ({
  toasts: [],
  searchOpen: false,
  catalogOpen: false,
  pushToast: (t) => {
    const id = ++toastId;
    set((s) => ({ toasts: [...s.toasts.slice(-2), { ...t, id }] }));
    setTimeout(() => set((s) => ({ toasts: s.toasts.filter((x) => x.id !== id) })), 3200);
  },
  dismissToast: (id) => set((s) => ({ toasts: s.toasts.filter((x) => x.id !== id) })),
  setSearchOpen: (v) => set({ searchOpen: v }),
  setCatalogOpen: (v) => set({ catalogOpen: v }),
}));
