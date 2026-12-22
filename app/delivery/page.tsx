import type { Metadata } from "next";
import { site, waLink } from "@/data/site";
import { paymentMethods } from "@/lib/order";
import { formatPrice } from "@/lib/specs";
import { PageHero } from "@/components/content/PageHero";
import { Faq } from "@/components/content/Faq";
import { Icon, WhatsAppIcon, type IconName } from "@/components/icons/Icon";
import { ButtonLink } from "@/components/ui/Button";
import { ApplianceVisual } from "@/components/product/ApplianceVisual";
import { stores } from "@/data/stores";

export const metadata: Metadata = {
  title: "Доставка и оплата",
  description: `Доставка техники по Бишкеку ${site.delivery.terms.replace("в течение ", "за ")}, бесплатно от ${formatPrice(site.delivery.freeFrom)}. Самовывоз из магазинов Alma, оплата наличными, картой или в рассрочку.`,
  alternates: { canonical: "/delivery" },
};

// TODO: требует подтверждения клиента — все условия доставки, зоны и цены ниже
const zones = [
  { zone: "Бишкек", term: "1–2 дня", price: `${formatPrice(site.delivery.priceCity)}, бесплатно от ${formatPrice(site.delivery.freeFrom)}` },
  { zone: "Кара-Балта", term: "1–2 дня", price: `${formatPrice(site.delivery.priceCity)}, бесплатно от ${formatPrice(site.delivery.freeFrom)}` },
  { zone: "Пригороды Бишкека", term: "1–3 дня", price: site.delivery.priceRegion },
  { zone: "Чуйская область", term: "2–4 дня", price: site.delivery.priceRegion },
  { zone: "Другие регионы Кыргызстана", term: "по согласованию", price: site.delivery.priceRegion },
];

const paymentIcons: Record<string, IconName> = { cash: "box", card: "card", installment: "history", online: "bolt" };
const paymentText: Record<string, string> = {
  cash: "Оплачивайте курьеру или на кассе магазина после проверки товара.",
  card: "Visa, Mastercard и Элкарт — терминал у курьера и в магазинах.", // TODO: требует подтверждения клиента
  installment: `На ${site.installment.months.join(", ")} месяцев ${site.installment.note}.`,
  online: "",
};

const faq = [
  { q: "Можно ли проверить технику при получении?", a: "Да. Курьер дождётся, пока вы осмотрите упаковку и корпус. При обнаружении повреждений можно отказаться от товара — мы заменим его." },
  { q: "Поднимаете ли технику на этаж?", a: "Подъём на этаж и вынос упаковки — по договорённости с менеджером при подтверждении заказа. Стоимость зависит от габаритов и наличия лифта." },
  { q: "Как выбрать время доставки?", a: "После оформления заказа менеджер позвонит или напишет в WhatsApp и согласует удобный интервал." },
  { q: "Можно ли забрать заказ самому?", a: `Да, бесплатно из магазинов: ${stores.map((s) => `${s.city}, ${s.address}`).join("; ")}. Мы сообщим, когда товар будет готов к выдаче.` },
  { q: "Когда появится онлайн-оплата?", a: "Мы работаем над подключением оплаты картой на сайте. Сейчас вы можете оплатить при получении — наличными, картой или оформить рассрочку." },
];

export default function DeliveryPage() {
  const terms = [
    { icon: "truck" as const, title: "Доставка по Бишкеку", text: site.delivery.terms.replace(/^в/, "В") },
    { icon: "sparkle" as const, title: `Бесплатно от ${formatPrice(site.delivery.freeFrom)}`, text: `При заказе дешевле — ${formatPrice(site.delivery.priceCity)} по городу.` },
    { icon: "pin" as const, title: "Самовывоз", text: `Бесплатно из ${stores.length} магазинов Alma.` },
    { icon: "card" as const, title: `Рассрочка до ${Math.max(...site.installment.months)} мес.`, text: site.installment.note.replace(/^./, (c) => c.toUpperCase()) + "." },
  ];
  return (
    <>
      <PageHero
        crumbs={[{ href: "/delivery", label: "Доставка и оплата" }]}
        eyebrow="Покупателям"
        title="Доставка и оплата"
        text="Привезём технику бережно и вовремя. Оплачивайте при получении — так, как вам удобно."
        art={<ApplianceVisual kind="fridge" finish="white" className="absolute inset-[16%]" />}
      />

      {/* TODO: требует подтверждения клиента — условия доставки и рассрочки */}
      <section aria-label="Основные условия" className="bg-white py-14 md:py-20">
        <ul className="container-x grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {terms.map((t) => (
            <li key={t.title} className="rounded-3xl bg-porcelain p-6">
              <span className="grid size-12 place-items-center rounded-2xl bg-white text-red">
                <Icon name={t.icon} size={24} />
              </span>
              <h2 className="mt-8 font-display text-[20px] font-bold tracking-tight text-carbon">{t.title}</h2>
              <p className="mt-2 text-[15px] leading-relaxed text-steel">{t.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="zones" className="bg-white pb-16 md:pb-24">
        <div className="container-x">
          <h2 id="zones" className="h-section text-carbon">
            Зоны и сроки доставки
          </h2>
          <div className="mt-8 overflow-x-auto rounded-3xl border border-line">
            <table className="w-full min-w-[560px] text-left text-[15px]">
              <caption className="sr-only">Зоны доставки, сроки и стоимость</caption>
              <thead className="bg-porcelain text-[13px] uppercase tracking-[0.12em] text-steel">
                <tr>
                  <th scope="col" className="px-6 py-4 font-semibold">Зона</th>
                  <th scope="col" className="px-6 py-4 font-semibold">Срок</th>
                  <th scope="col" className="px-6 py-4 font-semibold">Стоимость</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {zones.map((z) => (
                  <tr key={z.zone}>
                    <th scope="row" className="px-6 py-5 font-semibold text-carbon">{z.zone}</th>
                    <td className="px-6 py-5 text-graphite">{z.term}</td>
                    <td className="px-6 py-5 text-graphite">{z.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-[13px] text-steel">Сроки и стоимость для крупногабаритной техники и отдалённых адресов менеджер подтвердит при оформлении.</p>
        </div>
      </section>

      <section aria-labelledby="payment" className="bg-carbon py-16 text-white md:py-24">
        <div className="container-x">
          <h2 id="payment" className="h-section">
            Способы оплаты
          </h2>
          <ul className="mt-10 grid gap-3 md:grid-cols-3">
            {paymentMethods
              .filter((m) => m.enabled)
              .map((m) => (
                <li key={m.value} className="rounded-3xl bg-white/5 p-6 ring-1 ring-white/10 md:p-8">
                  <span className="grid size-12 place-items-center rounded-full bg-red text-white">
                    <Icon name={paymentIcons[m.value] ?? "card"} size={22} />
                  </span>
                  <h3 className="mt-8 font-display text-[22px] font-bold tracking-tight">{m.label}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-white/60">{paymentText[m.value]}</p>
                </li>
              ))}
          </ul>
          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href="/services/rassrochka" variant="light">
              Подробнее о рассрочке
            </ButtonLink>
            <ButtonLink href={waLink("Здравствуйте! Вопрос по доставке и оплате.")} external variant="outline-light">
              <WhatsAppIcon size={18} /> Задать вопрос
            </ButtonLink>
          </div>
        </div>
      </section>

      <Faq items={faq} />
    </>
  );
}
