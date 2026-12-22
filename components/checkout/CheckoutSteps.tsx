import Link from "next/link";
import { Icon } from "@/components/icons/Icon";
import { cn } from "@/lib/cn";

const steps = [
  { label: "Корзина", href: "/cart" },
  { label: "Данные" },
  { label: "Готово" },
];

/** Индикатор шагов оформления: 0 — корзина, 1 — данные, 2 — готово */
export function CheckoutSteps({ current }: { current: 0 | 1 | 2 }) {
  return (
    <ol aria-label="Шаги оформления" className="flex items-center gap-2 text-[13px] font-medium sm:gap-3">
      {steps.map((s, i) => {
        const done = i < current;
        const active = i === current;
        const inner = (
          <>
            <span
              className={cn(
                "grid size-7 shrink-0 place-items-center rounded-full text-[12px] font-bold transition-colors",
                done ? "bg-carbon text-white" : active ? "bg-red text-white" : "bg-porcelain text-steel",
              )}
            >
              {done ? <Icon name="check" size={14} strokeWidth={2.4} /> : i + 1}
            </span>
            <span className={cn(active ? "text-carbon" : done ? "text-graphite" : "text-steel")}>{s.label}</span>
          </>
        );
        return (
          <li key={s.label} className="flex items-center gap-2 sm:gap-3" aria-current={active ? "step" : undefined}>
            {i > 0 ? <span aria-hidden className={cn("h-px w-5 sm:w-10", done || active ? "bg-carbon/40" : "bg-line")} /> : null}
            {s.href && done && current < 2 ? (
              <Link href={s.href} className="flex items-center gap-2 rounded-full transition hover:text-red focus-visible:outline-2 focus-visible:outline-red">
                {inner}
              </Link>
            ) : (
              <span className="flex items-center gap-2">{inner}</span>
            )}
          </li>
        );
      })}
    </ol>
  );
}
