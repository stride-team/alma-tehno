/**
 * Демо-каталог. Цены и наличие — примерные, заменить на реальные данные магазина.
 * Чтобы добавить товар, вызовите p({...}) с нужными полями — остальное заполнится автоматически.
 */
import type { ApplianceKind, Product, ProductFeature, SpecValue } from "@/lib/types";
import { formatSpec, specLabel } from "@/lib/specs";
import { getBrand } from "./brands";

type Input = {
  slug: string;
  name: string;
  model: string;
  brand: string;
  category: string;
  sub: string;
  price: number;
  oldPrice?: number;
  isNew?: boolean;
  popularity: number;
  rating?: number;
  reviews?: number;
  kind: ApplianceKind;
  finish?: Product["finish"];
  colors?: Product["colors"];
  stock?: [number, number];
  specs: Record<string, SpecValue>;
  keySpecs: string[];
  description: string;
  features?: ProductFeature[];
  dims: [number, number, number, number];
  kit?: string[];
  warranty?: number;
  accessories?: string[];
  createdAt?: string;
};

const kitByKind: Partial<Record<ApplianceKind, string[]>> = {
  fridge: ["Холодильник", "Полки из закалённого стекла", "Форма для льда", "Инструкция и гарантийный талон"],
  "fridge-sbs": ["Холодильник Side-by-Side", "Полки и ящики", "Фильтр для воды", "Инструкция и гарантийный талон"],
  freezer: ["Морозильная камера", "Выдвижные ящики", "Скребок для льда", "Инструкция и гарантийный талон"],
  washer: ["Стиральная машина", "Наливной шланг", "Транспортировочный ключ", "Заглушки для болтов", "Инструкция"],
  dryer: ["Сушильная машина", "Шланг для слива конденсата", "Инструкция и гарантийный талон"],
  oven: ["Духовой шкаф", "Противень эмалированный", "Решётка", "Телескопические направляющие", "Инструкция"],
  hob: ["Варочная поверхность", "Уплотнитель", "Крепёж", "Инструкция и гарантийный талон"],
  dishwasher: ["Посудомоечная машина", "Шланги подачи и слива", "Корзина для приборов", "Крепёж", "Инструкция"],
  hood: ["Вытяжка", "Угольный фильтр", "Воздуховод", "Крепёж", "Инструкция"],
  tv: ["Телевизор", "Подставка", "Пульт ДУ", "Кабель питания", "Инструкция"],
  ac: ["Внутренний блок", "Наружный блок", "Пульт ДУ", "Монтажная пластина", "Инструкция"],
  vacuum: ["Пылесос", "Насадки", "Фильтр", "Инструкция"],
  robot: ["Робот-пылесос", "Зарядная станция", "Боковые щётки", "Салфетка для влажной уборки", "Инструкция"],
  stick: ["Пылесос", "Аккумулятор", "Настенное крепление", "Насадки 2-в-1", "Инструкция"],
  microwave: ["Микроволновая печь", "Вращающийся поднос", "Роликовое кольцо", "Инструкция"],
  coffee: ["Кофемашина", "Мерная ложка", "Тест-полоска жёсткости воды", "Инструкция"],
  kettle: ["Чайник", "Подставка", "Инструкция"],
  blender: ["Блендер", "Чаша", "Насадки", "Инструкция"],
  iron: ["Утюг", "Мерный стаканчик", "Инструкция"],
};

const featuresByKind: Partial<Record<ApplianceKind, ProductFeature[]>> = {
  fridge: [
    { title: "Равномерное охлаждение", text: "Потоки холодного воздуха распределяются по всем полкам, продукты сохраняют свежесть дольше." },
    { title: "Зона свежести", text: "Отдельный ящик с регулировкой влажности для овощей, фруктов и зелени." },
    { title: "Тихая работа", text: "Инверторный компрессор работает без резких включений и экономит электроэнергию." },
  ],
  washer: [
    { title: "Бережная стирка", text: "Специальная структура барабана и программы для деликатных тканей." },
    { title: "Инверторный мотор", text: "Меньше шума и вибрации, дольше срок службы двигателя." },
    { title: "Пар против аллергенов", text: "Обработка паром удаляет до 99,9% аллергенов и освежает вещи." },
  ],
  oven: [
    { title: "3D-конвекция", text: "Горячий воздух равномерно прогревает камеру — можно готовить на нескольких уровнях одновременно." },
    { title: "Простой уход", text: "Покрытие камеры и очистка легко удаляют жир и нагар." },
    { title: "Точная температура", text: "Электронный термостат держит заданную температуру с точностью до градуса." },
  ],
  hob: [
    { title: "Мгновенный нагрев", text: "Индукция нагревает только дно посуды — быстро, безопасно и экономно." },
    { title: "Сенсорное управление", text: "Плавная регулировка мощности и таймер на каждой конфорке." },
  ],
  dishwasher: [
    { title: "Экономия воды", text: "Расход от 9 литров за цикл — меньше, чем при ручном мытье." },
    { title: "Сушка без разводов", text: "Конденсационная сушка и автоматическое приоткрывание двери." },
  ],
  hood: [
    { title: "Тихий мотор", text: "Бесщёточный двигатель работает тихо даже на максимальной скорости." },
    { title: "Сенсорная панель", text: "Удобное управление и таймер отложенного выключения." },
  ],
  tv: [
    { title: "Глубокий чёрный", text: "Высокая контрастность и точная цветопередача в любом освещении." },
    { title: "Smart TV", text: "YouTube, онлайн-кинотеатры и голосовое управление прямо из коробки." },
    { title: "Игровой режим", text: "Минимальная задержка ввода и поддержка переменной частоты обновления." },
  ],
  ac: [
    { title: "Инверторная технология", text: "Плавная регулировка мощности, экономия до 40% электроэнергии." },
    { title: "Обогрев зимой", text: "Работает на обогрев при отрицательных температурах на улице." },
  ],
  coffee: [
    { title: "Свежий помол", text: "Встроенная кофемолка с регулировкой степени помола." },
    { title: "Молочные напитки", text: "Капучино и латте одним нажатием." },
  ],
};

