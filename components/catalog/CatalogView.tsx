"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion, LayoutGroup } from "framer-motion";
import { useEffect, useMemo, useState, useTransition } from "react";
import type { Category, FilterDef, Product } from "@/lib/types";
import {
  activeFilterCount,
  applyFilters,
  brandName,
  emptyFilters,
  facetRange,
  facetValues,
  parseFilters,
  serializeFilters,
  sortOptions,
  type FilterState,
  type SortKey,
} from "@/lib/catalog";
import { ProductCard } from "../product/ProductCard";
import { Chip } from "../ui/Chip";
import { Drawer } from "../ui/Overlay";
import { Icon } from "../icons/Icon";
import { Button } from "../ui/Button";
import { pluralize } from "@/lib/specs";
import { cn } from "@/lib/cn";

const defaultDefs: FilterDef[] = [
  { key: "brand", label: "Бренд", type: "checkbox" },
  { key: "price", label: "Цена", type: "range", unit: "сом" },
];

function valueLabel(def: FilterDef, v: string) {
  if (def.key === "brand") return brandName(v);
  if (def.unit && def.type === "checkbox") return `${v} ${def.unit}`;
  return v;
}

function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-3 py-1 text-[14.5px] text-graphite">
      {label}
      <input type="checkbox" className="peer sr-only" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <span className="relative h-6 w-11 shrink-0 rounded-full bg-line transition peer-checked:bg-red peer-focus-visible:outline-2 peer-focus-visible:outline-red after:absolute after:left-0.5 after:top-0.5 after:size-5 after:rounded-full after:bg-white after:shadow after:transition peer-checked:after:translate-x-5" />
    </label>
  );
}

function RangeInputs({
  def,
  bounds,
  value,
  onChange,
}: {
  def: FilterDef;
  bounds: [number, number];
  value: [number | null, number | null] | undefined;
  onChange: (v: [number | null, number | null]) => void;
}) {
  const [a, setA] = useState(value?.[0]?.toString() ?? "");
  const [b, setB] = useState(value?.[1]?.toString() ?? "");
  useEffect(() => {
    setA(value?.[0]?.toString() ?? "");
    setB(value?.[1]?.toString() ?? "");
  }, [value]);
  const commit = () => onChange([a ? Number(a) : null, b ? Number(b) : null]);
  const cls =
    "h-11 w-full rounded-xl border border-line bg-white px-3 text-[14px] tabular-nums text-carbon outline-none transition focus:border-carbon placeholder:text-steel/60";
  return (
    <div className="flex items-center gap-2">
      <input
        className={cls}
        inputMode="numeric"
        aria-label={`${def.label} от`}
        placeholder={`от ${bounds[0].toLocaleString("ru-RU")}`}
        value={a}
        onChange={(e) => setA(e.target.value.replace(/\D/g, ""))}
        onBlur={commit}
        onKeyDown={(e) => e.key === "Enter" && commit()}
      />
      <span className="text-steel">—</span>
      <input
        className={cls}
        inputMode="numeric"
        aria-label={`${def.label} до`}
        placeholder={`до ${bounds[1].toLocaleString("ru-RU")}`}
        value={b}
        onChange={(e) => setB(e.target.value.replace(/\D/g, ""))}
        onBlur={commit}
        onKeyDown={(e) => e.key === "Enter" && commit()}
      />
    </div>
  );
}

