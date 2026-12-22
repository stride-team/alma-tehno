import Link from "next/link";
import type { Campaign } from "@/lib/types";
import { ApplianceVisual } from "../product/ApplianceVisual";
import { AlmaRing } from "../ui/Logo";
import { Icon } from "../icons/Icon";
import { cn } from "@/lib/cn";
import { pluralize } from "@/lib/specs";

export const campaignTheme = {
  dark: { bg: "bg-carbon", text: "text-white", sub: "text-white/65", pill: "bg-red text-white", finish: "black" as const },
  red: { bg: "bg-red", text: "text-white", sub: "text-white/80", pill: "bg-carbon text-white", finish: "steel" as const },
  light: { bg: "bg-porcelain", text: "text-carbon", sub: "text-steel", pill: "bg-red text-white", finish: "white" as const },
};

/** Визуальная карточка акции для /sale и связанных акций */
export function CampaignCard({ c, count, className }: { c: Campaign; count?: number; className?: string }) {
  const t = campaignTheme[c.theme];
  return (
    <Link
      href={`/promo/${c.slug}`}
      className={cn(
        "group relative flex min-h-[360px] md:min-h-[400px] flex-col overflow-hidden rounded-3xl p-6 outline-offset-4 transition-transform duration-500 hover:-translate-y-1 md:p-8",
        t.bg,
        t.text,
        c.theme === "light" && "ring-1 ring-line",
        className,
      )}
    >
      <div className="relative z-10 max-w-[92%] md:max-w-[88%]">
        <span className={cn("inline-flex rounded-full px-3 py-1 text-[12px] font-semibold uppercase tracking-wider", t.pill)}>Акция</span>
        <h3 className="mt-4 font-display text-[clamp(24px,2.4vw,32px)] font-bold leading-[1.05] tracking-[-0.03em]">{c.title}</h3>
        <p className={cn("mt-2 text-[15px] leading-snug", t.sub)}>{c.subtitle}</p>
      </div>
      <div className="pointer-events-none absolute -bottom-12 -right-12 size-[230px] md:size-[250px]" aria-hidden>
        <AlmaRing
          className={cn("absolute inset-0 size-full transition-transform duration-700 group-hover:rotate-12", c.theme === "red" && "opacity-25 mix-blend-multiply")}
          thickness={0.16}
        />
        <div className="absolute inset-[14%] flex items-center justify-center">
          {c.kinds.slice(0, 1).map((k) => (
            <div key={k} className="w-[78%] transition-transform duration-500 group-hover:scale-110">
              <ApplianceVisual kind={k} finish={t.finish} shadow={false} />
            </div>
          ))}
        </div>
      </div>
      <span className="relative z-10 mt-auto inline-flex items-center gap-2 pt-8 text-[15px] font-semibold">
        Смотреть {count !== undefined ? `${count} ${pluralize(count, ["товар", "товара", "товаров"])}` : "предложение"}
        <Icon name="arrow-right" size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
      </span>
    </Link>
  );
}
