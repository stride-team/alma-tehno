import Fuse from "fuse.js";
import { products } from "@/data/products";
import { categories } from "@/data/categories";
import { brands } from "@/data/brands";
import type { Category, Product } from "./types";

const brandAliases: Record<string, string[]> = {
  samsung: ["самсунг", "samsung", "самсунк"],
  lg: ["элджи", "лж", "эл джи", "lg", "элжи"],
  bosch: ["бош", "bosch", "бощ"],
  beko: ["беко", "beko"],
  artel: ["артель", "artel", "артел"],
  hofmann: ["хофман", "хофманн", "hofmann", "hofman"],
  electrolux: ["электролюкс", "electrolux", "электролюх"],
  haier: ["хаер", "хайер", "haier"],
  midea: ["мидеа", "мидея", "midea"],
  philips: ["филипс", "philips"],
  delonghi: ["делонги", "delonghi", "де лонги"],
  tefal: ["тефаль", "tefal", "тефал"],
};

const lat2cyr: [string, string][] = [
  ["shch", "щ"], ["sch", "щ"], ["yo", "ё"], ["zh", "ж"], ["kh", "х"], ["ts", "ц"], ["ch", "ч"], ["sh", "ш"],
  ["yu", "ю"], ["ya", "я"], ["a", "а"], ["b", "б"], ["v", "в"], ["g", "г"], ["d", "д"], ["e", "е"], ["z", "з"],
  ["i", "и"], ["y", "ы"], ["k", "к"], ["l", "л"], ["m", "м"], ["n", "н"], ["o", "о"], ["p", "п"], ["r", "р"],
  ["s", "с"], ["t", "т"], ["u", "у"], ["f", "ф"], ["h", "х"], ["c", "к"], ["w", "в"], ["x", "кс"], ["j", "дж"], ["q", "к"],
];

/** Раскладка: «cnbhfkrf» → «стиралка» */
const layoutEn = "qwertyuiop[]asdfghjkl;'zxcvbnm,.`";
const layoutRu = "йцукенгшщзхъфывапролджэячсмитьбюё";

export function fixLayout(s: string) {
  return s
    .split("")
    .map((ch) => {
      const i = layoutEn.indexOf(ch);
      return i >= 0 ? layoutRu[i] : ch;
    })
    .join("");
}

export function translitToCyr(s: string) {
  let out = s.toLowerCase();
  for (const [l, c] of lat2cyr) out = out.split(l).join(c);
  return out;
}

export const normalize = (s: string) => s.toLowerCase().replace(/ё/g, "е").replace(/\s+/g, " ").trim();

interface IndexItem {
  product: Product;
  name: string;
  model: string;
  sku: string;
  brand: string;
  category: string;
}

const index: IndexItem[] = products.map((p) => {
  const cat = categories.find((c) => c.slug === p.category);
  const brand = brands.find((b) => b.slug === p.brand);
  return {
    product: p,
    name: normalize(p.name),
    model: normalize(p.model),
    sku: normalize(p.sku),
    brand: [brand?.name ?? "", ...(brandAliases[p.brand] ?? [])].join(" ").toLowerCase(),
    category: normalize([cat?.name ?? "", ...(cat?.synonyms ?? [])].join(" ")),
  };
});

const fuse = new Fuse(index, {
  keys: [
    { name: "name", weight: 0.35 },
    { name: "model", weight: 0.25 },
    { name: "sku", weight: 0.1 },
    { name: "brand", weight: 0.15 },
    { name: "category", weight: 0.15 },
  ],
  threshold: 0.38,
  ignoreLocation: true,
  includeScore: true,
  minMatchCharLength: 2,
});

export interface SearchIntent {
  category: Category;
  brand?: string;
  filters: Record<string, string>;
  label: string;
  href: string;
}

