import type { ReactNode } from "react";
import { AlmaRing } from "@/components/ui/Logo";
import { Icon, type IconName } from "@/components/icons/Icon";
import { ButtonLink } from "@/components/ui/Button";

/** Пустое состояние для корзины / избранного / сравнения */
export function EmptyState({ icon, title, text, children }: { icon: IconName; title: string; text: ReactNode; children?: ReactNode }) {
  return (
    <div className="relative overflow-hidden rounded-[28px] bg-porcelain px-6 py-14 text-center md:py-20">
      <div className="relative mx-auto mb-8 size-36 md:size-44" aria-hidden>
        <AlmaRing className="absolute inset-0 h-full w-full" thickness={0.16} />
        <span className="absolute inset-0 grid place-items-center text-carbon">
          <Icon name={icon} size={44} strokeWidth={1.4} />
        </span>
      </div>
      <h2 className="font-display text-[clamp(24px,3vw,36px)] font-bold tracking-[-0.03em] text-carbon">{title}</h2>
      <p className="mx-auto mt-3 max-w-md text-[15.5px] leading-relaxed text-steel">{text}</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        {children ?? (
          <ButtonLink href="/catalog" size="lg">
            Перейти в каталог <Icon name="arrow-right" size={18} />
          </ButtonLink>
        )}
      </div>
    </div>
  );
}
