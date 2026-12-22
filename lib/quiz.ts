/**
 * Подбор техники: правила без ИИ.
 * Каждый ответ превращается в требования, по ним каждому товару категории
 * начисляются баллы. Результат никогда не пустой — показываем ближайшие варианты
 * с объяснением, что подходит, а что нет.
 */
import { applyFilters, emptyFilters, productsByCategory, serializeFilters, type FilterState } from "./catalog";
import { formatPrice } from "./specs";
import type { ApplianceKind, Product } from "./types";

export type QuizCat = "washer" | "fridge" | "tv" | "ac";

export interface QuizOption {
  value: string;
  label: string;
  hint?: string;
}

export interface QuizQuestion {
  id: string;
  title: string;
  text?: string;
  options: QuizOption[];
}

export interface QuizCategory {
  id: QuizCat;
  category: string;
  label: string;
  hint: string;
  kind: ApplianceKind;
  questions: QuizQuestion[];
}

export type Answers = Record<string, string>;

export interface Reason {
  label: string;
  ok: boolean;
}

export interface QuizResult {
  product: Product;
  /** 0–100 */
  match: number;
  reasons: Reason[];
}

/* ——— Бюджеты (сом) ——— */
type Range = [number | null, number | null];

const budgets: Record<QuizCat, { value: string; label: string; range: Range }[]> = {
  washer: [
    { value: "b1", label: "до 35 000 сом", range: [null, 35000] },
    { value: "b2", label: "35 000 – 55 000 сом", range: [35000, 55000] },
    { value: "b3", label: "55 000 – 90 000 сом", range: [55000, 90000] },
    { value: "any", label: "Не ограничен", range: [null, null] },
  ],
  fridge: [
    { value: "b1", label: "до 45 000 сом", range: [null, 45000] },
    { value: "b2", label: "45 000 – 75 000 сом", range: [45000, 75000] },
    { value: "b3", label: "75 000 – 110 000 сом", range: [75000, 110000] },
    { value: "any", label: "Не ограничен", range: [null, null] },
  ],
  tv: [
    { value: "b1", label: "до 30 000 сом", range: [null, 30000] },
    { value: "b2", label: "30 000 – 80 000 сом", range: [30000, 80000] },
    { value: "b3", label: "80 000 – 150 000 сом", range: [80000, 150000] },
    { value: "any", label: "Не ограничен", range: [null, null] },
  ],
  ac: [
    { value: "b1", label: "до 30 000 сом", range: [null, 30000] },
    { value: "b2", label: "30 000 – 50 000 сом", range: [30000, 50000] },
    { value: "b3", label: "50 000 – 70 000 сом", range: [50000, 70000] },
    { value: "any", label: "Не ограничен", range: [null, null] },
  ],
};

const budgetQuestion = (cat: QuizCat): QuizQuestion => ({
  id: "budget",
  title: "На какой бюджет ориентируетесь?",
  text: "Покажем модели в рамках суммы. Если подходящих нет — ближайшие по цене.",
  options: budgets[cat].map(({ value, label }) => ({ value, label })),
});

