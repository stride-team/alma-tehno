import type { Store } from "@/lib/types";

/** «18 ноября 2026» — одинаково на сервере и в браузере */
export function formatDateRu(iso: string) {
  return new Intl.DateTimeFormat("ru-RU", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })
    .format(new Date(`${iso}T00:00:00Z`))
    .replace(/\s?г\.$/, "");
}

/** Ссылка на встраиваемую карту OpenStreetMap с маркером магазина */
export function osmEmbed(store: Store, d = 0.006) {
  const [lat, lon] = store.coords;
  const bbox = [lon - d * 1.6, lat - d, lon + d * 1.6, lat + d].map((n) => n.toFixed(5)).join(",");
  return `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat},${lon}`;
}

export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;
