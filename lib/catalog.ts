/**
 * Слой доступа к данным каталога.
 * Сейчас данные берутся из /data/*.ts. Чтобы подключить CMS или API,
 * достаточно переписать функции этого файла — UI менять не нужно.
 */
import { products } from "@/data/products";
import { categories, getCategory } from "@/data/categories";
import { brands, getBrand } from "@/data/brands";
import type { Category, FilterDef, Product, SpecValue } from "./types";

export { products, categories, brands, getCategory, getBrand };

export const getProductBySlug = (slug: string) => products.find((p) => p.slug === slug);

export const productsByCategory = (category: string, sub?: string) =>
  products.filter((p) => p.category === category && (!sub || p.sub === sub));

export const productsByBrand = (brand: string) => products.filter((p) => p.brand === brand);

export const totalStock = (p: Product) => Object.values(p.stock).reduce((a, b) => a + b, 0);
export const inStock = (p: Product) => totalStock(p) > 0;

export const discountPercent = (p: Product) =>
  p.oldPrice ? Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100) : 0;

export const popularProducts = (n = 8) => [...products].sort((a, b) => b.popularity - a.popularity).slice(0, n);
export const newProducts = () =>
  products.filter((p) => p.isNew).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
export const saleProducts = () => products.filter((p) => p.oldPrice).sort((a, b) => discountPercent(b) - discountPercent(a));

export function similarProducts(p: Product, n = 4) {
  return products
    .filter((x) => x.category === p.category && x.slug !== p.slug)
    .sort((a, b) => Math.abs(a.price - p.price) - Math.abs(b.price - p.price))
    .slice(0, n);
}

/** Совместимая техника: по связке категорий */
const companions: Record<string, string[]> = {
  "duhovye-shkafy": ["varochnye-paneli", "vytyazhki", "mikrovolnovye-pechi"],
  "varochnye-paneli": ["vytyazhki", "duhovye-shkafy"],
  vytyazhki: ["varochnye-paneli", "duhovye-shkafy"],
  "posudomoechnye-mashiny": ["duhovye-shkafy", "varochnye-paneli"],
  "stiralnye-mashiny": ["stiralnye-mashiny", "pylesosy"],
  holodilniki: ["mikrovolnovye-pechi", "kofemashiny"],
  televizory: ["kondicionery", "pylesosy"],
  kondicionery: ["televizory", "pylesosy"],
  pylesosy: ["melkaya-tehnika"],
  "mikrovolnovye-pechi": ["melkaya-tehnika", "kofemashiny"],
  kofemashiny: ["melkaya-tehnika", "mikrovolnovye-pechi"],
  "melkaya-tehnika": ["kofemashiny", "mikrovolnovye-pechi"],
};

export function companionProducts(p: Product, n = 4) {
  const cats = companions[p.category] ?? [];
  return products
    .filter((x) => cats.includes(x.category) && x.slug !== p.slug && x.brand === p.brand)
    .concat(products.filter((x) => cats.includes(x.category) && x.slug !== p.slug && x.brand !== p.brand))
    .sort((a, b) => b.popularity - a.popularity)
    .slice(0, n);
}

/* ——— Фильтрация ——— */

export type SortKey = "popular" | "price-asc" | "price-desc" | "new" | "discount";

export const sortOptions: { value: SortKey; label: string }[] = [
  { value: "popular", label: "По популярности" },
  { value: "price-asc", label: "Сначала дешевле" },
  { value: "price-desc", label: "Сначала дороже" },
  { value: "new", label: "Новинки" },
  { value: "discount", label: "По размеру скидки" },
];

export interface FilterState {
  /** checkbox: список значений */
  values: Record<string, string[]>;
  /** range: [min, max] */
  ranges: Record<string, [number | null, number | null]>;
  /** boolean */
  flags: Record<string, boolean>;
  inStock: boolean;
  sort: SortKey;
}

export const emptyFilters = (): FilterState => ({ values: {}, ranges: {}, flags: {}, inStock: false, sort: "popular" });

export function valueOf(p: Product, key: string): SpecValue | undefined {
  if (key === "brand") return p.brand;
  if (key === "price") return p.price;
  return p.specs[key];
}

