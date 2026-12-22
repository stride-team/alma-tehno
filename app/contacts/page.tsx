import type { Metadata } from "next";
import { site, waLink } from "@/data/site";
import { stores } from "@/data/stores";
import { PageHero } from "@/components/content/PageHero";
import { StoreDetails, StoreMapFrame } from "@/components/content/StoreDetails";
import { LeadForm } from "@/components/content/LeadForm";
import { Icon, InstagramIcon, WhatsAppIcon } from "@/components/icons/Icon";

export const metadata: Metadata = {
  title: "Контакты и магазины",
  description: `Адреса магазинов ${site.name}: ${stores.map((s) => `${s.city}, ${s.address}`).join("; ")}. Телефон ${site.phone}, WhatsApp, Instagram. Карта и маршрут в 2ГИС.`,
  alternates: { canonical: "/contacts" },
};

export default function ContactsPage() {
  const channels = [
    { href: site.phoneHref, icon: <Icon name="phone" size={22} />, label: "Телефон", value: site.phone, external: false },
    { href: waLink("Здравствуйте!"), icon: <WhatsAppIcon size={22} />, label: "WhatsApp", value: "Ответим в рабочее время", external: true },
    { href: site.instagram, icon: <InstagramIcon size={22} />, label: "Instagram", value: site.instagramHandle, external: true },
    // TODO: требует подтверждения клиента — адрес электронной почты
    { href: `mailto:${site.email}`, icon: <Icon name="send" size={22} />, label: "Почта", value: site.email, external: false },
  ];
  return (
    <>
      <PageHero
        crumbs={[{ href: "/contacts", label: "Контакты" }]}
        eyebrow="Мы на связи"
        title="Контакты"
        text="Приходите в магазины, звоните или пишите в WhatsApp — поможем выбрать технику и ответим на вопросы по заказу."
      />

      <section aria-label="Способы связи" className="bg-white py-12 md:py-16">
        <ul className="container-x grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {channels.map((c) => (
            <li key={c.label}>
              <a
                href={c.href}
                {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group flex h-full items-center gap-4 rounded-3xl bg-porcelain p-5 transition hover:bg-carbon hover:text-white"
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-white text-red transition group-hover:bg-red group-hover:text-white">{c.icon}</span>
                <span className="min-w-0">
                  <span className="block text-[13px] text-steel group-hover:text-white/60">{c.label}</span>
                  <span className="block truncate text-[16px] font-semibold">{c.value}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      {stores.map((s, i) => (
        <section key={s.id} aria-label={s.name} className="bg-white pb-12 md:pb-16">
          <div className="container-x">
            <div className="grid gap-6 rounded-3xl border border-line p-5 md:p-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">
              <StoreDetails store={s} headingLevel={2} />
              <StoreMapFrame store={s} className={i % 2 ? "aspect-[4/3] lg:order-first lg:aspect-auto lg:min-h-[420px]" : "aspect-[4/3] lg:aspect-auto lg:min-h-[420px]"} />
            </div>
          </div>
        </section>
      ))}

      <section aria-label="Заявка" className="bg-porcelain py-16 pb-28 md:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-center">
          <div>
            <h2 className="h-section text-carbon">Напишите нам</h2>
            <p className="mt-5 max-w-md text-[17px] leading-relaxed text-steel">
              Вопрос о наличии, подборе или заказе — оставьте контакты, и мы ответим в WhatsApp.
            </p>
            <p className="mt-6 text-[14px] text-steel">{site.legalName}</p>
          </div>
          <LeadForm topic="Вопрос со страницы «Контакты»" title="Задать вопрос" />
        </div>
      </section>
    </>
  );
}
