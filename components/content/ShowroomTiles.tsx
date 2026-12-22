import type { ApplianceKind, Product } from "@/lib/types";
import { ApplianceVisual } from "@/components/product/ApplianceVisual";
import { cn } from "@/lib/cn";

/*
 * «Фото торгового зала» — стилизованная иллюстрация витрины (ряды техники на фоне porcelain).
 * Это плейсхолдер-иллюстрация, а не фотография.
 * TODO: заменить реальными фотографиями залов магазинов (запросить у клиента).
 */
const halls: { label: string; items: { kind: ApplianceKind; finish: Product["finish"] }[] }[] = [
  {
    label: "Зал крупной техники",
    items: [
      { kind: "fridge-sbs", finish: "steel" },
      { kind: "fridge", finish: "black" },
      { kind: "fridge", finish: "white" },
    ],
  },
  {
    label: "Прачечная зона",
    items: [
      { kind: "washer", finish: "white" },
      { kind: "washer", finish: "graphite" },
      { kind: "dryer", finish: "white" },
    ],
  },
  {
    label: "Кухня и встраиваемая техника",
    items: [
      { kind: "oven", finish: "black" },
      { kind: "dishwasher", finish: "steel" },
      { kind: "microwave", finish: "black" },
    ],
  },
];

export function ShowroomTiles({ className }: { className?: string }) {
  return (
    <ul className={cn("no-scrollbar -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 md:gap-4", className)} aria-label="Иллюстрации торговых залов">
      {halls.map((h) => (
        <li key={h.label} className="relative w-[82%] shrink-0 snap-start overflow-hidden rounded-3xl bg-porcelain sm:w-auto">
          <div className="relative flex aspect-[16/10] items-end justify-center gap-[4%] px-[6%] pb-[14%]" role="img" aria-label={`${h.label} — иллюстрация`}>
            {/* «пол» и «стена» витрины */}
            <div className="absolute inset-x-0 bottom-0 h-[22%] bg-gradient-to-b from-[#E9E9E6] to-[#DCDCD8]" aria-hidden />
            <div className="absolute inset-x-[8%] top-[10%] h-[3px] rounded-full bg-red/80" aria-hidden />
            {h.items.map((it, i) => (
              <div key={i} className="relative h-[78%] flex-1">
                <ApplianceVisual kind={it.kind} finish={it.finish} accent={i === 1} />
              </div>
            ))}
          </div>
          <p className="absolute left-4 top-4 rounded-full bg-carbon/85 px-3 py-1.5 text-[12px] font-semibold text-white backdrop-blur">{h.label}</p>
        </li>
      ))}
    </ul>
  );
}