export const quizCategories: QuizCategory[] = [
  {
    id: "washer",
    category: "stiralnye-mashiny",
    label: "Стиральная машина",
    hint: "Загрузка, глубина, сушка",
    kind: "washer",
    questions: [
      {
        id: "family",
        title: "Сколько человек в семье?",
        text: "От этого зависит оптимальная загрузка барабана.",
        options: [
          { value: "1", label: "1–2 человека", hint: "хватит 6 кг" },
          { value: "3", label: "3–4 человека", hint: "от 8 кг" },
          { value: "5", label: "5 и больше", hint: "от 9 кг" },
        ],
      },
      {
        id: "place",
        title: "Где будет стоять машина?",
        text: "В ванных часто нужна узкая модель.",
        options: [
          { value: "narrow", label: "Узкая ниша", hint: "глубина до 45 см" },
          { value: "standard", label: "Стандартное место", hint: "глубина до 60 см" },
          { value: "any", label: "Место не ограничено" },
        ],
      },
      budgetQuestion("washer"),
      {
        id: "drying",
        title: "Нужна функция сушки?",
        options: [
          { value: "yes", label: "Да, сушить в машине", hint: "стирально-сушильная" },
          { value: "no", label: "Нет, сушу на сушилке" },
          { value: "any", label: "Пока не знаю" },
        ],
      },
    ],
  },
  {
    id: "fridge",
    category: "holodilniki",
    label: "Холодильник",
    hint: "Объём, высота, No Frost",
    kind: "fridge",
    questions: [
      {
        id: "family",
        title: "Сколько человек в семье?",
        text: "Подберём полезный объём камер.",
        options: [
          { value: "1", label: "1–2 человека", hint: "250–380 л" },
          { value: "3", label: "3–4 человека", hint: "от 350 л" },
          { value: "5", label: "5 и больше", hint: "от 420 л" },
        ],
      },
      {
        id: "height",
        title: "Есть ограничение по высоте?",
        text: "Например, ниша в кухонном гарнитуре или антресоль.",
        options: [
          { value: "185", label: "До 185 см" },
          { value: "195", label: "До 195 см" },
          { value: "205", label: "До 205 см" },
          { value: "any", label: "Без ограничений" },
        ],
      },
      budgetQuestion("fridge"),
      {
        id: "noFrost",
        title: "Важна система No Frost?",
        text: "No Frost избавляет от ручной разморозки.",
        options: [
          { value: "yes", label: "Да, не хочу размораживать" },
          { value: "any", label: "Не принципиально" },
        ],
      },
    ],
  },
  {
    id: "tv",
    category: "televizory",
    label: "Телевизор",
    hint: "Диагональ, матрица, частота",
    kind: "tv",
    questions: [
      {
        id: "distance",
        title: "Где будет телевизор?",
        text: "Диагональ считаем по расстоянию до дивана или кровати.",
        options: [
          { value: "small", label: "Кухня или спальня", hint: "1,5–2 м до экрана" },
          { value: "mid", label: "Гостиная", hint: "2–3 м до экрана" },
          { value: "large", label: "Большой зал", hint: "больше 3 м" },
        ],
      },
      {
        id: "scenario",
        title: "Что будете смотреть чаще всего?",
        options: [
          { value: "movies", label: "Кино и сериалы", hint: "глубокий чёрный, контраст" },
          { value: "sport", label: "Спорт", hint: "плавное движение" },
          { value: "games", label: "Игры на консоли", hint: "120 Гц и выше" },
          { value: "tv", label: "ТВ и YouTube", hint: "удобный Smart TV" },
        ],
      },
      budgetQuestion("tv"),
    ],
  },
  {
    id: "ac",
    category: "kondicionery",
    label: "Кондиционер",
    hint: "Площадь, шум, инвертор",
    kind: "ac",
    questions: [
      {
        id: "area",
        title: "Какая площадь помещения?",
        options: [
          { value: "25", label: "До 25 м²", hint: "спальня, детская" },
          { value: "35", label: "25–35 м²", hint: "гостиная" },
          { value: "45", label: "Больше 35 м²", hint: "студия, зал" },
        ],
      },
      {
        id: "room",
        title: "Для какой комнаты?",
        options: [
          { value: "bedroom", label: "Спальня", hint: "важна тишина" },
          { value: "living", label: "Гостиная или кухня" },
          { value: "office", label: "Офис или магазин" },
        ],
      },
      {
        id: "inverter",
        title: "Нужен инверторный компрессор?",
        text: "Инвертор плавно держит температуру, работает тише и экономнее.",
        options: [
          { value: "yes", label: "Да, важна экономия и тишина" },
          { value: "any", label: "Не принципиально" },
        ],
      },
      budgetQuestion("ac"),
    ],
  },
];

export const getQuizCategory = (id: QuizCat) => quizCategories.find((c) => c.id === id)!;

/* ——— Помощники ——— */
const num = (p: Product, k: string) => Number(p.specs[k] ?? NaN);
const fmt = (n: number) => n.toLocaleString("ru-RU");
const clamp = (n: number, a = 0, b = 1) => Math.max(a, Math.min(b, n));

function budgetRange(cat: QuizCat, a: Answers): Range {
  return budgets[cat].find((b) => b.value === a.budget)?.range ?? [null, null];
}

function scoreBudget(p: Product, range: Range, weight: number, reasons: Reason[]): number {
  const [, max] = range;
  if (max == null || p.price <= max) {
    if (max != null) reasons.push({ label: "в рамках бюджета", ok: true });
    return weight;
  }
  const over = p.price - max;
  reasons.push({ label: `дороже бюджета на ${formatPrice(over)}`, ok: false });
  return weight * clamp(1 - over / max / 0.6);
}

const washerNeed: Record<string, number> = { "1": 6, "3": 8, "5": 9 };
const fridgeNeed: Record<string, [number, number]> = { "1": [250, 380], "3": [350, 9999], "5": [420, 9999] };
const tvNeed: Record<string, [number, number]> = { small: [40, 50], mid: [50, 65], large: [65, 86] };

function candidates(cat: QuizCat): Product[] {
  const list = productsByCategory(getQuizCategory(cat).category);
  if (cat === "washer") return list.filter((p) => p.kind === "washer");
  if (cat === "fridge") return list.filter((p) => p.kind !== "freezer");
  return list;
}

