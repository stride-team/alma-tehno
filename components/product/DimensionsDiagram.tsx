import type { Product } from "@/lib/types";
import { ApplianceVisual } from "./ApplianceVisual";

/** Схема габаритов для установки */
export function DimensionsDiagram({ p }: { p: Product }) {
  const { w, h, d } = p.dimensions;
  return (
    <div className="grid items-center gap-8 md:grid-cols-[1fr_280px]">
      <div className="relative mx-auto aspect-square w-full max-w-[460px] rounded-3xl bg-porcelain p-10">
        <div className="relative h-full w-full">
          <ApplianceVisual kind={p.kind} finish={p.finish} shadow={false} accent={false} />
          <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full" aria-hidden>
            <g stroke="#ED1017" strokeWidth="1.5" fill="#ED1017">
              <line x1="20" y1="20" x2="20" y2="380" />
              <line x1="12" y1="20" x2="28" y2="20" />
              <line x1="12" y1="380" x2="28" y2="380" />
              <line x1="20" y1="392" x2="380" y2="392" />
              <line x1="20" y1="384" x2="20" y2="400" />
              <line x1="380" y1="384" x2="380" y2="400" />
            </g>
          </svg>
          <span className="absolute -left-9 top-1/2 -translate-y-1/2 -rotate-90 whitespace-nowrap rounded-full bg-red px-2 py-0.5 text-[11px] font-semibold text-white">{h} см</span>
          <span className="absolute -bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-red px-2 py-0.5 text-[11px] font-semibold text-white">{w} см</span>
        </div>
      </div>
      <dl className="grid grid-cols-2 gap-3 md:grid-cols-1">
        {[
          ["Ширина", `${w} см`],
          ["Высота", `${h} см`],
          ["Глубина", `${d} см`],
          ["Вес", `${p.dimensions.weight} кг`],
        ].map(([k, v]) => (
          <div key={k} className="rounded-2xl border border-line p-4">
            <dt className="text-[12.5px] text-steel">{k}</dt>
            <dd className="font-display text-2xl font-bold tracking-tight text-carbon">{v}</dd>
          </div>
        ))}
        <p className="col-span-2 text-[13px] leading-relaxed text-steel md:col-span-1">
          Для свободной циркуляции воздуха оставьте зазор 3–5 см по бокам и сзади. Точные установочные размеры уточняйте в инструкции производителя.
        </p>
      </dl>
    </div>
  );
}