export function parseFilters(sp: URLSearchParams, category?: Category): FilterState {
  const state = emptyFilters();
  const defs: FilterDef[] = category?.filters ?? [
    { key: "brand", label: "Бренд", type: "checkbox" },
    { key: "price", label: "Цена", type: "range" },
  ];
  for (const f of defs) {
    const raw = sp.get(f.key);
    if (!raw) continue;
    if (f.type === "checkbox") state.values[f.key] = raw.split(",").filter(Boolean);
    if (f.type === "boolean") state.flags[f.key] = raw === "1";
    if (f.type === "range") {
      const [a, b] = raw.split("-");
      state.ranges[f.key] = [a ? Number(a) : null, b ? Number(b) : null];
    }
  }
  state.inStock = sp.get("stock") === "1";
  const sort = sp.get("sort") as SortKey | null;
  if (sort && sortOptions.some((o) => o.value === sort)) state.sort = sort;
  return state;
}

export function serializeFilters(state: FilterState): string {
  const sp = new URLSearchParams();
  for (const [k, v] of Object.entries(state.values)) if (v.length) sp.set(k, v.join(","));
  for (const [k, v] of Object.entries(state.flags)) if (v) sp.set(k, "1");
  for (const [k, [a, b]] of Object.entries(state.ranges)) if (a != null || b != null) sp.set(k, `${a ?? ""}-${b ?? ""}`);
  if (state.inStock) sp.set("stock", "1");
  if (state.sort !== "popular") sp.set("sort", state.sort);
  return sp.toString();
}

export function activeFilterCount(state: FilterState) {
  return (
    Object.values(state.values).reduce((a, v) => a + v.length, 0) +
    Object.values(state.flags).filter(Boolean).length +
    Object.values(state.ranges).filter(([a, b]) => a != null || b != null).length +
    (state.inStock ? 1 : 0)
  );
}

export function applyFilters(list: Product[], state: FilterState): Product[] {
  const out = list.filter((p) => {
    for (const [k, vals] of Object.entries(state.values)) {
      if (!vals.length) continue;
      const v = valueOf(p, k);
      if (v === undefined || !vals.includes(String(v))) return false;
    }
    for (const [k, on] of Object.entries(state.flags)) {
      if (on && valueOf(p, k) !== true) return false;
    }
    for (const [k, [a, b]] of Object.entries(state.ranges)) {
      const v = Number(valueOf(p, k));
      if (Number.isNaN(v)) return false;
      if (a != null && v < a) return false;
      if (b != null && v > b) return false;
    }
    if (state.inStock && !inStock(p)) return false;
    return true;
  });
  return sortProducts(out, state.sort);
}

export function sortProducts(list: Product[], sort: SortKey) {
  const arr = [...list];
  switch (sort) {
    case "price-asc":
      return arr.sort((a, b) => a.price - b.price);
    case "price-desc":
      return arr.sort((a, b) => b.price - a.price);
    case "new":
      return arr.sort((a, b) => Number(!!b.isNew) - Number(!!a.isNew) || b.createdAt.localeCompare(a.createdAt));
    case "discount":
      return arr.sort((a, b) => discountPercent(b) - discountPercent(a));
    default:
      return arr.sort((a, b) => b.popularity - a.popularity);
  }
}

/** Возможные значения фильтра (с количеством) для набора товаров */
export function facetValues(list: Product[], key: string) {
  const map = new Map<string, number>();
  for (const p of list) {
    const v = valueOf(p, key);
    if (v === undefined || typeof v === "boolean") continue;
    map.set(String(v), (map.get(String(v)) ?? 0) + 1);
  }
  return [...map.entries()]
    .map(([value, count]) => ({ value, count }))
    .sort((a, b) => {
      const na = Number(a.value);
      const nb = Number(b.value);
      if (!Number.isNaN(na) && !Number.isNaN(nb)) return na - nb;
      return a.value.localeCompare(b.value, "ru");
    });
}

export function facetRange(list: Product[], key: string): [number, number] {
  const nums = list.map((p) => Number(valueOf(p, key))).filter((n) => !Number.isNaN(n));
  if (!nums.length) return [0, 0];
  return [Math.floor(Math.min(...nums)), Math.ceil(Math.max(...nums))];
}

export const brandName = (slug: string) => getBrand(slug)?.name ?? slug;
export const categoryName = (slug: string) => getCategory(slug)?.name ?? slug;
export const subName = (cat: string, sub: string) =>
  getCategory(cat)?.subcategories.find((s) => s.slug === sub)?.name ?? sub;

/** Бренды, которые реально представлены в каталоге */
export const activeBrands = () => brands.filter((b) => products.some((p) => p.brand === b.slug));
