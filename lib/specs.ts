import type { SpecValue } from "./types";

/** Справочник характеристик: подпись и единица измерения */
export const specMeta: Record<string, { label: string; unit?: string }> = {
  volume: { label: "Общий объём", unit: "л" },
  height: { label: "Высота", unit: "см" },
  noFrost: { label: "No Frost" },
  chambers: { label: "Камер" },
  energy: { label: "Класс энергопотребления" },
  freezerVolume: { label: "Морозильная камера", unit: "л" },
  load: { label: "Загрузка", unit: "кг" },
  spin: { label: "Отжим", unit: "об/мин" },
  drying: { label: "Сушка" },
  motor: { label: "Двигатель" },
  depth: { label: "Глубина", unit: "см" },
  programs: { label: "Программ" },
  ovenVolume: { label: "Объём камеры", unit: "л" },
  cleaning: { label: "Очистка" },
  steam: { label: "Пар" },
  modes: { label: "Режимов" },
  hobType: { label: "Тип поверхности" },
  burners: { label: "Конфорок" },
  width: { label: "Ширина", unit: "см" },
  sets: { label: "Комплектов посуды" },
  install: { label: "Установка" },
  noise: { label: "Уровень шума", unit: "дБ" },
  hoodWidth: { label: "Ширина", unit: "см" },
  airflow: { label: "Производительность", unit: "м³/ч" },
  diagonal: { label: "Диагональ", unit: "″" },
  resolution: { label: "Разрешение" },
  matrix: { label: "Матрица" },
  smart: { label: "Smart TV" },
  hz: { label: "Частота", unit: "Гц" },
  os: { label: "Платформа" },
  area: { label: "Площадь", unit: "м²" },
  inverter: { label: "Инвертор" },
  btu: { label: "Мощность", unit: "BTU" },
  heating: { label: "Обогрев" },
  vacType: { label: "Тип" },
  wet: { label: "Влажная уборка" },
  battery: { label: "Автономность", unit: "мин" },
  suction: { label: "Мощность всасывания", unit: "Вт" },
  mwVolume: { label: "Объём", unit: "л" },
  grill: { label: "Гриль" },
  mwPower: { label: "Мощность СВЧ", unit: "Вт" },
  coffeeType: { label: "Тип" },
  milk: { label: "Капучинатор" },
  pressure: { label: "Давление", unit: "бар" },
  smallType: { label: "Тип" },
  power: { label: "Мощность", unit: "Вт" },
  capacity: { label: "Объём", unit: "л" },
};

export function formatSpec(key: string, value: SpecValue | undefined): string {
  if (value === undefined || value === null || value === "") return "—";
  if (typeof value === "boolean") return value ? "Да" : "Нет";
  const unit = specMeta[key]?.unit;
  if (typeof value === "number") {
    const n = value.toLocaleString("ru-RU");
    return unit ? `${n} ${unit}` : n;
  }
  return unit ? `${value} ${unit}` : value;
}

export const specLabel = (key: string) => specMeta[key]?.label ?? key;

export function formatPrice(value: number) {
  return `${Math.round(value).toLocaleString("ru-RU").replace(/,/g, " ")} сом`;
}

export function pluralize(n: number, forms: [string, string, string]) {
  const n10 = n % 10;
  const n100 = n % 100;
  if (n10 === 1 && n100 !== 11) return forms[0];
  if (n10 >= 2 && n10 <= 4 && (n100 < 10 || n100 >= 20)) return forms[1];
  return forms[2];
}
