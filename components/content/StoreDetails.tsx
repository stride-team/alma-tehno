import type { Store } from "@/lib/types";
import { waLink } from "@/data/site";
import { Icon, WhatsAppIcon } from "@/components/icons/Icon";
import { buttonClass } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { osmEmbed, telHref } from "./utils";

/** Адрес, график, телефоны и кнопки магазина */
export function StoreDetails({ store, tone = "light", headingLevel = 3 }: { store: Store; tone?: "light" | "dark"; headingLevel?: 2 | 3 }) {
  const dark = tone === "dark";
  const H = headingLevel === 2 ? "h2" : "h3";
  const muted = dark ? "text-white/55" : "text-steel";
  const row = "flex gap-4 py-4";
  const iconBox = cn("grid size-10 shrink-0 place-items-center rounded-full", dark ? "bg-white/8 text-white" : "bg-porcelain text-carbon");
  return (
    <div>
      <p className="text-[12px] font-semibold uppercase tracking-[0.22em] text-red">{store.city}</p>
      <H className={cn("mt-2 font-display text-[28px] font-bold leading-tight tracking-tight md:text-[34px]", dark ? "text-white" : "text-carbon")}>{store.name}</H>
      <ul className={cn("mt-4 divide-y", dark ? "divide-white/10" : "divide-line")}>
        <li className={row}>
          <span className={iconBox}>
            <Icon name="pin" size={18} />
          </span>
          <span>
            <span className={cn("block text-[13px]", muted)}>Адрес</span>
            <span className="text-[16px] font-medium">
              {store.city}, {store.address}
            </span>
          </span>
        </li>
        <li className={row}>
          <span className={iconBox}>
            <Icon name="clock" size={18} />
          </span>
          <span>
            <span className={cn("block text-[13px]", muted)}>Часы работы</span>
            {/* TODO: требует подтверждения клиента — график работы */}
            <span className="text-[16px] font-medium">{store.hours}</span>
          </span>
        </li>
        <li className={row}>
          <span className={iconBox}>
            <Icon name="phone" size={18} />
          </span>
          <span>
            <span className={cn("block text-[13px]", muted)}>Телефоны</span>
            <span className="flex flex-col">
              {store.phones.map((ph) => (
                <a key={ph} href={telHref(ph)} className="text-[16px] font-medium tabular-nums transition hover:text-red">
                  {ph}
                </a>
              ))}
            </span>
          </span>
        </li>
      </ul>
      <div className="mt-5 flex flex-wrap gap-3">
        <a href={store.gisUrl} target="_blank" rel="noopener noreferrer" className={buttonClass("primary", "md")}>
          <Icon name="pin" size={18} />
          Построить маршрут
          <span className="sr-only"> в 2ГИС (откроется в новой вкладке)</span>
        </a>
        <a
          href={waLink(`Здравствуйте! Вопрос по магазину ${store.name} (${store.address}).`, store.whatsapp)}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonClass(dark ? "outline-light" : "outline", "md")}
        >
          <WhatsAppIcon size={18} />
          WhatsApp
        </a>
      </div>
    </div>
  );
}

export function StoreMapFrame({ store, className }: { store: Store; className?: string }) {
  return (
    <div className={cn("relative overflow-hidden rounded-3xl bg-porcelain", className)}>
      {/* Подложка на время загрузки карты (или если карта заблокирована) */}
      <div className="absolute inset-0 grid place-items-center p-6 text-center text-graphite" aria-hidden>
        <div className="flex flex-col items-center gap-3">
          <span className="grid size-12 place-items-center rounded-full bg-red text-white">
            <Icon name="pin" size={22} />
          </span>
          <span className="text-[15px] font-semibold">
            {store.city}, {store.address}
          </span>
        </div>
      </div>
      <iframe
        key={store.id}
        src={osmEmbed(store)}
        title={`Карта: ${store.name}, ${store.city}, ${store.address}`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="absolute inset-0 h-full w-full border-0 grayscale-[0.35]"
      />
    </div>
  );
}
