import Link from "next/link";
import type { ReactNode } from "react";
import { ApplianceVisual } from "@/components/product/ApplianceVisual";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/icons/Icon";
import { productsByCategory } from "@/lib/catalog";
import { pluralize } from "@/lib/specs";
import { cn } from "@/lib/cn";

const count = (...slugs: string[]) => slugs.reduce((n, s) => n + productsByCategory(s).length, 0);
const models = (n: number) => `${n} ${pluralize(n, ["модель", "модели", "моделей"])}`;

interface Tile {
  title: string;
  text: string;
  href: string;
  n: number;
  tone: "light" | "dark";
  className: string;
  art: ReactNode;
}

/** Общий класс для «картинки» плитки: плавный zoom при наведении */
const zoom = "absolute inset-0 transition-transform duration-[1200ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.06]";

export function CategoryBento() {
  const tiles: Tile[] = [
    {
      title: "Холодильники",
      text: "No Frost, Side-by-Side, морозильные камеры",
      href: "/catalog/holodilniki",
      n: count("holodilniki"),
      tone: "light",
      className: "col-span-2 row-span-1 xs:row-span-2 md:col-span-6 lg:col-span-5 lg:row-span-2",
      art: (
        <div className={zoom}>
          <div className="absolute inset-0 bg-[linear-gradient(160deg,#f3f5f7_0%,#dfe3e8_45%,#c4cad1_100%)]" />
          <div className="absolute -right-[20%] -top-[25%] size-[90%] rounded-full bg-white/60 blur-3xl" />
          <div className="absolute inset-x-0 bottom-0 h-[22%] bg-gradient-to-t from-[#b8bec6]/70 to-transparent" />
          <div className="absolute bottom-[-2%] right-[-6%] h-[88%] w-[78%]">
            <ApplianceVisual kind="fridge-sbs" finish="steel" className="drop-shadow-[0_30px_40px_rgba(40,50,60,0.35)]" />
          </div>
          <div className="absolute bottom-[-2%] right-[38%] h-[70%] w-[46%] opacity-90 max-sm:hidden">
            <ApplianceVisual kind="fridge" finish="white" />
          </div>
        </div>
      ),
    },
    {
      title: "Стиральные машины",
      text: "Инвертор, пар, сушка",
      href: "/catalog/stiralnye-mashiny",
      n: count("stiralnye-mashiny"),
      tone: "dark",
      className: "col-span-1 md:col-span-3 lg:col-span-4",
      art: (
        <div className={zoom}>
          <div className="absolute inset-0 bg-[radial-gradient(120%_120%_at_80%_60%,#3a3d42_0%,#17181a_55%,#0b0b0b_100%)]" />
          {/* макро-кадр барабана */}
          <div className="absolute right-[-60%] top-[-95%] h-[300%] w-[160%] md:right-[-38%] md:top-[-120%] md:w-[110%]">
            <ApplianceVisual kind="washer" finish="graphite" shadow={false} />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/20 to-transparent" />
        </div>
      ),
    },
    {
      title: "Встраиваемая техника",
      text: "Духовые шкафы, варочные панели, вытяжки",
      href: "/catalog/duhovye-shkafy",
      n: count("duhovye-shkafy"),
      tone: "light",
      className: "col-span-1 row-span-1 md:col-span-3 md:row-span-2 lg:col-span-3 lg:row-span-2",
      art: (
        <div className={zoom}>
          {/* архитектурная кухня: стена, столешница, фасады */}
          <div className="absolute inset-0 bg-[linear-gradient(180deg,#efece6_0%,#e4e0d8_100%)]" />
          <div className="absolute inset-y-0 left-[18%] w-px bg-black/5" />
          <div className="absolute inset-y-0 right-[22%] w-px bg-black/5" />
          <div className="absolute inset-x-0 top-[44%] h-[3%] bg-[#1d1d1d]" />
          <div className="absolute inset-x-0 bottom-0 top-[47%] bg-[linear-gradient(180deg,#2b2b2b,#191919)]" />
          <div className="absolute inset-x-[6%] top-[57%] h-px bg-white/10" />
          <div className="absolute left-1/2 top-[22%] w-[78%] -translate-x-1/2">
            <ApplianceVisual kind="hob" finish="black" shadow={false} className="h-auto" />
          </div>
          <div className="absolute left-1/2 top-[52%] w-[82%] -translate-x-1/2">
            <ApplianceVisual kind="oven" finish="black" shadow={false} className="h-auto" />
          </div>
        </div>
      ),
    },
    {
      title: "Мелкая техника",
      text: "Чайники, блендеры, утюги",
      href: "/catalog/melkaya-tehnika",
      n: count("melkaya-tehnika"),
      tone: "light",
      className: "col-span-1 md:col-span-3 lg:col-span-4",
      art: (
        <div className={zoom}>
          <div className="absolute inset-0 bg-[radial-gradient(90%_90%_at_70%_70%,#ffffff_0%,#f1f0ed_55%,#e5e3df_100%)]" />
          <div className="absolute bottom-[8%] right-[6%] h-[22%] w-[68%] rounded-[50%] bg-[#dcdad5]" />
          <div className="absolute bottom-[14%] right-[40%] h-[66%] w-[30%]">
            <ApplianceVisual kind="blender" finish="white" shadow={false} />
          </div>
          <div className="absolute bottom-[12%] right-[2%] h-[78%] w-[40%]">
            <ApplianceVisual kind="coffee" finish="black" shadow={false} />
          </div>
          <div className="absolute bottom-[10%] right-[24%] h-[52%] w-[28%]">
            <ApplianceVisual kind="kettle" finish="steel" shadow={false} />
          </div>
        </div>
      ),
    },
    {
      title: "Телевизоры",
      text: "OLED, QLED и 4K Smart TV",
      href: "/catalog/televizory",
      n: count("televizory"),
      tone: "dark",
      className: "col-span-2 md:col-span-6 lg:col-span-8",
      art: (
        <div className={zoom}>
          {/* минималистичная стена интерьера */}
          <div className="absolute inset-0 bg-[linear-gradient(180deg,#3b3733_0%,#2a2724_70%,#1d1b19_100%)]" />
          <div className="absolute inset-0 opacity-30 [background-image:repeating-linear-gradient(90deg,rgba(255,255,255,0.06)_0_1px,transparent_1px_56px)]" />
          <div className="absolute right-[8%] top-[10%] h-[70%] w-[55%] rounded-full bg-[radial-gradient(closest-side,rgba(237,16,23,0.25),transparent)] blur-2xl" />
          <div className="absolute inset-x-0 bottom-0 h-[16%] bg-[#1a1816]" />
          <div className="absolute bottom-[-4%] right-[8%] aspect-square h-[118%]">
            <ApplianceVisual kind="tv" finish="black" shadow={false} />
          </div>
        </div>
      ),
    },
    {
      title: "Климатическая техника",
      text: "Инверторные сплит-системы",
      href: "/catalog/kondicionery",
      n: count("kondicionery"),
      tone: "light",
      className: "col-span-1 md:col-span-6 lg:col-span-4",
      art: (
        <div className={zoom}>
          {/* светлый интерьер: окно и мягкий свет */}
          <div className="absolute inset-0 bg-[linear-gradient(135deg,#ffffff_0%,#eef3f6_55%,#dbe5ec_100%)]" />
          <div className="absolute -left-[10%] top-0 h-full w-[45%] skew-x-[-12deg] bg-white/70 blur-xl" />
          <div className="absolute right-[-2%] top-[2%] w-[72%] md:top-[-6%] lg:top-[-3%]">
            <ApplianceVisual kind="ac" finish="white" className="h-auto" shadow={false} />
          </div>
        </div>
      ),
    },
  ];

  return (
    <section id="kategorii" aria-labelledby="bento-title" className="container-x py-20 md:py-28">
      <SectionHeading
        eyebrow="Категории"
        title={<span id="bento-title">Всё для современного дома</span>}
        text="От крупной техники до мелочей, которые делают каждый день удобнее."
        link={{ href: "/catalog", label: "Все категории" }}
      />
      <ul className="grid grid-flow-row-dense auto-rows-[200px] grid-cols-2 gap-3 md:auto-rows-[240px] md:grid-cols-6 md:gap-4 lg:auto-rows-[270px] lg:grid-cols-12">
        {tiles.map((t, i) => (
          <li key={t.href + t.title} className={t.className}>
            <Reveal delay={(i % 3) * 0.08} className="h-full">
              <Link
                href={t.href}
                className={cn(
                  "group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl p-4 xs:p-5 md:p-7",
                  t.tone === "dark" ? "text-white" : "text-carbon",
                )}
              >
                <span aria-hidden className="absolute inset-0 overflow-hidden rounded-3xl">
                  {t.art}
                </span>
                <span className="relative z-[1] max-w-[85%]">
                  <span className="block font-display text-[19px] font-bold leading-tight tracking-tight md:text-[26px]">{t.title}</span>
                  <span className={cn("mt-1.5 hidden text-[14px] leading-snug md:block", t.tone === "dark" ? "text-white/60" : "text-graphite/70")}>{t.text}</span>
                </span>
                <span className="relative z-[1] flex items-center justify-between gap-2">
                  <span
                    className={cn(
                      "whitespace-nowrap rounded-full px-2.5 py-1 text-[12px] font-semibold backdrop-blur md:px-3 md:text-[12.5px]",
                      t.tone === "dark" ? "bg-white/10 text-white/80" : "bg-white/70 text-graphite",
                    )}
                  >
                    {models(t.n)}
                  </span>
                  <span
                    className={cn(
                      "grid size-9 shrink-0 place-items-center rounded-full transition-all duration-500 group-hover:bg-red group-hover:text-white md:size-12",
                      t.tone === "dark" ? "bg-white text-carbon" : "bg-carbon text-white",
                    )}
                  >
                    <Icon name="arrow-up-right" size={18} className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:rotate-45" />
                  </span>
                </span>
              </Link>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