/** Разбор запроса «стиралка 8 кг», «телевизор 55», «холодильник no frost samsung» */
export function parseIntent(raw: string): SearchIntent | null {
  const q = normalize(raw);
  const variants = [q, translitToCyr(q), fixLayout(q)];
  let category: Category | undefined;
  for (const v of variants) {
    category = categories.find((c) => c.synonyms.some((s) => v.includes(normalize(s))));
    if (category) break;
  }
  if (!category) return null;

  const filters: Record<string, string> = {};
  const labels: string[] = [category.short];

  let brand: string | undefined;
  for (const [slug, aliases] of Object.entries(brandAliases)) {
    if (aliases.some((a) => variants.some((v) => new RegExp(`(^|\\s)${a}(\\s|$)`).test(v)))) {
      brand = slug;
      filters.brand = slug;
      labels.push(brands.find((b) => b.slug === slug)?.name ?? slug);
      break;
    }
  }

  const kg = q.match(/(\d{1,2})\s*(кг|kg)/);
  if (kg && category.filters.some((f) => f.key === "load")) {
    filters.load = kg[1];
    labels.push(`${kg[1]} кг`);
  }
  const inch = q.match(/(\d{2})\s*(″|"|дюйм|д\b|inch)?/);
  if (category.slug === "televizory" && inch) {
    filters.diagonal = inch[1];
    labels.push(`${inch[1]}″`);
  }
  if (/no ?frost|ноу ?фрост|нофрост/.test(q) && category.filters.some((f) => f.key === "noFrost")) {
    filters.noFrost = "1";
    labels.push("No Frost");
  }
  if (/сушк/.test(q) && category.filters.some((f) => f.key === "drying")) {
    filters.drying = "1";
    labels.push("с сушкой");
  }
  if (/инвертор/.test(q) && category.filters.some((f) => f.key === "inverter")) {
    filters.inverter = "1";
    labels.push("инверторный");
  }
  const m2 = q.match(/(\d{2})\s*(м2|м²|кв)/);
  if (m2 && category.slug === "kondicionery") {
    labels.push(`до ${m2[1]} м²`);
  }
  if (/oled/.test(q) && category.slug === "televizory") {
    filters.matrix = "OLED";
    labels.push("OLED");
  }

  const sp = new URLSearchParams(filters);
  const qs = sp.toString();
  return { category, brand, filters, label: labels.join(" · "), href: `/catalog/${category.slug}${qs ? `?${qs}` : ""}` };
}

export function searchProducts(raw: string, limit = 8): Product[] {
  const q = normalize(raw);
  if (q.length < 2) return [];
  const intent = parseIntent(q);
  if (intent) {
    // Если запрос распознан как категория + параметры — фильтруем точно
    let list = products.filter((p) => p.category === intent.category.slug);
    for (const [k, v] of Object.entries(intent.filters)) {
      list = list.filter((p) => {
        if (k === "brand") return p.brand === v;
        const val = p.specs[k];
        if (v === "1") return val === true;
        return String(val) === v;
      });
    }
    if (list.length) return list.sort((a, b) => b.popularity - a.popularity).slice(0, limit);
  }
  const variants = Array.from(new Set([q, translitToCyr(q), fixLayout(q)]));
  const scores = new Map<string, { p: Product; score: number }>();
  for (const v of variants) {
    for (const r of fuse.search(v, { limit: limit * 2 })) {
      const prev = scores.get(r.item.product.slug);
      const score = r.score ?? 1;
      if (!prev || score < prev.score) scores.set(r.item.product.slug, { p: r.item.product, score });
    }
  }
  return [...scores.values()].sort((a, b) => a.score - b.score).slice(0, limit).map((x) => x.p);
}

export function searchCategories(raw: string) {
  const q = normalize(raw);
  if (q.length < 2) return [];
  const variants = [q, translitToCyr(q), fixLayout(q)];
  return categories.filter((c) =>
    variants.some((v) => normalize(c.name).includes(v) || c.synonyms.some((s) => normalize(s).startsWith(v) || v.includes(normalize(s)))),
  );
}

export function searchBrands(raw: string) {
  const q = normalize(raw);
  if (q.length < 2) return [];
  return brands.filter((b) => (brandAliases[b.slug] ?? []).concat(b.name.toLowerCase()).some((a) => a.startsWith(q) || q.split(" ").includes(a)));
}

export const popularQueries = ["стиралка 8 кг", "холодильник no frost", "телевизор 55", "кондиционер инверторный", "samsung", "посудомойка"];