function scoreOne(cat: QuizCat, p: Product, a: Answers): { score: number; max: number; reasons: Reason[] } {
  const reasons: Reason[] = [];
  let score = 0;
  let max = 0;
  const add = (w: number, s: number) => {
    max += w;
    score += s;
  };

  if (cat === "washer") {
    const need = washerNeed[a.family] ?? 6;
    const load = num(p, "load");
    if (load >= need) {
      reasons.push({ label: `подходит по загрузке · ${load} кг`, ok: true });
      add(30, load - need >= 3 ? 25 : 30);
    } else {
      reasons.push({ label: `загрузка ${load} кг — маловато`, ok: false });
      add(30, 30 * clamp(1 - (need - load) / 4));
    }
    const depth = num(p, "depth");
    const limit = a.place === "narrow" ? 45 : a.place === "standard" ? 60 : null;
    if (limit == null) add(20, 20);
    else if (depth <= limit) {
      reasons.push({ label: a.place === "narrow" ? `узкая · ${fmt(depth)} см` : `впишется по глубине · ${fmt(depth)} см`, ok: true });
      add(20, 20);
    } else {
      reasons.push({ label: `глубина ${fmt(depth)} см`, ok: false });
      add(20, 20 * clamp(1 - (depth - limit) / 15));
    }
    add(30, scoreBudget(p, budgetRange(cat, a), 30, reasons));
    const dry = p.specs.drying === true;
    if (a.drying === "yes") {
      if (dry) reasons.push({ label: "есть сушка", ok: true });
      else reasons.push({ label: "без сушки", ok: false });
      add(20, dry ? 20 : 0);
    } else if (a.drying === "no") add(20, dry ? 12 : 20);
    else add(20, 20);
  }

  if (cat === "fridge") {
    const [lo, hi] = fridgeNeed[a.family] ?? [250, 9999];
    const vol = num(p, "volume");
    if (vol >= lo && vol <= hi) {
      reasons.push({ label: `подходит по объёму · ${vol} л`, ok: true });
      add(30, 30);
    } else if (vol < lo) {
      reasons.push({ label: `объём ${vol} л — маловато`, ok: false });
      add(30, 30 * clamp(1 - (lo - vol) / 150));
    } else {
      reasons.push({ label: `объём ${vol} л — с запасом`, ok: true });
      add(30, 30 * clamp(1 - (vol - hi) / 400, 0.5));
    }
    const h = num(p, "height");
    const limit = a.height && a.height !== "any" ? Number(a.height) : null;
    if (limit == null) add(20, 20);
    else if (h <= limit) {
      reasons.push({ label: `впишется по высоте · ${h} см`, ok: true });
      add(20, 20);
    } else {
      reasons.push({ label: `высота ${h} см`, ok: false });
      add(20, 20 * clamp(1 - (h - limit) / 25));
    }
    add(30, scoreBudget(p, budgetRange(cat, a), 30, reasons));
    if (a.noFrost === "yes") {
      const nf = p.specs.noFrost === true;
      reasons.push({ label: nf ? "No Frost" : "без No Frost", ok: nf });
      add(20, nf ? 20 : 0);
    } else add(20, 20);
  }

  if (cat === "tv") {
    const [lo, hi] = tvNeed[a.distance] ?? [43, 65];
    const d = num(p, "diagonal");
    if (d >= lo && d <= hi) {
      reasons.push({ label: `${d}″ — под ваше расстояние`, ok: true });
      add(30, 30);
    } else {
      const diff = d < lo ? lo - d : d - hi;
      reasons.push({ label: d < lo ? `${d}″ — маловат` : `${d}″ — крупноват`, ok: false });
      add(30, 30 * clamp(1 - diff / 25));
    }
    const hz = num(p, "hz");
    const matrix = String(p.specs.matrix ?? "");
    if (a.scenario === "movies") {
      const premium = matrix === "OLED" ? 25 : matrix === "QLED" || matrix === "QNED" ? 20 : 8;
      reasons.push({ label: matrix === "OLED" ? "OLED — идеальный чёрный" : `матрица ${matrix}`, ok: premium >= 20 });
      add(25, premium);
    } else if (a.scenario === "sport") {
      reasons.push({ label: hz >= 100 ? `${hz} Гц — плавное движение` : `${hz} Гц`, ok: hz >= 100 });
      add(25, hz >= 100 ? 25 : 8);
    } else if (a.scenario === "games") {
      reasons.push({ label: hz >= 120 ? `${hz} Гц для игр` : `${hz} Гц — для игр маловато`, ok: hz >= 120 });
      add(25, hz >= 120 ? 25 : 5);
    } else {
      reasons.push({ label: `Smart TV · ${p.specs.os ?? ""}`.trim(), ok: p.specs.smart === true });
      add(25, p.specs.smart === true ? 25 : 5);
    }
    add(30, scoreBudget(p, budgetRange(cat, a), 30, reasons));
  }

  if (cat === "ac") {
    const need = Number(a.area ?? 25);
    const area = num(p, "area");
    if (area >= need) {
      reasons.push({ label: `до ${area} м² — хватит`, ok: true });
      add(30, area - need > 15 ? 24 : 30);
    } else {
      reasons.push({ label: `рассчитан на ${area} м²`, ok: false });
      add(30, 30 * clamp(1 - (need - area) / 20));
    }
    const noise = num(p, "noise");
    const quiet = a.room === "bedroom" ? 22 : a.room === "living" ? 26 : 99;
    if (quiet < 99) {
      const ok = noise <= quiet;
      reasons.push({ label: ok ? `тихий · ${noise} дБ` : `шум ${noise} дБ`, ok });
      add(20, ok ? 20 : 20 * clamp(1 - (noise - quiet) / 8));
    } else add(20, 20);
    if (a.inverter === "yes") {
      const inv = p.specs.inverter === true;
      reasons.push({ label: inv ? "инверторный" : "не инверторный", ok: inv });
      add(20, inv ? 20 : 0);
    } else add(20, 20);
    add(30, scoreBudget(p, budgetRange(cat, a), 30, reasons));
  }

  return { score, max, reasons };
}

