import { ApplianceVisual } from "@/components/product/ApplianceVisual";
import { AlmaRing } from "@/components/ui/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/icons/Icon";
import { activeBrands } from "@/lib/catalog";
import { stores } from "@/data/stores";
import { pluralize } from "@/lib/specs";
import { HeroFx } from "./HeroFx";

/**
 * Кинематографический hero главной страницы.
 * Вся разметка рендерится на сервере (LCP — заголовок, виден сразу);
 * HeroFx лениво подгружает GSAP и добавляет вход слоёв, параллакс и scroll-scrub.
 */
export function Hero() {
  const brandCount = activeBrands().length;
  const storeCount = stores.length;

  const stats = [
    { value: String(storeCount), label: `${pluralize(storeCount, ["магазин", "магазина", "магазинов"])} в Кыргызстане` },
    { value: String(brandCount), label: `${pluralize(brandCount, ["бренд", "бренда", "брендов"])} в каталоге` },
    // TODO: требует подтверждения клиента — сроки доставки
    { value: "1–2 дня", label: "доставка по Бишкеку" },
  ];

  return (
    <section
      data-hero
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-carbon text-white"
    >
      <style>{heroCss}</style>
      {/* без JS слои просто видимы */}
      <noscript>
        <style>{`[data-hero-layer],[data-hero-ring]{opacity:1!important}`}</style>
      </noscript>

      {/* фон: мягкий графитовый свет + сетка-шум */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_75%_40%,#2a2a2a_0%,#141414_45%,#0b0b0b_75%)]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/70 to-transparent" />
        <div className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(rgba(255,255,255,.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.5)_1px,transparent_1px)] [background-size:80px_80px] [mask-image:radial-gradient(70%_60%_at_70%_45%,#000,transparent)]" />
      </div>

      <div className="container-x relative grid min-h-[calc(85svh)] grid-cols-1 items-center gap-6 pb-10 pt-10 lg:grid-cols-12 lg:gap-8 lg:pb-16 lg:pt-12">
        {/* Текст */}
        <div className="relative z-10 lg:col-span-6 xl:col-span-6">
          <p className="hero-fade mb-6 flex items-center gap-2.5 text-[12px] font-semibold uppercase tracking-[0.24em] text-white/60" style={{ animationDelay: "0.05s" }}>
            <span className="inline-block size-2 rounded-full border-2 border-red" />
            Alma Техно · Бишкек
          </p>
          <h1 id="hero-title" className="h-display text-white">
            <span className="line-mask">
              <span className="hero-line inline-block">Техника</span>
            </span>
            <span className="line-mask">
              <span className="hero-line inline-block" style={{ animationDelay: "0.08s" }}>
                для вашей
              </span>
            </span>
            <span className="line-mask">
              <span className="hero-line inline-block" style={{ animationDelay: "0.16s" }}>
                жизни<span className="text-red">.</span>
              </span>
            </span>
          </h1>
          <p className="hero-fade mt-6 max-w-md text-[17px] leading-relaxed text-white/65 md:text-lg" style={{ animationDelay: "0.25s" }}>
            Современные решения для кухни, дома и повседневного комфорта.
          </p>
          <div className="hero-fade mt-8 flex flex-wrap gap-3" style={{ animationDelay: "0.35s" }}>
            <ButtonLink href="/catalog" size="lg" className="max-sm:h-12 max-sm:px-6">
              Смотреть каталог
              <Icon name="arrow-right" size={18} />
            </ButtonLink>
            <ButtonLink href="#podbor" variant="outline-light" size="lg" className="max-sm:h-12 max-sm:px-6">
              Подобрать технику
            </ButtonLink>
          </div>

          <dl className="hero-fade mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-white/10 pt-6 lg:mt-14" style={{ animationDelay: "0.45s" }}>
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse gap-1">
                <dt className="text-[12.5px] leading-snug text-white/50">{s.label}</dt>
                <dd className="font-display text-2xl font-bold tracking-tight text-white md:text-[28px]">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Композиция */}
        <div className="relative lg:col-span-6 xl:col-span-6" aria-hidden>
          <div data-hero-stage className="relative mx-auto aspect-[1/0.86] w-full max-w-[560px] [perspective:1400px] lg:max-w-none">
            <div data-hero-scene className="absolute inset-0 will-change-transform">
              {/* кольцо */}
              <div data-hero-ring data-depth="0.25" className="absolute left-1/2 top-[46%] w-[78%] -translate-x-1/2 -translate-y-1/2 opacity-0">
                <div className="absolute inset-[-12%] rounded-full bg-[radial-gradient(closest-side,rgba(237,16,23,0.38),transparent)] blur-2xl" />
                <AlmaRing glow thickness={0.16} className="relative block h-auto w-full drop-shadow-[0_0_60px_rgba(237,16,23,0.45)]" />
              </div>

              {/* пол / отражение */}
              <div className="absolute inset-x-[6%] bottom-[5%] h-[14%] rounded-[100%] bg-[radial-gradient(closest-side,rgba(255,255,255,0.10),transparent)]" />

              {/* задний план: холодильник */}
              <div data-hero-layer data-depth="0.5" className="absolute bottom-[9%] left-[14%] w-[76%] opacity-0">
                <ApplianceVisual kind="fridge" finish="steel" className="h-auto drop-shadow-[0_40px_50px_rgba(0,0,0,0.6)]" />
              </div>
              {/* передний план: стиральная машина */}
              <div data-hero-layer data-depth="0.9" className="absolute bottom-[-7%] right-[-9%] w-[54%] opacity-0">
                <ApplianceVisual kind="washer" finish="white" className="h-auto drop-shadow-[0_40px_40px_rgba(0,0,0,0.65)]" />
              </div>
              {/* передний план: духовой шкаф */}
              <div data-hero-layer data-depth="1.1" className="absolute bottom-[-9%] left-[-8%] w-[62%] opacity-0">
                <ApplianceVisual kind="oven" finish="black" className="h-auto drop-shadow-[0_40px_40px_rgba(0,0,0,0.7)]" />
              </div>

              {/* блик за курсором */}
              <div
                data-hero-spec
                className="pointer-events-none absolute left-0 top-0 size-[46%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(255,255,255,0.22),transparent)] opacity-0 mix-blend-overlay"
              />
            </div>
          </div>
        </div>
      </div>

      {/* scroll cue */}
      <a
        href="#kategorii"
        className="hero-fade group absolute bottom-6 right-[clamp(16px,3.2vw,48px)] hidden flex-col items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-white/45 transition hover:text-white lg:flex"
        style={{ animationDelay: "0.8s" }}
      >
        Листайте
        <span className="relative block h-10 w-px overflow-hidden bg-white/15">
          <span className="hero-cue absolute inset-x-0 top-0 h-1/2 bg-red" />
        </span>
      </a>

      <HeroFx />
    </section>
  );
}

const heroCss = `
@keyframes hero-line-in { from { transform: translateY(102%); } to { transform: none; } }
@keyframes hero-fade-in { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }
@keyframes hero-cue { 0% { transform: translateY(-100%); } 100% { transform: translateY(200%); } }
.hero-line { animation: hero-line-in 0.85s cubic-bezier(0.16,1,0.3,1) both; }
.hero-fade { animation: hero-fade-in 0.8s cubic-bezier(0.16,1,0.3,1) both; }
.hero-cue { animation: hero-cue 1.8s cubic-bezier(0.65,0,0.35,1) infinite; }
@media (prefers-reduced-motion: reduce) {
  .hero-line, .hero-fade, .hero-cue { animation: none !important; }
  [data-hero-layer], [data-hero-ring] { opacity: 1 !important; }
}
`;
