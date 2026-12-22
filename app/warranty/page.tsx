import type { Metadata } from "next";
import { site, waLink } from "@/data/site";
import { PageHero } from "@/components/content/PageHero";
import { Faq } from "@/components/content/Faq";
import { Icon, WhatsAppIcon } from "@/components/icons/Icon";
import { ButtonLink } from "@/components/ui/Button";
import { ApplianceVisual } from "@/components/product/ApplianceVisual";
import { pluralize } from "@/lib/specs";

const days = site.warranty.returnDays;
const daysLabel = `${days} ${pluralize(days, ["день", "дня", "дней"])}`;

export const metadata: Metadata = {
  title: "Гарантия и возврат",
  description: `Официальная гарантия производителя на всю технику Alma Техно, помощь с сервисным центром и возврат в течение ${daysLabel}. Как оформить обращение.`,
  alternates: { canonical: "/warranty" },
};

// TODO: требует подтверждения клиента — сроки гарантии, условия возврата и список сервисов
const steps = [
  { title: "Свяжитесь с нами", text: "Напишите в WhatsApp или позвоните. Опишите проблему, приложите фото или видео." },
  { title: "Подготовьте документы", text: "Чек или номер заказа, гарантийный талон и паспорт покупателя." },
  { title: "Диагностика", text: "Направим в авторизованный сервисный центр или организуем выезд мастера." },
  { title: "Решение", text: "Ремонт, замена товара или возврат денег — в соответствии с законодательством КР." },
];

const faq = [
  { q: "Какой срок гарантии на технику?", a: "Срок гарантии устанавливает производитель — обычно от 12 месяцев, на компрессоры и инверторные двигатели некоторых брендов — до 10 лет. Точный срок указан в карточке товара и гарантийном талоне." },
  { q: "Можно ли вернуть технику, если она не подошла?", a: `Да, в течение ${daysLabel} со дня покупки, если товар не был в употреблении, сохранены товарный вид, упаковка, комплектация и чек.` },
  { q: "Что делать, если техника сломалась?", a: "Не пытайтесь ремонтировать её самостоятельно — это может лишить гарантии. Напишите нам, и мы подскажем ближайший авторизованный сервисный центр." },
  { q: "Сохранится ли гарантия при сторонней установке?", a: "Некоторые производители требуют установку специалистом. Чтобы не рисковать, воспользуйтесь услугой установки Alma — мастера соблюдают требования брендов." },
  { q: "Сколько времени занимает возврат денег?", a: "Обычно до 10 дней после проверки товара. При оплате картой деньги вернутся на ту же карту." },
];

export default function WarrantyPage() {
  return (
    <>
      <PageHero
        crumbs={[{ href: "/warranty", label: "Гарантия и возврат" }]}
        eyebrow="Покупателям"
        title="Гарантия и возврат"
        text="Вся техника в Alma — официальная, с гарантией производителя. Если что-то пошло не так, мы поможем."
        art={<ApplianceVisual kind="washer" finish="steel" className="absolute inset-[16%]" />}
      />

      <section aria-label="Условия" className="bg-white py-14 md:py-20">
        <div className="container-x grid gap-3 md:grid-cols-2">
          <article className="rounded-3xl bg-carbon p-8 text-white md:p-12">
            <Icon name="shield" size={34} className="text-red" />
            <h2 className="mt-10 font-display text-[30px] font-bold leading-tight tracking-tight md:text-[40px]">Официальная гарантия</h2>
            <p className="mt-4 max-w-md text-[16px] leading-relaxed text-white/65">
              Гарантийные обязательства производителя на весь ассортимент. Обслуживание — в авторизованных сервисных центрах Кыргызстана.
            </p>
            <ul className="mt-8 space-y-3 text-[15px]">
              {["Гарантийный талон в каждой коробке", "Помощь с обращением в сервис", "Консультации по эксплуатации"].map((t) => (
                <li key={t} className="flex items-center gap-3">
                  <Icon name="check" size={18} className="text-red" /> {t}
                </li>
              ))}
            </ul>
          </article>
          <article className="relative overflow-hidden rounded-3xl bg-porcelain p-8 md:p-12">
            <p className="font-display text-[clamp(96px,14vw,180px)] font-extrabold leading-[0.85] tracking-[-0.06em] text-red">{days}</p>
            <h2 className="mt-4 font-display text-[30px] font-bold leading-tight tracking-tight text-carbon md:text-[40px]">
              {pluralize(days, ["день", "дня", "дней"])} на возврат
            </h2>
            <p className="mt-4 max-w-md text-[16px] leading-relaxed text-steel">
              Если техника не подошла, верните её в течение {daysLabel}: товар без следов использования, в упаковке, с полной комплектацией и чеком.
            </p>
          </article>
        </div>
      </section>

      <section aria-labelledby="how" className="bg-white pb-16 md:pb-24">
        <div className="container-x">
          <h2 id="how" className="h-section text-carbon">
            Как оформить обращение
          </h2>
          <ol className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.title} className="flex flex-col rounded-3xl border border-line p-6">
                <span className="font-display text-[44px] font-extrabold leading-none tracking-tight text-red">0{i + 1}</span>
                <h3 className="mt-8 font-display text-[20px] font-bold tracking-tight text-carbon">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-steel">{s.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href={waLink("Здравствуйте! Хочу обратиться по гарантии / возврату. Номер заказа: ")} external>
              <WhatsAppIcon size={18} /> Написать в WhatsApp
            </ButtonLink>
            <ButtonLink href={site.phoneHref} variant="outline">
              <Icon name="phone" size={18} /> {site.phone}
            </ButtonLink>
          </div>
        </div>
      </section>

      <Faq items={faq} />
    </>
  );
}
