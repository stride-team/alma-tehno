"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { categories } from "@/data/categories";
import { useUi } from "@/store/shop";
import { ApplianceVisual } from "../product/ApplianceVisual";
import { Icon } from "../icons/Icon";
import { productsByCategory, activeBrands } from "@/lib/catalog";
import { cn } from "@/lib/cn";

export function MegaMenu() {
  const { catalogOpen, setCatalogOpen } = useUi();
  const [active, setActive] = useState(categories[0].slug);
  const cat = categories.find((c) => c.slug === active)!;
  const count = productsByCategory(cat.slug).length;
  const brandsIn = activeBrands().filter((b) => productsByCategory(cat.slug).some((p) => p.brand === b.slug));

  return (
    <AnimatePresence>
      {catalogOpen ? (
        <>
          <motion.div
            className="fixed inset-0 -z-10 hidden bg-carbon/40 md:block"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCatalogOpen(false)}
          />
          <motion.div
            id="mega-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-x-0 top-full hidden border-t border-line bg-white shadow-[0_40px_80px_-40px_rgba(0,0,0,0.35)] md:block"
            onKeyDown={(e) => e.key === "Escape" && setCatalogOpen(false)}
          >
            <div className="container-x grid max-h-[calc(100dvh-160px)] grid-cols-[300px_1fr_300px] gap-8 overflow-y-auto py-8">
              <ul className="flex flex-col gap-0.5" role="menu" aria-label="Категории каталога">
                {categories.map((c) => (
                  <li key={c.slug} role="none">
                    <Link
                      role="menuitem"
                      href={`/catalog/${c.slug}`}
                      onMouseEnter={() => setActive(c.slug)}
                      onFocus={() => setActive(c.slug)}
                      className={cn(
                        "flex items-center justify-between rounded-xl px-4 py-2.5 text-[15px] font-medium transition",
                        active === c.slug ? "bg-porcelain text-carbon" : "text-graphite hover:text-carbon",
                      )}
                    >
                      <span className="flex items-center gap-3">
                        <span className="block size-7">
                          <ApplianceVisual kind={c.kind} finish="steel" shadow={false} />
                        </span>
                        {c.short}
                      </span>
                      <Icon name="chevron-right" size={16} className={cn("transition", active === c.slug ? "text-red" : "opacity-0")} />
                    </Link>
                  </li>
                ))}
              </ul>
              <AnimatePresence mode="wait">
                <motion.div
                  key={cat.slug}
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -8 }}
                  transition={{ duration: 0.25 }}
                >
                  <Link href={`/catalog/${cat.slug}`} className="group mb-1 inline-flex items-center gap-2 font-display text-3xl font-bold tracking-tight text-carbon hover:text-red">
                    {cat.name}
                    <Icon name="arrow-right" size={22} className="transition group-hover:translate-x-1" />
                  </Link>
                  <p className="mb-6 max-w-md text-[14px] text-steel">{cat.description}</p>
                  <div className="grid grid-cols-2 gap-x-10">
                    <div>
                      <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-steel">Разделы</p>
                      <ul className="space-y-2.5">
                        {cat.subcategories.map((s) => (
                          <li key={s.slug}>
                            <Link href={`/catalog/${cat.slug}/${s.slug}`} className="text-[15px] text-graphite hover:text-red">
                              {s.name}
                            </Link>
                          </li>
                        ))}
                        <li>
                          <Link href={`/catalog/${cat.slug}`} className="text-[15px] font-semibold text-carbon hover:text-red">
                            Все товары · {count}
                          </Link>
                        </li>
                      </ul>
                    </div>
                    <div>
                      <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-steel">Бренды</p>
                      <ul className="space-y-2.5">
                        {brandsIn.map((b) => (
                          <li key={b.slug}>
                            <Link href={`/catalog/${cat.slug}?brand=${b.slug}`} className="text-[15px] text-graphite hover:text-red">
                              {b.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
              <Link href={`/catalog/${cat.slug}`} className="group relative block overflow-hidden rounded-3xl bg-carbon p-6 text-white">
                <div className="absolute -right-16 -top-16 size-56 rounded-full border-[28px] border-red transition duration-700 group-hover:scale-110" />
                <div className="relative mx-auto mt-6 aspect-square w-4/5 transition duration-700 group-hover:scale-105">
                  <ApplianceVisual kind={cat.kind} finish="steel" />
                </div>
                <p className="relative mt-2 font-display text-xl font-bold">{cat.short}</p>
                <p className="relative text-[13px] text-white/60">Смотреть {count} моделей</p>
              </Link>
            </div>
          </motion.div>
        </>
      ) : null}
    </AnimatePresence>
  );
}
