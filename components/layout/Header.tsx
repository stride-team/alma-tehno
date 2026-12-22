"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "../ui/Logo";
import { Icon, WhatsAppIcon } from "../icons/Icon";
import { headerNav } from "@/data/categories";
import { site, waLink } from "@/data/site";
import { stores } from "@/data/stores";
import { useShop, useUi } from "@/store/shop";
import { useHydrated } from "@/lib/useHydrated";
import { cn } from "@/lib/cn";
import { MegaMenu } from "./MegaMenu";

function CountBadge({ n }: { n: number }) {
  if (!n) return null;
  return (
    <span className="absolute -right-0.5 -top-0.5 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-red px-1 text-[10px] font-bold text-white tabular-nums">
      {n > 99 ? "99+" : n}
    </span>
  );
}

export function Header() {
  const [compact, setCompact] = useState(false);
  const [city, setCity] = useState(stores[0].city);
  const pathname = usePathname();
  const hydrated = useHydrated();
  const cartCount = useShop((s) => s.cart.reduce((a, l) => a + l.qty, 0));
  const favCount = useShop((s) => s.favorites.length);
  const cmpCount = useShop((s) => s.compare.length);
  const { setSearchOpen, catalogOpen, setCatalogOpen } = useUi();

  useEffect(() => {
    let last = 0;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 4) return;
      setCompact(y > 120);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setCatalogOpen(false);
  }, [pathname, setCatalogOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setSearchOpen]);

  const store = stores.find((s) => s.city === city) ?? stores[0];

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-carbon focus:px-5 focus:py-3 focus:text-white">
        Перейти к содержимому
      </a>
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-xl supports-[backdrop-filter]:bg-white/85">
        {/* Верхняя строка */}
        <div
          className={cn(
            "hidden overflow-hidden border-b border-line bg-porcelain/60 transition-[max-height,opacity] duration-500 lg:block",
            compact ? "max-h-0 opacity-0" : "max-h-10 opacity-100",
          )}
        >
          <div className="container-x flex h-10 items-center justify-between text-[13px] text-graphite">
            <div className="flex items-center gap-6">
              <label className="flex items-center gap-1.5">
                <Icon name="pin" size={15} className="text-red" />
                <span className="sr-only">Выберите город</span>
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="cursor-pointer appearance-none bg-transparent pr-1 font-medium text-carbon outline-none"
                >
                  {stores.map((s) => (
                    <option key={s.id}>{s.city}</option>
                  ))}
                </select>
                <Icon name="chevron-down" size={13} />
              </label>
              <Link href="/contacts" className="hover:text-red">
                {store.address}
              </Link>
              <span className="flex items-center gap-1.5 text-steel">
                <Icon name="clock" size={14} /> {store.hours}
              </span>
            </div>
            <div className="flex items-center gap-6">
              <Link href="/delivery" className="hover:text-red">Доставка и оплата</Link>
              <Link href="/services" className="hover:text-red">Услуги</Link>
              <Link href="/journal" className="hover:text-red">Журнал</Link>
              <a href={waLink("Здравствуйте! Хочу проконсультироваться.", store.whatsapp)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 font-medium text-[#128C4A] hover:opacity-80">
                <WhatsAppIcon size={15} /> WhatsApp
              </a>
              <a href={`tel:${store.phones[0].replace(/\s/g, "")}`} className="font-semibold text-carbon hover:text-red">
                {store.phones[0]}
              </a>
            </div>
          </div>
        </div>

        {/* Основная строка */}
        <div className="container-x flex h-16 items-center gap-3 md:gap-5 lg:h-[76px]">
          <Link href="/" aria-label="Alma Техно — на главную" className="shrink-0">
            <span className="md:hidden"><Logo size="sm" /></span>
            <span className="hidden md:block"><Logo size="md" /></span>
          </Link>
          <button
            type="button"
            onClick={() => setCatalogOpen(!catalogOpen)}
            aria-expanded={catalogOpen}
            aria-controls="mega-menu"
            className={cn(
              "hidden h-12 items-center gap-2.5 rounded-full px-6 text-[15px] font-semibold transition md:inline-flex",
              catalogOpen ? "bg-carbon text-white" : "bg-red text-white hover:bg-red-deep",
            )}
          >
            <span className="relative block size-4">
              <span className={cn("absolute left-0 top-[3px] h-[2px] w-4 rounded bg-current transition", catalogOpen && "top-[7px] rotate-45")} />
              <span className={cn("absolute left-0 top-[7px] h-[2px] w-4 rounded bg-current transition", catalogOpen && "opacity-0")} />
              <span className={cn("absolute left-0 top-[11px] h-[2px] w-3 rounded bg-current transition", catalogOpen && "top-[7px] w-4 -rotate-45")} />
            </span>
            Каталог
          </button>
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className="group flex h-11 min-w-0 flex-1 items-center gap-3 rounded-full border border-line bg-porcelain px-4 text-left text-[14px] text-steel transition hover:border-carbon/30 md:h-12 md:px-5 md:text-[15px]"
            aria-label="Открыть поиск"
          >
            <Icon name="search" size={19} className="shrink-0 text-carbon" />
            <span className="truncate">
              <span className="hidden sm:inline">Поиск: «стиралка 8 кг», «Samsung», артикул…</span>
              <span className="sm:hidden">Поиск техники</span>
            </span>
            <kbd className="ml-auto hidden rounded-md border border-line bg-white px-1.5 py-0.5 font-sans text-[11px] text-steel lg:block">Ctrl K</kbd>
          </button>
          <nav aria-label="Личное" className="hidden items-center gap-1 md:flex">
            {[
              { href: "/compare", icon: "compare" as const, label: "Сравнение", n: cmpCount },
              { href: "/favorites", icon: "heart" as const, label: "Избранное", n: favCount },
              { href: "/cart", icon: "bag" as const, label: "Корзина", n: cartCount },
            ].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={cn(
                  "relative flex flex-col items-center gap-0.5 rounded-2xl px-3 py-1.5 text-[11.5px] font-medium text-graphite transition hover:text-red",
                  pathname === l.href && "text-red",
                )}
              >
                <span className="relative">
                  <Icon name={l.icon} size={22} />
                  {hydrated ? <CountBadge n={l.n} /> : null}
                </span>
                <span className="hidden lg:block">{l.label}</span>
              </Link>
            ))}
          </nav>
          <a href={site.phoneHref} aria-label="Позвонить" className="grid size-11 shrink-0 place-items-center rounded-full bg-porcelain text-carbon md:hidden">
            <Icon name="phone" size={19} />
          </a>
        </div>

        {/* Нижняя навигация */}
        <div
          className={cn(
            "hidden overflow-hidden border-t border-line transition-[max-height,opacity] duration-500 lg:block",
            compact ? "max-h-0 opacity-0" : "max-h-12 opacity-100",
          )}
        >
          <nav aria-label="Категории" className="container-x flex h-12 items-center gap-8 text-[14px] font-medium">
            {headerNav.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className={cn(
                  "relative py-3 transition after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:origin-left after:scale-x-0 after:bg-red after:transition-transform hover:text-red hover:after:scale-x-100",
                  n.accent ? "text-red" : "text-graphite",
                  pathname.startsWith(n.href) && "text-carbon after:scale-x-100",
                )}
              >
                {n.label}
              </Link>
            ))}
            <Link href="/new" className="ml-auto py-3 text-graphite hover:text-red">Новинки</Link>
            <Link href="/brands" className="py-3 text-graphite hover:text-red">Бренды</Link>
          </nav>
        </div>
        <MegaMenu />
      </header>
    </>
  );
}
