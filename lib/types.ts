export type ApplianceKind =
  | "fridge"
  | "fridge-sbs"
  | "freezer"
  | "washer"
  | "dryer"
  | "oven"
  | "hob"
  | "dishwasher"
  | "hood"
  | "tv"
  | "ac"
  | "vacuum"
  | "robot"
  | "stick"
  | "microwave"
  | "coffee"
  | "kettle"
  | "blender"
  | "iron";

export type SpecValue = string | number | boolean;

export type FilterType = "checkbox" | "boolean" | "range";

export interface FilterDef {
  key: string;
  label: string;
  type: FilterType;
  unit?: string;
  /** Подпись для булевого фильтра, например «Есть No Frost» */
  trueLabel?: string;
}

export interface SubCategory {
  slug: string;
  name: string;
}

export interface Category {
  slug: string;
  name: string;
  /** Короткое название для меню */
  short: string;
  description: string;
  kind: ApplianceKind;
  group: "large" | "kitchen" | "media" | "climate" | "small";
  subcategories: SubCategory[];
  filters: FilterDef[];
  /** Синонимы для умного поиска */
  synonyms: string[];
}

export interface Brand {
  slug: string;
  name: string;
  country: string;
  description: string;
}

export interface Store {
  id: string;
  name: string;
  city: string;
  address: string;
  phones: string[];
  whatsapp: string;
  hours: string;
  coords: [number, number];
  gisUrl: string;
  note?: string;
}

export interface ProductFeature {
  title: string;
  text: string;
}

export interface Product {
  slug: string;
  sku: string;
  name: string;
  model: string;
  brand: string;
  category: string;
  sub: string;
  price: number;
  oldPrice?: number;
  isNew?: boolean;
  /** Индекс популярности 0–100 */
  popularity: number;
  rating?: number;
  reviews?: number;
  kind: ApplianceKind;
  /** Цвет корпуса для иллюстрации */
  finish: "steel" | "white" | "black" | "graphite" | "beige";
  colors?: { name: string; finish: Product["finish"]; slug: string }[];
  /** Остаток по магазинам: id магазина → количество */
  stock: Record<string, number>;
  /** Значения для фильтров и ключевых характеристик */
  specs: Record<string, SpecValue>;
  /** Ключи, которые показываются в карточке */
  keySpecs: string[];
  /** Полные характеристики по группам */
  fullSpecs: { group: string; items: [string, string][] }[];
  description: string;
  features: ProductFeature[];
  dimensions: { w: number; h: number; d: number; weight: number };
  kit: string[];
  warrantyMonths: number;
  accessories?: string[];
  createdAt: string;
}

export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  rubric: string;
  readTime: number;
  date: string;
  kind: ApplianceKind;
  relatedCategory: string;
  body: { type: "p" | "h2" | "ul"; text?: string; items?: string[] }[];
}

export interface Service {
  slug: string;
  title: string;
  short: string;
  description: string;
  points: string[];
  steps: { title: string; text: string }[];
  icon: "consult" | "truck" | "tools" | "home" | "shield" | "card";
  todo?: boolean;
}

export interface Campaign {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  kinds: ApplianceKind[];
  productSlugs: string[];
  theme: "dark" | "red" | "light";
}