const defaultFeatures: ProductFeature[] = [
  { title: "Официальная гарантия", text: "Гарантийное обслуживание в авторизованных сервисных центрах." },
  { title: "Продуманный дизайн", text: "Сдержанные формы, которые органично впишутся в современный интерьер." },
];

function p(i: Input): Product {
  const [w, h, d, weight] = i.dims;
  const brand = getBrand(i.brand)?.name ?? i.brand;
  const specItems: [string, string][] = Object.entries(i.specs).map(([k, v]) => [specLabel(k), formatSpec(k, v)]);
  const stock = i.stock ?? [3, 1];
  return {
    slug: i.slug,
    sku: `AL-${(i.slug.length * 7919 + i.price).toString().slice(-6)}`,
    name: i.name,
    model: i.model,
    brand: i.brand,
    category: i.category,
    sub: i.sub,
    price: i.price,
    oldPrice: i.oldPrice,
    isNew: i.isNew,
    popularity: i.popularity,
    rating: i.rating,
    reviews: i.reviews,
    kind: i.kind,
    finish: i.finish ?? "steel",
    colors: i.colors,
    stock: { "bishkek-kievskaya": stock[0], "karabalta-truda": stock[1] },
    specs: i.specs,
    keySpecs: i.keySpecs,
    fullSpecs: [
      { group: "Основные", items: [["Бренд", brand], ["Модель", i.model], ...specItems] },
      {
        group: "Габариты и вес",
        items: [
          ["Ширина", `${w} см`],
          ["Высота", `${h} см`],
          ["Глубина", `${d} см`],
          ["Вес", `${weight} кг`],
        ],
      },
      {
        group: "Гарантия",
        items: [
          ["Гарантия производителя", `${i.warranty ?? 12} мес.`],
          ["Страна бренда", getBrand(i.brand)?.country ?? "—"],
        ],
      },
    ],
    description: i.description,
    features: i.features ?? featuresByKind[i.kind] ?? defaultFeatures,
    dimensions: { w, h, d, weight },
    kit: i.kit ?? kitByKind[i.kind] ?? ["Устройство", "Инструкция", "Гарантийный талон"],
    warrantyMonths: i.warranty ?? 12,
    accessories: i.accessories,
    createdAt: i.createdAt ?? "2026-09-01",
  };
}

