"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { Product } from "@/lib/types";
import { ApplianceVisual } from "./ApplianceVisual";
import { Price } from "../ui/Price";
import { Badge } from "../ui/Badge";
import { Icon } from "../icons/Icon";
import { IconButton } from "../ui/Button";
import { brandName, discountPercent, totalStock } from "@/lib/catalog";
import { formatSpec, specLabel } from "@/lib/specs";
import { useProductActions } from "./useProductActions";
import { cn } from "@/lib/cn";

export function StockLabel({ p, className }: { p: Product; className?: string }) {
  const n = totalStock(p);
  return (
    <span className={cn("inline-flex items-center gap-1.5 text-[12.5px] font-medium", n > 0 ? "text-emerald-700" : "text-steel", className)}>
      <span className={cn("size-1.5 rounded-full", n > 0 ? "bg-emerald-500" : "bg-steel/50")} />
      {n > 3 ? "В наличии" : n > 0 ? "Осталось мало" : "Под заказ"}
    </span>
  );
}

export function ProductCard({ p, priority = false, className }: { p: Product; priority?: boolean; className?: string }) {
  const a = useProductActions(p);
  const off = discountPercent(p);
  return (
    <article className={cn("group relative flex flex-col rounded-[22px] bg-white transition-shadow duration-500 hover:shadow-[0_30px_60px_-30px_rgba(11,11,11,0.25)]", className)}>
      <div className="relative aspect-[4/4.4] overflow-hidden rounded-[22px] bg-porcelain">
        <Link href={`/product/${p.slug}`} aria-label={p.name} className="absolute inset-0 z-[1]" tabIndex={-1} />
        <div className="absolute inset-[8%] transition-all duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.06] group-hover:-rotate-1">
          <ApplianceVisual kind={p.kind} finish={p.finish} title={priority ? p.name : undefined} />
        </div>
        <div className="pointer-events-none absolute -right-10 -top-10 size-32 rounded-full border-[14px] border-red/0 transition-all duration-700 group-hover:border-red/90 group-hover:right-[-28px] group-hover:top-[-28px]" />
        <div className="absolute left-3 top-3 z-[2] flex flex-col items-start gap-1.5">
          {off ? <Badge>−{off}%</Badge> : null}
          {p.isNew ? <Badge tone="dark">Новинка</Badge> : null}
        </div>
        <div className="absolute right-3 top-3 z-[2] flex flex-col gap-2 md:translate-x-2 md:opacity-0 md:transition md:duration-300 md:group-hover:translate-x-0 md:group-hover:opacity-100 md:group-focus-within:translate-x-0 md:group-focus-within:opacity-100">
          <IconButton label={a.isFav ? "Убрать из избранного" : "В избранное"} active={a.isFav} onClick={a.toggleFav}>
            <Icon name="heart" size={18} fill={a.isFav ? "currentColor" : "none"} />
          </IconButton>
          <IconButton label={a.isCompared ? "Убрать из сравнения" : "Сравнить"} active={a.isCompared} onClick={a.toggleCompare}>
            <Icon name="compare" size={18} />
          </IconButton>
        </div>
        {a.isFav ? <Icon name="heart" size={16} fill="currentColor" className="absolute bottom-3 right-3 z-[2] text-red md:hidden" /> : null}
      </div>
      <div className="flex flex-1 flex-col px-1 pb-1 pt-4 md:px-2">
        <div className="mb-1.5 flex items-center justify-between gap-2">
          <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-steel">{brandName(p.brand)}</span>
          <StockLabel p={p} className="hidden xs:inline-flex" />
        </div>
        <h3 className="text-[15px] font-medium leading-snug text-carbon md:text-base">
          <Link href={`/product/${p.slug}`} className="line-clamp-2 transition hover:text-red focus-visible:text-red">
            {p.name}
          </Link>
        </h3>
        <ul className="mt-2 hidden flex-wrap gap-x-3 gap-y-1 text-[12.5px] text-steel sm:flex">
          {p.keySpecs
            .filter((k) => p.specs[k] !== false)
            .slice(0, 3)
            .map((k) => (
              <li key={k}>{typeof p.specs[k] === "boolean" ? specLabel(k) : formatSpec(k, p.specs[k])}</li>
            ))}
        </ul>
        <div className="mt-auto flex items-end justify-between gap-2 pt-4">
          <Price value={p.price} old={p.oldPrice} size="md" className="flex-col !gap-0 sm:flex-row sm:!gap-x-2" />
          <motion.button
            type="button"
            whileTap={{ scale: 0.9 }}
            onClick={() => a.addToCart()}
            aria-label={`Добавить в корзину: ${p.name}`}
            className={cn(
              "relative z-[2] grid size-11 shrink-0 place-items-center rounded-full transition-colors duration-300",
              a.inCart ? "bg-carbon text-white" : "bg-red text-white hover:bg-red-deep",
            )}
          >
            {a.inCart ? <Icon name="check" size={18} /> : <Icon name="bag" size={18} />}
            {a.inCart ? (
              <span className="absolute -right-1 -top-1 grid size-5 place-items-center rounded-full bg-red text-[10px] font-bold">{a.inCart}</span>
            ) : null}
          </motion.button>
        </div>
      </div>
    </article>
  );
}
