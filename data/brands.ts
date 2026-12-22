import type { Brand } from "@/lib/types";

export const brands: Brand[] = [
  { slug: "samsung", name: "Samsung", country: "Южная Корея", description: "Технологичная бытовая техника и телевизоры с умными функциями SmartThings." },
  { slug: "lg", name: "LG", country: "Южная Корея", description: "Инверторные двигатели, OLED-телевизоры и надёжная крупная техника для дома." },
  { slug: "bosch", name: "Bosch", country: "Германия", description: "Немецкая инженерия: стиральные машины, посудомойки и встраиваемая техника." },
  { slug: "beko", name: "Beko", country: "Турция", description: "Практичная европейская техника с оптимальным соотношением цены и качества." },
  { slug: "artel", name: "Artel", country: "Узбекистан", description: "Доступная техника для дома: кондиционеры, холодильники, телевизоры." },
  { slug: "hofmann", name: "Hofmann", country: "Турция", description: "Холодильники и встраиваемая техника с выразительным дизайном." },
  { slug: "electrolux", name: "Electrolux", country: "Швеция", description: "Скандинавский подход к удобству: кухня, уход за одеждой, климат." },
  { slug: "haier", name: "Haier", country: "Китай", description: "Мировой лидер по объёму продаж крупной бытовой техники." },
  { slug: "midea", name: "Midea", country: "Китай", description: "Кондиционеры, микроволновые печи и умная техника для каждого дома." },
  { slug: "philips", name: "Philips", country: "Нидерланды", description: "Кофемашины, пылесосы и техника для ухода за домом." },
  { slug: "delonghi", name: "De'Longhi", country: "Италия", description: "Итальянские кофемашины и кухонная техника." },
  { slug: "tefal", name: "Tefal", country: "Франция", description: "Мелкая бытовая техника для кухни и ухода за одеждой." },
];

export const getBrand = (slug: string) => brands.find((b) => b.slug === slug);
