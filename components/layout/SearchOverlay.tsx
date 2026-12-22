"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useShop, useUi } from "@/store/shop";
import { parseIntent, popularQueries, searchBrands, searchCategories, searchProducts } from "@/lib/search";
import { ApplianceVisual } from "../product/ApplianceVisual";
import { Icon } from "../icons/Icon";
import { Price } from "../ui/Price";
import { brandName } from "@/lib/catalog";
import { useHydrated } from "@/lib/useHydrated";

export function SearchOverlay() {
  const { searchOpen, setSearchOpen } = useUi();
  const history = useShop((s) => s.searchHistory);
  const pushSearch = useShop((s) => s.pushSearch);
  const clearHistory = useShop((s) => s.clearSearchHistory);
  const [q, setQ] = useState("");
  const [cursor, setCursor] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const hydrated = useHydrated();

  const results = useMemo(() => searchProducts(q, 6), [q]);
  const cats = useMemo(() => searchCategories(q).slice(0, 4), [q]);
  const brands = useMemo(() => searchBrands(q).slice(0, 4), [q]);
  const intent = useMemo(() => (q.trim().length > 2 ? parseIntent(q) : null), [q]);

  useEffect(() => {
    if (!searchOpen) return;
    const html = document.documentElement;
    html.style.overflow = "hidden";
    const t = setTimeout(() => inputRef.current?.focus(), 50);
    return () => {
      html.style.overflow = "";
      clearTimeout(t);
    };
  }, [searchOpen]);

  useEffect(() => setCursor(-1), [q]);

  const close = () => setSearchOpen(false);
  const go = (href: string) => {
    if (q.trim()) pushSearch(q);
    close();
    router.push(href);
  };

  const submit = () => {
    if (cursor >= 0 && results[cursor]) return go(`/product/${results[cursor].slug}`);
    if (!q.trim()) return;
    // Прямой переход по артикулу/модели
    const exact = results.find((p) => p.sku.toLowerCase() === q.trim().toLowerCase() || p.model.toLowerCase() === q.trim().toLowerCase());
    if (exact) return go(`/product/${exact.slug}`);
    go(`/search?q=${encodeURIComponent(q.trim())}`);
  };

  if (!hydrated) return null;

  return createPortal(
    <AnimatePresence>
      {searchOpen ? (
        <div className="fixed inset-0 z-[85]" onKeyDown={(e) => e.key === "Escape" && close()}>
          <motion.div className="absolute inset-0 bg-carbon/60 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close} />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Поиск по каталогу"
            initial={{ y: -40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -30, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="relative mx-auto flex max-h-[100dvh] w-full max-w-4xl flex-col overflow-hidden bg-white md:mt-6 md:max-h-[86dvh] md:rounded-3xl md:shadow-2xl"
          >
            <form
              role="search"
              onSubmit={(e) => {
                e.preventDefault();
                submit();
              }}
              className="flex items-center gap-3 border-b border-line px-4 py-3 md:px-6 md:py-4"
            >
              <Icon name="search" size={22} className="shrink-0 text-red" />
              <input
                ref={inputRef}
                value={q}
                onChange={(e) => setQ(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown") {
                    e.preventDefault();
                    setCursor((c) => Math.min(results.length - 1, c + 1));
                  }
                  if (e.key === "ArrowUp") {
                    e.preventDefault();
                    setCursor((c) => Math.max(-1, c - 1));
                  }
                }}
                type="search"
                inputMode="search"
                autoComplete="off"
                placeholder="Что вы ищете? Например, «стиралка 8 кг»"
                aria-label="Поисковый запрос"
                aria-autocomplete="list"
                aria-controls="search-results"
                aria-activedescendant={cursor >= 0 ? `sr-${cursor}` : undefined}
                className="h-12 flex-1 bg-transparent font-display text-lg font-medium text-carbon outline-none placeholder:text-steel/70 md:text-2xl"
              />
              {q ? (
                <button type="button" onClick={() => setQ("")} className="text-[13px] font-medium text-steel hover:text-carbon">
                  Очистить
                </button>
              ) : null}
              <button type="button" onClick={close} aria-label="Закрыть поиск" className="grid size-10 place-items-center rounded-full bg-porcelain hover:bg-line">
                <Icon name="close" size={18} />
              </button>
            </form>

            <div className="overflow-y-auto px-4 py-5 md:px-6" id="search-results">
              {!q.trim() ? (
                <div className="grid gap-8 md:grid-cols-2">
                  {history.length ? (
                    <div>
                      <div className="mb-3 flex items-center justify-between">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-steel">Вы искали</p>
                        <button type="button" onClick={clearHistory} className="text-[12px] text-steel hover:text-red">
                          Очистить историю
                        </button>
                      </div>
                      <ul className="space-y-1">
                        {history.map((h) => (
                          <li key={h}>
                            <button type="button" onClick={() => setQ(h)} className="flex w-full items-center gap-3 rounded-xl px-2 py-2 text-left text-[15px] text-graphite hover:bg-porcelain">
                              <Icon name="history" size={17} className="text-steel" /> {h}
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                  <div>
                    <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-steel">Популярные запросы</p>
                    <div className="flex flex-wrap gap-2">
                      {popularQueries.map((p) => (
                        <button key={p} type="button" onClick={() => setQ(p)} className="rounded-full border border-line px-4 py-2 text-[14px] text-graphite transition hover:border-carbon">
                          {p}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  {intent ? (
                    <button
                      type="button"
                      onClick={() => go(intent.href)}
                      className="group flex w-full items-center gap-4 rounded-2xl bg-carbon p-4 text-left text-white"
                    >
                      <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-white/10">
                        <Icon name="sparkle" size={22} className="text-red" />
                      </span>
                      <span className="flex-1">
                        <span className="block text-[12px] uppercase tracking-[0.18em] text-white/50">Подобрали фильтры</span>
                        <span className="block font-display text-lg font-semibold">{intent.label}</span>
                      </span>
                      <Icon name="arrow-right" className="transition group-hover:translate-x-1" />
                    </button>
                  ) : null}

                  {cats.length || brands.length ? (
                    <div className="flex flex-wrap gap-2">
                      {cats.map((c) => (
                        <button key={c.slug} type="button" onClick={() => go(`/catalog/${c.slug}`)} className="rounded-full bg-porcelain px-4 py-2 text-[14px] font-medium text-carbon hover:bg-line">
                          {c.name}
                        </button>
                      ))}
                      {brands.map((b) => (
                        <button key={b.slug} type="button" onClick={() => go(`/brands/${b.slug}`)} className="rounded-full border border-line px-4 py-2 text-[14px] font-medium text-carbon hover:border-carbon">
                          Бренд {b.name}
                        </button>
                      ))}
                    </div>
                  ) : null}

                  {results.length ? (
                    <ul role="listbox" aria-label="Товары" className="grid gap-1">
                      {results.map((p, i) => (
                        <li key={p.slug} id={`sr-${i}`} role="option" aria-selected={cursor === i}>
                          <Link
                            href={`/product/${p.slug}`}
                            onClick={() => {
                              pushSearch(q);
                              close();
                            }}
                            className={`flex items-center gap-4 rounded-2xl p-2 transition ${cursor === i ? "bg-porcelain" : "hover:bg-porcelain"}`}
                          >
                            <span className="block size-16 shrink-0 rounded-xl bg-porcelain p-1.5">
                              <ApplianceVisual kind={p.kind} finish={p.finish} shadow={false} />
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-steel">
                                {brandName(p.brand)} · {p.sku}
                              </span>
                              <span className="block truncate text-[15px] font-medium text-carbon">{p.name}</span>
                            </span>
                            <Price value={p.price} old={p.oldPrice} size="sm" className="hidden shrink-0 sm:inline-flex" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div className="rounded-2xl bg-porcelain p-6 text-center">
                      <p className="font-display text-lg font-semibold text-carbon">Ничего не нашли по запросу «{q}»</p>
                      <p className="mt-1 text-[14px] text-steel">Попробуйте другое написание или спросите консультанта в WhatsApp.</p>
                    </div>
                  )}
                  {results.length ? (
                    <button type="button" onClick={submit} className="w-full rounded-full border border-line py-3 text-[14px] font-semibold text-carbon hover:border-carbon">
                      Показать все результаты
                    </button>
                  ) : null}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}
