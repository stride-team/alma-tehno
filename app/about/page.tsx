import type { Metadata } from "next";
import { site, waLink } from "@/data/site";
import { stores } from "@/data/stores";
import { activeBrands, categories } from "@/lib/catalog";
import { Logo, AlmaRing } from "@/components/ui/Logo";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal, MaskLines } from "@/components/ui/Reveal";
import { Icon, InstagramIcon, WhatsAppIcon, type IconName } from "@/components/icons/Icon";
import { StoreDetails } from "@/components/content/StoreDetails";
import { ShowroomTiles } from "@/components/content/ShowroomTiles";

export const metadata: Metadata = {
  title: "О компании",
  description: `${site.name} — магазины бытовой техники в Бишкеке и Кара-Балте. Официальная техника ведущих брендов, честные консультации, доставка, установка и рассрочка.`,
  alternates: { canonical: "/about" },
};

const values: { icon: IconName; title: string; text: string }[] = [
  { icon: "consult", title: "Честный совет", text: "Подбираем технику под задачу, а не под план продаж. Если дешёвая модель справится — так и скажем." },
  { icon: "shield", title: "Только официально", text: "Вся техника — с официальной гарантией производителя и документами." },
  { icon: "truck", title: "Сервис до конца", text: "Доставим, подключим и останемся на связи, если понадобится помощь." },
  { icon: "sparkle", title: "Удобно выбирать", text: "Понятный каталог, сравнение моделей и живые витрины в магазинах." },
];

export default function AboutPage() {
  const numbers = [
    { value: String(stores.length), label: "магазина — в Бишкеке и Кара-Балте" },
    { value: `${activeBrands().length}`, label: "брендов техники в каталоге" },
    { value: `${categories.length}`, label: "категорий — от кухни до климата" },
    { value: String(site.warranty.returnDays), label: "дней на возврат без вопросов" },
  ];
  return (
    <>
      <section className="relative overflow-hidden bg-carbon text-white">
        <AlmaRing glow className="pointer-events-none absolute -right-[18vw] top-1/2 size-[70vw] max-w-[980px] -translate-y-1/2 opacity-30 md:opacity-40" thickness={0.16} />
        <div className="container-x relative pb-20 pt-6 md:pb-32 md:pt-8">
          <Breadcrumbs items={[{ href: "/about", label: "О компании" }]} tone="light" />
          <div className="mt-16 md:mt-24">
            <Logo tone="light" size="xl" />
          </div>
          <MaskLines
            as="h1"
            className="mt-12 max-w-4xl font-display text-[clamp(32px,4.6vw,64px)] font-bold leading-[1.02] tracking-[-0.04em]"
            lines={["Техника для вашей жизни —", <span key="2" className="text-white/45">и забота о ней после покупки</span>]}
          />
        </div>
      </section>

      <section aria-labelledby="story" className="bg-white py-16 md:py-28">
        {/* TODO: требует подтверждения клиента — история компании, год основания, формулировки */}
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <h2 id="story" className="h-section text-carbon">
            Кто мы
          </h2>
          <div className="space-y-5 text-[18px] leading-relaxed text-graphite md:text-[20px]">
            <p>
              {site.name} — магазины бытовой техники в Бишкеке и Кара-Балте. Мы помогаем семьям выбирать холодильники, стиральные машины, встраиваемую технику,
              телевизоры и кондиционеры — спокойно, без давления и с понятными условиями.
            </p>
            <p className="text-steel">
              В наших залах технику можно увидеть вживую: открыть дверцы, сравнить размеры и получить консультацию. А на сайте — быстро найти нужную модель,
              сравнить характеристики и оформить заказ в пару касаний.
            </p>
          </div>
        </div>
      </section>

      <section aria-label="Alma в цифрах" className="bg-porcelain py-16 md:py-24">
        <ul className="container-x grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4">
          {numbers.map((n, i) => (
            <li key={n.label}>
              <Reveal delay={i * 0.08}>
                <p className="font-display text-[clamp(64px,9vw,128px)] font-extrabold leading-none tracking-[-0.06em] text-carbon">
                  {n.value}
                  <span className="text-red">.</span>
                </p>
                <p className="mt-3 max-w-[220px] text-[15px] leading-snug text-steel">{n.label}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="values" className="bg-white py-16 md:py-28">
        <div className="container-x">
          <h2 id="values" className="h-section text-carbon">
            Во что мы верим
          </h2>
          <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <li key={v.title}>
                <Reveal delay={i * 0.06} className="h-full">
                  <div className="h-full rounded-3xl border border-line p-6 md:p-8">
                    <span className="grid size-12 place-items-center rounded-2xl bg-red text-white">
                      <Icon name={v.icon} size={24} />
                    </span>
                    <h3 className="mt-10 font-display text-[22px] font-bold tracking-tight text-carbon">{v.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-steel">{v.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="about-stores" className="bg-carbon py-16 text-white md:py-28">
        <div className="container-x">
          <h2 id="about-stores" className="h-section">
            Наши магазины
          </h2>
          <ul className="mt-12 grid gap-4 md:grid-cols-2">
            {stores.map((s) => (
              <li key={s.id} className="rounded-3xl bg-white/5 p-6 ring-1 ring-white/10 md:p-10">
                <StoreDetails store={s} tone="dark" />
              </li>
            ))}
          </ul>
          <ShowroomTiles className="mt-4" />
        </div>
      </section>

      <section aria-label="Instagram" className="bg-white py-16 pb-28 md:py-24">
        <div className="container-x flex flex-col items-start justify-between gap-8 rounded-3xl bg-porcelain p-8 md:flex-row md:items-center md:p-12">
          <div>
            <p className="flex items-center gap-2 text-[14px] font-semibold text-red">
              <InstagramIcon size={18} /> {site.instagramHandle}
            </p>
            <h2 className="mt-3 font-display text-[30px] font-bold leading-tight tracking-tight text-carbon md:text-[40px]">Новинки, акции и обзоры — в Instagram</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href={site.instagram} external variant="dark" size="lg">
              <InstagramIcon size={20} /> Подписаться
            </ButtonLink>
            <ButtonLink href={waLink()} external variant="outline" size="lg">
              <WhatsAppIcon size={20} /> Написать
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