export const products: Product[] = [
  // ——— Холодильники ———
  p({
    slug: "samsung-rb38c7b6cs9", name: "Холодильник Samsung RB38C7B6CS9", model: "RB38C7B6CS9", brand: "samsung",
    category: "holodilniki", sub: "dvuhkamernye", price: 89990, oldPrice: 99990, popularity: 96, rating: 4.8, reviews: 34,
    kind: "fridge", finish: "steel",
    colors: [{ name: "Нержавеющая сталь", finish: "steel", slug: "samsung-rb38c7b6cs9" }, { name: "Чёрный", finish: "black", slug: "samsung-rb38c7b6cs9" }],
    specs: { volume: 390, height: 203, noFrost: true, chambers: 2, energy: "A++", freezerVolume: 114 },
    keySpecs: ["volume", "height", "noFrost", "energy"], warranty: 24,
    description: "Двухкамерный холодильник с технологией All-Around Cooling и инверторным компрессором. Зона свежести Optimal Fresh+ и управление через SmartThings.",
    dims: [59.5, 203, 65.8, 72], stock: [6, 2], createdAt: "2026-10-10",
  }),
  p({
    slug: "lg-gc-b509smum", name: "Холодильник LG GC-B509SMUM", model: "GC-B509SMUM", brand: "lg",
    category: "holodilniki", sub: "dvuhkamernye", price: 74990, popularity: 91, rating: 4.7, reviews: 51,
    kind: "fridge", finish: "graphite",
    specs: { volume: 419, height: 203, noFrost: true, chambers: 2, energy: "A+", freezerVolume: 143 },
    keySpecs: ["volume", "height", "noFrost", "energy"], warranty: 24,
    description: "Холодильник с линейным инверторным компрессором (гарантия 10 лет на компрессор) и технологией DoorCooling+ для быстрого охлаждения продуктов на двери.",
    dims: [59.5, 203, 67.5, 70], stock: [4, 1],
  }),
  p({
    slug: "bosch-kgn39vwef", name: "Холодильник Bosch KGN39VWEF", model: "KGN39VWEF", brand: "bosch",
    category: "holodilniki", sub: "dvuhkamernye", price: 82990, popularity: 84, rating: 4.9, reviews: 18,
    kind: "fridge", finish: "white",
    specs: { volume: 368, height: 203, noFrost: true, chambers: 2, energy: "A++", freezerVolume: 89 },
    keySpecs: ["volume", "height", "noFrost", "energy"], warranty: 24,
    description: "Холодильник серии 4 с технологией VitaFresh: ящик для овощей сохраняет свежесть продуктов в два раза дольше.",
    dims: [60, 203, 66, 68], stock: [2, 0],
  }),
  p({
    slug: "beko-b3rcnk402hx", name: "Холодильник Beko B3RCNK402HX", model: "B3RCNK402HX", brand: "beko",
    category: "holodilniki", sub: "dvuhkamernye", price: 52990, oldPrice: 58990, popularity: 79, rating: 4.5, reviews: 27,
    kind: "fridge", finish: "steel",
    specs: { volume: 355, height: 201, noFrost: true, chambers: 2, energy: "A+", freezerVolume: 110 },
    keySpecs: ["volume", "height", "noFrost", "energy"],
    description: "Доступный холодильник с полной системой No Frost, технологией HarvestFresh и антибактериальным покрытием.",
    dims: [59.5, 201, 66.3, 63],
  }),
  p({
    slug: "artel-hd-455rwens", name: "Холодильник Artel HD 455 RWENS", model: "HD 455 RWENS", brand: "artel",
    category: "holodilniki", sub: "dvuhkamernye", price: 36990, popularity: 72, rating: 4.3, reviews: 40,
    kind: "fridge", finish: "white",
    specs: { volume: 350, height: 185, noFrost: false, chambers: 2, energy: "A" },
    keySpecs: ["volume", "height", "noFrost", "energy"],
    description: "Практичный двухкамерный холодильник с капельной системой разморозки для семьи из 3–4 человек.",
    dims: [60, 185, 62, 58], stock: [8, 3],
  }),
  p({
    slug: "samsung-rs68a8840s9", name: "Холодильник Samsung RS68A8840S9 Side-by-Side", model: "RS68A8840S9", brand: "samsung",
    category: "holodilniki", sub: "side-by-side", price: 179990, popularity: 88, rating: 4.9, reviews: 12, isNew: true,
    kind: "fridge-sbs", finish: "steel",
    specs: { volume: 634, height: 178, noFrost: true, chambers: 2, energy: "A+", freezerVolume: 225 },
    keySpecs: ["volume", "height", "noFrost", "energy"], warranty: 24,
    description: "Просторный Side-by-Side с диспенсером воды и льда, технологией SpaceMax и Wi-Fi управлением.",
    dims: [91.2, 178, 71.6, 116], stock: [2, 0], createdAt: "2026-12-01",
  }),
  p({
    slug: "hofmann-hr-445bsx", name: "Холодильник Hofmann HR-445BSX", model: "HR-445BSX", brand: "hofmann",
    category: "holodilniki", sub: "dvuhkamernye", price: 64990, popularity: 70, isNew: true,
    kind: "fridge", finish: "black",
    specs: { volume: 445, height: 192, noFrost: true, chambers: 2, energy: "A+" },
    keySpecs: ["volume", "height", "noFrost", "energy"],
    description: "Холодильник с чёрным стеклянным фасадом и сенсорным дисплеем. Эффектный акцент для современной кухни.",
    dims: [70, 192, 68, 80], stock: [3, 1], createdAt: "2026-11-20",
  }),
  p({
    slug: "haier-hf-82wsg", name: "Морозильная камера Haier HF-82WSG", model: "HF-82WSG", brand: "haier",
    category: "holodilniki", sub: "morozilnye-kamery", price: 42990, popularity: 58,
    kind: "freezer", finish: "white",
    specs: { volume: 226, height: 176, noFrost: true, chambers: 1, energy: "A+" },
    keySpecs: ["volume", "height", "noFrost", "energy"],
    description: "Вертикальная морозильная камера с No Frost и функцией быстрой заморозки — для запасов на всю зиму.",
    dims: [59.5, 176, 63, 62], stock: [2, 1],
  }),

  // ——— Стиральные машины ———
  p({
    slug: "lg-f2v5hs0w", name: "Стиральная машина LG F2V5HS0W", model: "F2V5HS0W", brand: "lg",
    category: "stiralnye-mashiny", sub: "frontalnye", price: 46990, oldPrice: 52990, popularity: 98, rating: 4.8, reviews: 63,
    kind: "washer", finish: "white",
    specs: { load: 8, spin: 1200, drying: false, motor: "Инверторный", depth: 47.5, programs: 14 },
    keySpecs: ["load", "spin", "motor", "depth"], warranty: 24,
    description: "Узкая стиральная машина с технологией AI DD: искусственный интеллект определяет тип ткани и подбирает оптимальные движения барабана.",
    dims: [60, 85, 47.5, 62], stock: [7, 3],
  }),
  p({
    slug: "samsung-ww90t4541ae", name: "Стиральная машина Samsung WW90T4541AE", model: "WW90T4541AE", brand: "samsung",
    category: "stiralnye-mashiny", sub: "frontalnye", price: 49990, popularity: 90, rating: 4.7, reviews: 41,
    kind: "washer", finish: "white",
    specs: { load: 9, spin: 1400, drying: false, motor: "Инверторный", depth: 55, programs: 15 },
    keySpecs: ["load", "spin", "motor", "depth"], warranty: 24,
    description: "Стиральная машина с технологией EcoBubble: пузырьки воздуха помогают моющему средству эффективнее растворяться даже в холодной воде.",
    dims: [60, 85, 55, 65], stock: [5, 2],
  }),
  p({
    slug: "bosch-wan28262by", name: "Стиральная машина Bosch WAN28262BY", model: "WAN28262BY", brand: "bosch",
    category: "stiralnye-mashiny", sub: "frontalnye", price: 54990, popularity: 82, rating: 4.9, reviews: 22,
    kind: "washer", finish: "white",
    specs: { load: 8, spin: 1400, drying: false, motor: "Инверторный", depth: 59, programs: 15 },
    keySpecs: ["load", "spin", "motor", "depth"], warranty: 24,
    description: "Немецкая стиральная машина серии 4 с мотором EcoSilence Drive и системой AquaStop против протечек.",
    dims: [59.8, 84.8, 59, 70],
  }),
  p({
    slug: "lg-f4v9rcp2e", name: "Стирально-сушильная машина LG F4V9RCP2E", model: "F4V9RCP2E", brand: "lg",
    category: "stiralnye-mashiny", sub: "s-sushkoy", price: 89990, popularity: 86, rating: 4.8, reviews: 15, isNew: true,
    kind: "washer", finish: "graphite",
    specs: { load: 10, spin: 1400, drying: true, motor: "Инверторный", depth: 56.5, programs: 14 },
    keySpecs: ["load", "spin", "drying", "motor"], warranty: 24,
    description: "Стирка до 10 кг и сушка до 6 кг в одном корпусе. Обработка паром Steam+ и управление со смартфона через ThinQ.",
    dims: [60, 85, 56.5, 72], stock: [2, 0], createdAt: "2026-11-28",
  }),
  p({
    slug: "beko-wspe6h612w", name: "Стиральная машина Beko WSPE6H612W", model: "WSPE6H612W", brand: "beko",
    category: "stiralnye-mashiny", sub: "frontalnye", price: 29990, popularity: 76, rating: 4.4, reviews: 38,
    kind: "washer", finish: "white",
    specs: { load: 6, spin: 1200, drying: false, motor: "Коллекторный", depth: 41.5, programs: 15 },
    keySpecs: ["load", "spin", "motor", "depth"],
    description: "Компактная машина глубиной всего 41,5 см — идеально для небольшой ванной комнаты.",
    dims: [60, 84, 41.5, 56], stock: [6, 2],
  }),
  p({
    slug: "electrolux-ew7h458b", name: "Сушильная машина Electrolux EW7H458B", model: "EW7H458B", brand: "electrolux",
    category: "stiralnye-mashiny", sub: "sushilnye", price: 79990, popularity: 64, rating: 4.7, reviews: 9,
    kind: "dryer", finish: "white",
    specs: { load: 8, drying: true, motor: "Инверторный", depth: 63.8, programs: 10 },
    keySpecs: ["load", "drying", "depth", "programs"], warranty: 24,
    description: "Сушильная машина с тепловым насосом: бережная сушка при низкой температуре и экономия энергии.",
    dims: [59.6, 85, 63.8, 50], stock: [1, 0],
  }),

  // ——— Духовые шкафы ———
  p({
    slug: "bosch-hbg536es0r", name: "Духовой шкаф Bosch HBG536ES0R", model: "HBG536ES0R", brand: "bosch",
    category: "duhovye-shkafy", sub: "elektricheskie", price: 64990, popularity: 81, rating: 4.9, reviews: 14,
    kind: "oven", finish: "steel",
    specs: { ovenVolume: 71, cleaning: "Каталитическая", steam: false, modes: 7 },
    keySpecs: ["ovenVolume", "cleaning", "modes"], warranty: 24,
    description: "Встраиваемый духовой шкаф серии 6 с 3D-конвекцией Hotair и каталитической очисткой задней стенки.",
    dims: [59.4, 59.5, 54.8, 35],
  }),
  p({
    slug: "electrolux-eoe7p31z", name: "Духовой шкаф Electrolux EOE7P31Z SteamBake", model: "EOE7P31Z", brand: "electrolux",
    category: "duhovye-shkafy", sub: "s-parom", price: 89990, popularity: 74, isNew: true, rating: 4.8, reviews: 6,
    kind: "oven", finish: "black",
    specs: { ovenVolume: 72, cleaning: "Пиролитическая", steam: true, modes: 12 },
    keySpecs: ["ovenVolume", "cleaning", "steam"], warranty: 24,
    description: "Духовой шкаф с паром SteamBake для хрустящей корочки и пиролитической самоочисткой.",
    dims: [59.5, 59.4, 56.7, 38], stock: [2, 0], createdAt: "2026-11-15",
  }),
  p({
    slug: "hofmann-bo-65bl", name: "Духовой шкаф Hofmann BO-65BL", model: "BO-65BL", brand: "hofmann",
    category: "duhovye-shkafy", sub: "elektricheskie", price: 32990, oldPrice: 37990, popularity: 66,
    kind: "oven", finish: "black",
    specs: { ovenVolume: 65, cleaning: "Эмаль", steam: false, modes: 8 },
    keySpecs: ["ovenVolume", "cleaning", "modes"],
    description: "Встраиваемый духовой шкаф в чёрном стекле с сенсорным таймером и конвекцией.",
    dims: [59.5, 59.5, 57, 31], stock: [4, 2],
  }),

  // ——— Варочные панели ———
  p({
    slug: "bosch-pue611bb5e", name: "Индукционная панель Bosch PUE611BB5E", model: "PUE611BB5E", brand: "bosch",
    category: "varochnye-paneli", sub: "indukcionnye", price: 44990, popularity: 78, rating: 4.8, reviews: 11,
    kind: "hob", finish: "black",
    specs: { hobType: "Индукционная", burners: 4, width: 59.2 },
    keySpecs: ["hobType", "burners", "width"], warranty: 24,
    description: "Индукционная варочная панель с функцией PowerBoost и сенсорным управлением TouchSelect.",
    dims: [59.2, 5.1, 52.2, 12],
  }),
  p({
    slug: "beko-hii64200mt", name: "Индукционная панель Beko HII64200MT", model: "HII64200MT", brand: "beko",
    category: "varochnye-paneli", sub: "indukcionnye", price: 27990, popularity: 69,
    kind: "hob", finish: "black",
    specs: { hobType: "Индукционная", burners: 4, width: 58 },
    keySpecs: ["hobType", "burners", "width"],
    description: "Доступная индукционная поверхность с 9 уровнями мощности и защитой от детей.",
    dims: [58, 5.5, 51, 10], stock: [5, 1],
  }),
  p({
    slug: "hofmann-hg-640", name: "Газовая панель Hofmann HG-640 BG", model: "HG-640 BG", brand: "hofmann",
    category: "varochnye-paneli", sub: "gazovye", price: 18990, popularity: 61,
    kind: "hob", finish: "black",
    specs: { hobType: "Газовая", burners: 4, width: 60 },
    keySpecs: ["hobType", "burners", "width"],
    description: "Газовая панель на закалённом стекле с чугунными решётками и газ-контролем.",
    dims: [60, 9, 51, 11], stock: [6, 3],
  }),

  // ——— Посудомойки ———
  p({
    slug: "bosch-smv4hvx31e", name: "Посудомоечная машина Bosch SMV4HVX31E", model: "SMV4HVX31E", brand: "bosch",
    category: "posudomoechnye-mashiny", sub: "vstraivaemye", price: 59990, popularity: 83, rating: 4.9, reviews: 19,
    kind: "dishwasher", finish: "steel",
    specs: { width: 60, sets: 13, install: "Встраиваемая", noise: 46 },
    keySpecs: ["width", "sets", "noise"], warranty: 24,
    description: "Полностью встраиваемая посудомойка серии 4 с сушкой Extra Dry и управлением через Home Connect.",
    dims: [59.8, 81.5, 55, 40],
  }),
  p({
    slug: "beko-dvs05024w", name: "Посудомоечная машина Beko DVS05024W", model: "DVS05024W", brand: "beko",
    category: "posudomoechnye-mashiny", sub: "otdelnostoyashchie", price: 33990, popularity: 68, rating: 4.4, reviews: 13,
    kind: "dishwasher", finish: "white",
    specs: { width: 45, sets: 10, install: "Отдельностоящая", noise: 49 },
    keySpecs: ["width", "sets", "noise"],
    description: "Узкая отдельностоящая посудомойка на 10 комплектов — подходит даже для небольшой кухни.",
    dims: [45, 85, 60, 38], stock: [3, 1],
  }),

  // ——— Вытяжки ———
  p({
    slug: "electrolux-lfv616k", name: "Вытяжка Electrolux LFV616K", model: "LFV616K", brand: "electrolux",
    category: "vytyazhki", sub: "naklonnye", price: 34990, popularity: 63,
    kind: "hood", finish: "black",
    specs: { hoodWidth: 60, airflow: 600, noise: 54 },
    keySpecs: ["hoodWidth", "airflow", "noise"],
    description: "Наклонная вытяжка из чёрного стекла с сенсорным управлением и LED-подсветкой.",
    dims: [60, 37, 38, 14],
  }),
  p({
    slug: "hofmann-ch-90x", name: "Вытяжка Hofmann CH-90X", model: "CH-90X", brand: "hofmann",
    category: "vytyazhki", sub: "kupolnye", price: 24990, popularity: 55,
    kind: "hood", finish: "steel",
    specs: { hoodWidth: 90, airflow: 750, noise: 58 },
    keySpecs: ["hoodWidth", "airflow", "noise"],
    description: "Купольная вытяжка из нержавеющей стали шириной 90 см для больших варочных поверхностей.",
    dims: [90, 70, 50, 16], stock: [2, 1],
  }),

  // ——— Телевизоры ———
  p({
    slug: "lg-oled55c4", name: "Телевизор LG OLED55C4 55″", model: "OLED55C4RLA", brand: "lg",
    category: "televizory", sub: "oled", price: 139990, oldPrice: 159990, popularity: 94, rating: 4.9, reviews: 28,
    kind: "tv", finish: "graphite",
    specs: { diagonal: 55, resolution: "4K UHD", matrix: "OLED", smart: true, hz: 144, os: "webOS" },
    keySpecs: ["diagonal", "resolution", "matrix", "hz"], warranty: 24,
    description: "OLED evo с самосветящимися пикселями, процессором α9 Gen7 AI и поддержкой Dolby Vision и 144 Гц для игр.",
    dims: [122.5, 70.4, 4.6, 16.6], stock: [3, 1],
  }),
  p({
    slug: "samsung-qe65q80d", name: "Телевизор Samsung QE65Q80D 65″", model: "QE65Q80DAU", brand: "samsung",
    category: "televizory", sub: "qled", price: 119990, popularity: 89, rating: 4.8, reviews: 17,
    kind: "tv", finish: "graphite",
    specs: { diagonal: 65, resolution: "4K UHD", matrix: "QLED", smart: true, hz: 120, os: "Tizen" },
    keySpecs: ["diagonal", "resolution", "matrix", "hz"], warranty: 24,
    description: "QLED с квантовыми точками, локальным затемнением Full Array и процессором NQ4 AI Gen2.",
    dims: [144.9, 83.1, 5.4, 22.6], stock: [2, 0],
  }),
  p({
    slug: "samsung-ue50du7100", name: "Телевизор Samsung UE50DU7100 50″", model: "UE50DU7100U", brand: "samsung",
    category: "televizory", sub: "led", price: 39990, oldPrice: 44990, popularity: 92, rating: 4.6, reviews: 74,
    kind: "tv", finish: "black",
    specs: { diagonal: 50, resolution: "4K UHD", matrix: "LED", smart: true, hz: 60, os: "Tizen" },
    keySpecs: ["diagonal", "resolution", "matrix", "smart"],
    description: "4K-телевизор с процессором Crystal 4K и HDR10+ — оптимальный выбор для гостиной.",
    dims: [111.7, 64.7, 5.9, 11.5], stock: [9, 4],
  }),
  p({
    slug: "artel-ua43h3502", name: "Телевизор Artel UA43H3502 43″", model: "UA43H3502", brand: "artel",
    category: "televizory", sub: "led", price: 21990, popularity: 74, rating: 4.3, reviews: 31,
    kind: "tv", finish: "black",
    specs: { diagonal: 43, resolution: "Full HD", matrix: "LED", smart: true, hz: 60, os: "Android TV" },
    keySpecs: ["diagonal", "resolution", "matrix", "smart"],
    description: "Доступный Smart TV на Android TV с Google Assistant и Chromecast.",
    dims: [96, 56, 8, 6.5], stock: [10, 5],
  }),
  p({
    slug: "lg-75qned86", name: "Телевизор LG 75QNED86 75″", model: "75QNED86T6A", brand: "lg",
    category: "televizory", sub: "qled", price: 189990, popularity: 71, isNew: true,
    kind: "tv", finish: "graphite",
    specs: { diagonal: 75, resolution: "4K UHD", matrix: "QNED", smart: true, hz: 120, os: "webOS" },
    keySpecs: ["diagonal", "resolution", "matrix", "hz"], warranty: 24,
    description: "Большой экран 75″ с технологией QNED: квантовые точки и NanoCell для насыщенных цветов.",
    dims: [167.5, 96.3, 6.1, 32], stock: [1, 0], createdAt: "2026-12-05",
  }),

  // ——— Кондиционеры ———
  p({
    slug: "midea-msag-12hrfn8", name: "Кондиционер Midea MSAG-12HRFN8", model: "MSAG-12HRFN8", brand: "midea",
    category: "kondicionery", sub: "invertornye", price: 42990, popularity: 87, rating: 4.7, reviews: 22,
    kind: "ac", finish: "white",
    specs: { area: 35, inverter: true, btu: 12000, heating: true, noise: 22 },
    keySpecs: ["area", "inverter", "btu", "noise"], warranty: 36,
    description: "Инверторная сплит-система для комнаты до 35 м² с обогревом до −15 °C и Wi-Fi.",
    dims: [80.5, 28.5, 19.4, 9], stock: [6, 2],
  }),
  p({
    slug: "artel-art-09hm", name: "Кондиционер Artel ART-09HM", model: "ART-09HM", brand: "artel",
    category: "kondicionery", sub: "split-sistemy", price: 24990, oldPrice: 27990, popularity: 80, rating: 4.4, reviews: 46,
    kind: "ac", finish: "white",
    specs: { area: 25, inverter: false, btu: 9000, heating: true, noise: 26 },
    keySpecs: ["area", "inverter", "btu", "noise"],
    description: "Надёжная сплит-система для спальни или детской до 25 м².",
    dims: [71.5, 28.5, 19.5, 8], stock: [12, 5],
  }),
  p({
    slug: "lg-dualcool-s12eq", name: "Кондиционер LG DUALCOOL S12EQ", model: "S12EQ", brand: "lg",
    category: "kondicionery", sub: "invertornye", price: 56990, popularity: 77, rating: 4.8, reviews: 12,
    kind: "ac", finish: "white",
    specs: { area: 35, inverter: true, btu: 12000, heating: true, noise: 19 },
    keySpecs: ["area", "inverter", "btu", "noise"], warranty: 36,
    description: "Двойной инверторный компрессор DUAL Inverter: охлаждает на 40% быстрее и экономит до 70% энергии.",
    dims: [83.7, 30.8, 18.9, 10], stock: [4, 1],
  }),

  // ——— Пылесосы ———
  p({
    slug: "samsung-jet-bot-ai", name: "Робот-пылесос Samsung Jet Bot AI+", model: "VR50T95735W", brand: "samsung",
    category: "pylesosy", sub: "roboty", price: 69990, popularity: 75, isNew: true, rating: 4.7, reviews: 8,
    kind: "robot", finish: "white",
    specs: { vacType: "Робот", wet: true, battery: 90, suction: 30 },
    keySpecs: ["vacType", "wet", "battery"], warranty: 24,
    description: "Робот-пылесос с лидаром, распознаванием объектов и станцией самоочистки.",
    dims: [35, 13, 35, 4.5], stock: [2, 0], createdAt: "2026-11-01",
  }),
  p({
    slug: "philips-xc3131", name: "Беспроводной пылесос Philips XC3131", model: "XC3131/01", brand: "philips",
    category: "pylesosy", sub: "vertikalnye", price: 24990, popularity: 73, rating: 4.5, reviews: 21,
    kind: "stick", finish: "graphite",
    specs: { vacType: "Вертикальный", wet: false, battery: 60, suction: 150 },
    keySpecs: ["vacType", "battery", "suction"],
    description: "Лёгкий беспроводной пылесос 2-в-1 с до 60 минут работы и насадкой с LED-подсветкой.",
    dims: [25, 112, 22, 2.6], stock: [5, 2],
  }),
  p({
    slug: "samsung-vc18m3110", name: "Пылесос Samsung VC18M3110", model: "VC18M3110VB", brand: "samsung",
    category: "pylesosy", sub: "s-konteynerom", price: 10990, popularity: 67, rating: 4.4, reviews: 55,
    kind: "vacuum", finish: "black",
    specs: { vacType: "С контейнером", wet: false, suction: 380 },
    keySpecs: ["vacType", "suction"],
    description: "Компактный пылесос с циклонной технологией Anti-Tangle — без мешков и потери мощности.",
    dims: [26, 25, 41, 4.6], stock: [7, 3],
  }),

  // ——— Микроволновки ———
  p({
    slug: "samsung-me88sug", name: "Микроволновая печь Samsung ME88SUG", model: "ME88SUG", brand: "samsung",
    category: "mikrovolnovye-pechi", sub: "solo", price: 9990, popularity: 78, rating: 4.6, reviews: 66,
    kind: "microwave", finish: "black",
    specs: { mwVolume: 23, grill: false, mwPower: 800 },
    keySpecs: ["mwVolume", "mwPower", "grill"],
    description: "Микроволновка с биокерамической эмалью камеры — легко моется и не царапается.",
    dims: [48.9, 27.5, 39.2, 12], stock: [10, 4],
  }),
  p({
    slug: "lg-mh6535gis", name: "Микроволновая печь LG MH6535GIS с грилем", model: "MH6535GIS", brand: "lg",
    category: "mikrovolnovye-pechi", sub: "s-grilem", price: 14990, popularity: 70, rating: 4.7, reviews: 29,
    kind: "microwave", finish: "graphite",
    specs: { mwVolume: 25, grill: true, mwPower: 1000 },
    keySpecs: ["mwVolume", "mwPower", "grill"],
    description: "Инверторная СВЧ-печь с кварцевым грилем и функцией Smart Inverter для равномерного разогрева.",
    dims: [47.6, 27.2, 36.5, 11], stock: [4, 2],
  }),
  p({
    slug: "bosch-bfl524ms0", name: "Встраиваемая микроволновая печь Bosch BFL524MS0", model: "BFL524MS0", brand: "bosch",
    category: "mikrovolnovye-pechi", sub: "vstraivaemye", price: 39990, popularity: 52,
    kind: "microwave", finish: "steel",
    specs: { mwVolume: 20, grill: false, mwPower: 800 },
    keySpecs: ["mwVolume", "mwPower"], warranty: 24,
    description: "Встраиваемая микроволновка серии 6 в едином стиле с духовыми шкафами Bosch.",
    dims: [59.4, 38.2, 31.8, 15], stock: [1, 0],
  }),

  // ——— Кофемашины ———
  p({
    slug: "delonghi-ecam22-110", name: "Кофемашина De'Longhi Magnifica S ECAM22.110.B", model: "ECAM22.110.B", brand: "delonghi",
    category: "kofemashiny", sub: "avtomaticheskie", price: 44990, oldPrice: 49990, popularity: 85, rating: 4.8, reviews: 37,
    kind: "coffee", finish: "black",
    specs: { coffeeType: "Автоматическая", milk: true, pressure: 15 },
    keySpecs: ["coffeeType", "milk", "pressure"], warranty: 24,
    description: "Автоматическая кофемашина со встроенной кофемолкой и ручным капучинатором.",
    dims: [23.8, 35.1, 43, 9], stock: [3, 1],
  }),
  p({
    slug: "philips-ep2231", name: "Кофемашина Philips EP2231 LatteGo", model: "EP2231/40", brand: "philips",
    category: "kofemashiny", sub: "avtomaticheskie", price: 52990, popularity: 79, isNew: true, rating: 4.7, reviews: 10,
    kind: "coffee", finish: "graphite",
    specs: { coffeeType: "Автоматическая", milk: true, pressure: 15 },
    keySpecs: ["coffeeType", "milk", "pressure"], warranty: 24,
    description: "Капучино одним касанием: молочная система LatteGo без трубок моется за 15 секунд.",
    dims: [24.6, 37.1, 43.3, 8], stock: [2, 0], createdAt: "2026-11-25",
  }),
  p({
    slug: "delonghi-ec685-m", name: "Кофемашина рожковая De'Longhi Dedica EC685.M", model: "EC685.M", brand: "delonghi",
    category: "kofemashiny", sub: "rozhkovye", price: 24990, popularity: 62, rating: 4.6, reviews: 19,
    kind: "coffee", finish: "steel",
    specs: { coffeeType: "Рожковая", milk: true, pressure: 15 },
    keySpecs: ["coffeeType", "milk", "pressure"],
    description: "Компактная рожковая кофемашина шириной всего 15 см в корпусе из нержавеющей стали. Классический эспрессо и паровая трубка для капучино.",
    dims: [15, 33, 33, 4.2], stock: [3, 1],
  }),

  // ——— Мелкая техника ———
  p({
    slug: "tefal-ko693", name: "Электрочайник Tefal KO693", model: "KO693810", brand: "tefal",
    category: "melkaya-tehnika", sub: "chayniki", price: 5990, popularity: 65, rating: 4.6, reviews: 48,
    kind: "kettle", finish: "steel",
    specs: { smallType: "Чайник", power: 2400, capacity: 1.7 },
    keySpecs: ["capacity", "power"],
    description: "Стальной чайник с выбором температуры и функцией поддержания тепла.",
    dims: [22, 25, 16, 1.3], stock: [12, 6],
  }),
  p({
    slug: "philips-hr3760", name: "Блендер Philips HR3760", model: "HR3760/00", brand: "philips",
    category: "melkaya-tehnika", sub: "blendery", price: 12990, popularity: 54,
    kind: "blender", finish: "black",
    specs: { smallType: "Блендер", power: 1400, capacity: 2 },
    keySpecs: ["power", "capacity"],
    description: "Мощный стационарный блендер с технологией ProBlend Extreme для смузи и колки льда.",
    dims: [20, 44, 20, 4.5], stock: [4, 2],
  }),
  p({
    slug: "tefal-fv6872", name: "Утюг Tefal Ultragliss FV6872", model: "FV6872E0", brand: "tefal",
    category: "melkaya-tehnika", sub: "utyugi", price: 7490, popularity: 57,
    kind: "iron", finish: "white",
    specs: { smallType: "Утюг", power: 2800 },
    keySpecs: ["power"],
    description: "Утюг с подошвой Durilium AirGlide и паровым ударом 260 г/мин.",
    dims: [13, 15, 31, 1.6], stock: [6, 3],
  }),
];

export const getProduct = (slug: string) => products.find((x) => x.slug === slug);