/** Ранжированный список: лучшие совпадения первыми, никогда не пустой */
export function rankProducts(cat: QuizCat, a: Answers): QuizResult[] {
  return candidates(cat)
    .map((p) => {
      const { score, max, reasons } = scoreOne(cat, p, a);
      // Сначала положительные причины
      reasons.sort((x, y) => Number(y.ok) - Number(x.ok));
      return { product: p, match: Math.round((score / (max || 1)) * 100), reasons };
    })
    .sort((x, y) => y.match - x.match || y.product.popularity - x.product.popularity);
}

/** Фильтры каталога, соответствующие ответам */
export function quizFilters(cat: QuizCat, a: Answers): FilterState {
  const s = emptyFilters();
  const [bLo, bHi] = budgetRange(cat, a);
  if (bHi != null) s.ranges.price = [bLo ?? 0, bHi];
  const list = candidates(cat);
  const uniq = (k: string, pred: (v: number) => boolean) =>
    [...new Set(list.map((p) => num(p, k)).filter((v) => !Number.isNaN(v) && pred(v)))].sort((x, y) => x - y).map(String);

  if (cat === "washer") {
    const need = washerNeed[a.family] ?? 6;
    const loads = uniq("load", (v) => v >= need);
    if (loads.length) s.values.load = loads;
    if (a.place === "narrow") s.ranges.depth = [null, 45];
    if (a.drying === "yes") s.flags.drying = true;
  }
  if (cat === "fridge") {
    const [lo] = fridgeNeed[a.family] ?? [250];
    s.ranges.volume = [lo, null];
    if (a.height && a.height !== "any") s.ranges.height = [null, Number(a.height)];
    if (a.noFrost === "yes") s.flags.noFrost = true;
  }
  if (cat === "tv") {
    const [lo, hi] = tvNeed[a.distance] ?? [40, 86];
    const diags = uniq("diagonal", (v) => v >= lo && v <= hi);
    if (diags.length) s.values.diagonal = diags;
    if (a.scenario === "games" || a.scenario === "sport") {
      const hz = uniq("hz", (v) => v >= (a.scenario === "games" ? 120 : 100));
      if (hz.length) s.values.hz = hz;
    }
  }
  if (cat === "ac") {
    const need = Number(a.area ?? 25);
    const areas = uniq("area", (v) => v >= need);
    if (areas.length) s.values.area = areas;
    if (a.inverter === "yes") s.flags.inverter = true;
  }
  return s;
}

/**
 * Ссылка в каталог с фильтрами. Если строгий набор фильтров ничего не находит,
 * последовательно ослабляем его (сначала бюджет, потом остальное).
 */
export function quizCatalogLink(cat: QuizCat, a: Answers): { href: string; count: number } {
  const base = `/catalog/${getQuizCategory(cat).category}`;
  const all = productsByCategory(getQuizCategory(cat).category);
  const s = quizFilters(cat, a);
  const steps: ((f: FilterState) => void)[] = [
    () => {},
    (f) => delete f.ranges.price,
    (f) => {
      f.ranges = {};
    },
    (f) => {
      f.flags = {};
    },
    (f) => {
      f.values = {};
    },
  ];
  for (const step of steps) {
    step(s);
    const count = applyFilters(all, s).length;
    if (count > 0) {
      const qs = serializeFilters(s);
      return { href: qs ? `${base}?${qs}` : base, count };
    }
  }
  return { href: base, count: all.length };
}