function FilterPanel({
  defs,
  base,
  state,
  update,
}: {
  defs: FilterDef[];
  base: Product[];
  state: FilterState;
  update: (fn: (s: FilterState) => FilterState) => void;
}) {
  return (
    <div className="divide-y divide-line">
      <div className="pb-5">
        <Toggle label="Только в наличии" checked={state.inStock} onChange={(v) => update((s) => ({ ...s, inStock: v }))} />
      </div>
      {defs.map((def) => {
        if (def.type === "boolean")
          return (
            <div key={def.key} className="py-5">
              <Toggle
                label={def.trueLabel ?? def.label}
                checked={!!state.flags[def.key]}
                onChange={(v) => update((s) => ({ ...s, flags: { ...s.flags, [def.key]: v } }))}
              />
            </div>
          );
        if (def.type === "range") {
          const bounds = facetRange(base, def.key);
          return (
            <fieldset key={def.key} className="py-5">
              <legend className="mb-3 text-[13px] font-semibold uppercase tracking-[0.14em] text-carbon">
                {def.label}
                {def.unit ? <span className="ml-1 font-normal normal-case tracking-normal text-steel">, {def.unit}</span> : null}
              </legend>
              <RangeInputs def={def} bounds={bounds} value={state.ranges[def.key]} onChange={(v) => update((s) => ({ ...s, ranges: { ...s.ranges, [def.key]: v } }))} />
            </fieldset>
          );
        }
        const values = facetValues(base, def.key);
        if (!values.length) return null;
        const selected = state.values[def.key] ?? [];
        return (
          <fieldset key={def.key} className="py-5">
            <legend className="mb-3 text-[13px] font-semibold uppercase tracking-[0.14em] text-carbon">{def.label}</legend>
            <ul className="space-y-1">
              {values.map(({ value, count }) => {
                const checked = selected.includes(value);
                return (
                  <li key={value}>
                    <label className="flex cursor-pointer items-center gap-3 rounded-lg py-1.5 text-[14.5px] text-graphite hover:text-carbon">
                      <input
                        type="checkbox"
                        className="peer sr-only"
                        checked={checked}
                        onChange={() =>
                          update((s) => {
                            const cur = s.values[def.key] ?? [];
                            return { ...s, values: { ...s.values, [def.key]: checked ? cur.filter((x) => x !== value) : [...cur, value] } };
                          })
                        }
                      />
                      <span className="grid size-5 shrink-0 place-items-center rounded-md border border-line bg-white text-white transition peer-checked:border-red peer-checked:bg-red peer-focus-visible:outline-2 peer-focus-visible:outline-red">
                        {checked ? <Icon name="check" size={14} strokeWidth={2.6} /> : null}
                      </span>
                      <span className="flex-1">{valueLabel(def, value)}</span>
                      <span className="text-[12px] tabular-nums text-steel">{count}</span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </fieldset>
        );
      })}
    </div>
  );
}

export function CatalogView({ products, category, title }: { products: Product[]; category?: Category; title?: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const sp = useSearchParams();
  const [, startTransition] = useTransition();
  const [mobileOpen, setMobileOpen] = useState(false);
  const defs = category?.filters ?? defaultDefs;

  const urlState = useMemo(() => parseFilters(new URLSearchParams(sp.toString()), category), [sp, category]);
  const [state, setState] = useState<FilterState>(urlState);
  useEffect(() => setState(urlState), [urlState]);

  const update = (fn: (s: FilterState) => FilterState) => {
    setState((prev) => {
      const next = fn(prev);
      const qs = serializeFilters(next);
      startTransition(() => router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false }));
      return next;
    });
  };

  const list = useMemo(() => applyFilters(products, state), [products, state]);
  const activeCount = activeFilterCount(state);

  const chips: { label: string; remove: () => void }[] = [];
  for (const def of defs) {
    if (def.type === "checkbox")
      for (const v of state.values[def.key] ?? [])
        chips.push({
          label: valueLabel(def, v),
          remove: () => update((s) => ({ ...s, values: { ...s.values, [def.key]: (s.values[def.key] ?? []).filter((x) => x !== v) } })),
        });
    if (def.type === "boolean" && state.flags[def.key])
      chips.push({ label: def.trueLabel ?? def.label, remove: () => update((s) => ({ ...s, flags: { ...s.flags, [def.key]: false } })) });
    if (def.type === "range") {
      const r = state.ranges[def.key];
      if (r && (r[0] != null || r[1] != null))
        chips.push({
          label: `${def.label}: ${r[0] != null ? `от ${r[0].toLocaleString("ru-RU")}` : ""} ${r[1] != null ? `до ${r[1].toLocaleString("ru-RU")}` : ""}`.trim(),
          remove: () => update((s) => ({ ...s, ranges: { ...s.ranges, [def.key]: [null, null] } })),
        });
    }
  }
  if (state.inStock) chips.push({ label: "В наличии", remove: () => update((s) => ({ ...s, inStock: false })) });
  const reset = () => update((s) => ({ ...emptyFilters(), sort: s.sort }));

  return (
    <div className="grid gap-8 lg:grid-cols-[280px_1fr] xl:gap-12">
      <aside aria-label="Фильтры" className="hidden lg:block">
        <div className="sticky top-[100px] max-h-[calc(100dvh-120px)] overflow-y-auto pb-10 pr-2 no-scrollbar">
          <div className="mb-4 flex items-center justify-between">
            <p className="font-display text-xl font-bold tracking-tight">Фильтры</p>
            {activeCount ? (
              <button type="button" onClick={reset} className="text-[13px] font-medium text-red hover:underline">
                Сбросить
              </button>
            ) : null}
          </div>
          <FilterPanel defs={defs} base={products} state={state} update={update} />
        </div>
      </aside>

      <div>
        <div className="mb-5 flex flex-wrap items-center gap-3">
          <p className="mr-auto text-[14px] text-steel" aria-live="polite">
            {title ? <span className="sr-only">{title}: </span> : null}
            Найдено <span className="font-semibold text-carbon">{list.length}</span> {pluralize(list.length, ["товар", "товара", "товаров"])}
          </p>
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="inline-flex h-11 items-center gap-2 rounded-full border border-line px-5 text-[14px] font-semibold text-carbon lg:hidden"
          >
            <Icon name="filter" size={18} /> Фильтры
            {activeCount ? <span className="grid size-5 place-items-center rounded-full bg-red text-[11px] text-white">{activeCount}</span> : null}
          </button>
          <label className="relative inline-flex h-11 items-center">
            <span className="sr-only">Сортировка</span>
            <select
              value={state.sort}
              onChange={(e) => update((s) => ({ ...s, sort: e.target.value as SortKey }))}
              className="h-11 cursor-pointer appearance-none rounded-full border border-line bg-white pl-5 pr-10 text-[14px] font-semibold text-carbon outline-none hover:border-carbon"
            >
              {sortOptions.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
            <Icon name="chevron-down" size={16} className="pointer-events-none absolute right-4" />
          </label>
        </div>

        {chips.length ? (
          <div className="mb-6 flex flex-wrap items-center gap-2">
            {chips.map((c) => (
              <Chip key={c.label} onRemove={c.remove}>
                {c.label}
              </Chip>
            ))}
            <button type="button" onClick={reset} className="ml-1 text-[13px] font-medium text-steel underline-offset-4 hover:text-red hover:underline">
              Сбросить всё
            </button>
          </div>
        ) : null}

        {list.length ? (
          <LayoutGroup>
            <motion.ul layout className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 md:grid-cols-3 2xl:grid-cols-4">
              <AnimatePresence mode="popLayout" initial={false}>
                {list.map((p, i) => (
                  <motion.li
                    key={p.slug}
                    layout
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <ProductCard p={p} priority={i < 4} />
                  </motion.li>
                ))}
              </AnimatePresence>
            </motion.ul>
          </LayoutGroup>
        ) : (
          <div className="rounded-3xl bg-porcelain px-6 py-16 text-center">
            <p className="font-display text-2xl font-bold tracking-tight text-carbon">Под такие условия ничего не нашлось</p>
            <p className="mx-auto mt-2 max-w-md text-steel">Попробуйте ослабить фильтры или спросите консультанта — возможно, нужная модель доступна под заказ.</p>
            <Button onClick={reset} variant="dark" className="mt-6">
              Сбросить фильтры
            </Button>
          </div>
        )}
      </div>

      <Drawer
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        title="Фильтры"
        side="bottom"
        full
        footer={
          <div className="flex gap-3">
            <Button variant="outline" className={cn("flex-1", !activeCount && "opacity-50")} onClick={reset}>
              Сбросить
            </Button>
            <Button className="flex-[2]" onClick={() => setMobileOpen(false)}>
              Показать {list.length} {pluralize(list.length, ["товар", "товара", "товаров"])}
            </Button>
          </div>
        }
      >
        <div className="px-5 py-4">
          <FilterPanel defs={defs} base={products} state={state} update={update} />
        </div>
      </Drawer>
    </div>
  );
}
