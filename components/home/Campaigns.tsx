import Link from "next/link";
import { campaigns } from "@/data/campaigns";
import { ApplianceVisual } from "@/components/product/ApplianceVisual";
import { AlmaRing } from "@/components/ui/Logo";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/icons/Icon";
import { buttonClass } from "@/components/ui/Button";
import { getProductBySlug } from "@/lib/catalog";
import { pluralize } from "@/lib/specs";
import { cn } from "@/lib/cn";
import type { Campaign, Product } from "@/lib/types";

const themes = {
  dark: {
    card: "bg-carbon text-white",
    bg: "bg-[radial-gradient(90%_120%_at_80%_50%,#2b2b2b_0%,#111_55%,#0b0b0b_100%)]",
    sub: "text-white/60",
    eyebrow: "text-red",
    chip: "bg-white/10 text-white/80",
    btn: buttonClass("primary", "lg"),
    finish: "steel" as Product["finish"],
  },
  red: {
    card: "bg-red text-white",
    bg: "bg-[radial-gradient(90%_120%_at_20%_40%,#ff3a2e_0%,#ED1017_45%,#a8060d_100%)]",
    sub: "text-white/75",
    eyebrow: "text-white",
    chip: "bg-black/15 text-white",
    btn: buttonClass("light", "lg"),
    finish: "steel" as Product["finish"],
  },
  light: {
    card: "bg-porcelain text-carbon",
    bg: "bg-[radial-gradient(90%_120%_at_80%_50%,#ffffff_0%,#f5f5f3_55%,#e9e9e5_100%)]",
    sub: "text-graphite/70",
    eyebrow: "text-red",
    chip: "bg-white text-graphite",
    btn: buttonClass("dark", "lg"),
    finish: "white" as Product["finish"],
  },
} satisfies Record<Campaign["theme"], unknown>;

/** Позиции трёх предметов композиции: [задний, левый передний, правый передний] */
const slots = [
  "left-[26%] bottom-[10%] w-[52%] z-[1]",
  "left-[-4%] bottom-[2%] w-[46%] z-[2]",
  "right-[-4%] bottom-[4%] w-[44%] z-[2]",
];

export function Campaigns() {
  return (
    <section aria-labelledby="campaigns-title" className="container-x py-20 md:py-28">
      <h2 id="campaigns-title" className="sr-only">
        Акции и спецпредложения
      </h2>
      <div className="flex flex-col gap-4 md:gap-6">
        {campaigns.map((c, i) => {
          const t = themes[c.theme];
          const n = c.productSlugs.filter((s) => getProductBySlug(s)).length;
          const flip = i % 2 === 1;
          return (
            <Reveal key={c.slug} y={40}>
              <article className={cn("group relative isolate overflow-hidden rounded-3xl md:rounded-[36px]", t.card)}>
                <div aria-hidden className={cn("absolute inset-0 -z-10", t.bg)} />
                <div className={cn("grid items-center gap-2 md:min-h-[520px] md:grid-cols-2", flip && "md:[&>*:first-child]:order-2")}>
                  <div className="relative z-[2] p-7 pb-0 sm:p-10 sm:pb-0 md:p-14 lg:p-16">
                    <p className={cn("mb-5 flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.22em]", t.eyebrow)}>
                      <span className="inline-block size-2 rounded-full border-2 border-current" />
                      Акция
                    </p>
                    <h3 className="font-display text-[clamp(2rem,4.2vw,3.6rem)] font-bold leading-[1.02] tracking-[-0.035em]">{c.title}</h3>
                    <p className="mt-4 text-lg font-semibold md:text-xl">{c.subtitle}</p>
                    <p className={cn("mt-3 max-w-md text-[15.5px] leading-relaxed", t.sub)}>{c.description}</p>
                    <div className="mt-8 flex flex-wrap items-center gap-4">
                      <Link href={`/promo/${c.slug}`} className={cn(t.btn, "group/btn")}>
                        Смотреть предложения
                        <Icon name="arrow-right" size={18} className="transition-transform group-hover/btn:translate-x-0.5" />
                      </Link>
                      <span className={cn("rounded-full px-3.5 py-1.5 text-[13px] font-semibold", t.chip)}>
                        {n} {pluralize(n, ["товар", "товара", "товаров"])} в акции
                      </span>
                    </div>
                  </div>

                  <div aria-hidden className="relative mx-auto aspect-[1.25/1] w-full max-w-[640px] md:aspect-auto md:h-full md:min-h-[520px]">
                    {c.theme === "red" ? (
                      <div className="absolute left-1/2 top-[48%] aspect-square w-[68%] -translate-x-1/2 -translate-y-1/2 rounded-full border-[44px] border-white/15 transition-transform duration-[1400ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-105 md:border-[64px]" />
                    ) : (
                      <div className="absolute left-1/2 top-[48%] w-[64%] -translate-x-1/2 -translate-y-1/2 transition-transform duration-[1400ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-105">
                        <AlmaRing glow={c.theme === "dark"} thickness={0.15} className={cn("block h-auto w-full", c.theme === "light" && "opacity-90")} />
                      </div>
                    )}
                    <div className="absolute inset-[6%] transition-transform duration-[1400ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:-translate-y-2">
                      {c.kinds.slice(0, 3).map((k, j) => (
                        <div key={k + j} className={cn("absolute", slots[j])}>
                          <ApplianceVisual
                            kind={k}
                            finish={k === "tv" || k === "hob" ? "black" : t.finish}
                            accent={c.theme !== "red"}
                            className="h-auto drop-shadow-[0_30px_30px_rgba(0,0,0,0.35)]"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
