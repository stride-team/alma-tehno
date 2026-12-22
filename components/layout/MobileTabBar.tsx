"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useShop, useUi } from "@/store/shop";
import { Icon, type IconName } from "../icons/Icon";
import { useHydrated } from "@/lib/useHydrated";
import { cn } from "@/lib/cn";

export function MobileTabBar() {
  const pathname = usePathname();
  const hydrated = useHydrated();
  const cart = useShop((s) => s.cart.reduce((a, l) => a + l.qty, 0));
  const fav = useShop((s) => s.favorites.length);
  const setSearchOpen = useUi((s) => s.setSearchOpen);

  const items: { href?: string; label: string; icon: IconName; n?: number; onClick?: () => void; active: boolean }[] = [
    { href: "/", label: "Главная", icon: "home", active: pathname === "/" },
    { href: "/catalog", label: "Каталог", icon: "grid", active: pathname.startsWith("/catalog") },
    { label: "Поиск", icon: "search", onClick: () => setSearchOpen(true), active: pathname === "/search" },
    { href: "/favorites", label: "Избранное", icon: "heart", n: fav, active: pathname === "/favorites" },
    { href: "/cart", label: "Корзина", icon: "bag", n: cart, active: pathname === "/cart" || pathname === "/checkout" },
  ];

  return (
    <nav
      aria-label="Мобильная навигация"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl md:hidden"
    >
      <ul className="grid grid-cols-5">
        {items.map((it) => {
          const inner = (
            <>
              <span className="relative">
                <Icon name={it.icon} size={22} />
                {hydrated && it.n ? (
                  <span className="absolute -right-2 -top-1.5 grid h-4 min-w-4 place-items-center rounded-full bg-red px-1 text-[9px] font-bold text-white">{it.n}</span>
                ) : null}
              </span>
              <span>{it.label}</span>
            </>
          );
          const cls = cn("flex h-[60px] w-full flex-col items-center justify-center gap-1 text-[10.5px] font-medium", it.active ? "text-red" : "text-graphite");
          return (
            <li key={it.label}>
              {it.href ? (
                <Link href={it.href} className={cls} aria-current={it.active ? "page" : undefined}>
                  {inner}
                </Link>
              ) : (
                <button type="button" onClick={it.onClick} className={cls}>
                  {inner}
                </button>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
