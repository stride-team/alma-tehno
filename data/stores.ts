import type { Store } from "@/lib/types";

/** Магазины Alma. Адреса подтверждены по 2ГИС, график — TODO: уточнить у клиента. */
export const stores: Store[] = [
  {
    id: "bishkek-kievskaya",
    name: "Alma на Киевской",
    city: "Бишкек",
    address: "ул. Киевская, 203, 1 этаж",
    phones: ["+996 700 554 451", "+996 704 554 451"],
    whatsapp: "996700554451",
    hours: "Ежедневно 09:00–19:00",
    coords: [42.876153, 74.573501],
    gisUrl: "https://2gis.kg/bishkek/firm/70000001109499789",
  },
  {
    id: "karabalta-truda",
    name: "Alma в Кара-Балте",
    city: "Кара-Балта",
    address: "пр. Труда, 18/1",
    phones: ["+996 704 554 451"],
    whatsapp: "996704554451",
    hours: "Ежедневно 09:00–19:00",
    coords: [42.8143, 73.8487],
    gisUrl: "https://2gis.kg/kara-balta/firm/70000001109499821",
    note: "TODO: подтвердить телефон и график филиала",
  },
];

export const getStore = (id: string) => stores.find((s) => s.id === id);
