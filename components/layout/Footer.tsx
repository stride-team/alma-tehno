import Link from "next/link";
import { Logo, AlmaRing } from "../ui/Logo";
import { categories } from "@/data/categories";
import { services } from "@/data/services";
import { site, waLink } from "@/data/site";
import { stores } from "@/data/stores";
import { InstagramIcon, WhatsAppIcon, Icon } from "../icons/Icon";

const cols = [
  {
    title: "Каталог",
    links: categories.slice(0, 8).map((c) => ({ href: `/catalog/${c.slug}`, label: c.short })),
  },
  {
    title: "Покупателям",
    links: [
      { href: "/delivery", label: "Доставка и оплата" },
      { href: "/warranty", label: "Гарантия и возврат" },
      { href: "/sale", label: "Акции" },
      { href: "/new", label: "Новинки" },
      { href: "/brands", label: "Бренды" },
      { href: "/compare", label: "Сравнение" },
      { href: "/journal", label: "Журнал" },
    ],
  },
  {
    title: "Услуги",
    links: services.map((s) => ({ href: `/services/${s.slug}`, label: s.title })),
  },
  {
    title: "О компании",
    links: [
      { href: "/about", label: "Об Alma" },
      { href: "/contacts", label: "Контакты и магазины" },
      { href: "/journal", label: "Журнал ALMA" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-carbon pb-24 text-white md:pb-0">
      <AlmaRing className="pointer-events-none absolute -right-[18vw] -top-[18vw] size-[48vw] opacity-[0.14]" thickness={0.16} />
      <div className="container-x relative">
        <div className="grid gap-12 border-b border-white/10 py-16 md:py-20 lg:grid-cols-[1.2fr_2fr]">
          <div>
            <p className="font-display text-[clamp(28px,3vw,40px)] font-bold leading-tight tracking-tight">
              Подберём технику
              <br />
              <span className="text-white/40">за 10 минут.</span>
            </p>
            <p className="mt-4 max-w-sm text-[15px] text-white/60">Напишите консультанту — пришлём подборку, сравним модели и рассчитаем доставку.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={waLink("Здравствуйте! Помогите подобрать технику.")} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center gap-2 rounded-full bg-[#1FAF5A] px-6 text-[15px] font-semibold hover:brightness-110">
                <WhatsAppIcon size={18} /> Написать в WhatsApp
              </a>
              <a href={site.phoneHref} className="inline-flex h-12 items-center gap-2 rounded-full border border-white/25 px-6 text-[15px] font-semibold hover:border-white">
                <Icon name="phone" size={17} /> {site.phone}
              </a>
            </div>
            <div className="mt-10 space-y-4">
              {stores.map((s) => (
                <div key={s.id} className="text-[14px]">
                  <p className="font-semibold">{s.city}, {s.address}</p>
                  <p className="text-white/50">{s.hours}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-4">
            {cols.map((c) => (
              <nav key={c.title} aria-label={c.title}>
                <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/40">{c.title}</p>
                <ul className="space-y-2.5">
                  {c.links.map((l) => (
                    <li key={l.href + l.label}>
                      <Link href={l.href} className="text-[14px] text-white/75 transition hover:text-white">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="py-12 md:py-16">
          <Logo tone="light" size="xl" className="max-w-full" />
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 py-6 text-[13px] text-white/45 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {site.legalName}. Бишкек, Кыргызстан.</p>
          <div className="flex items-center gap-5">
            <Link href="/warranty" className="hover:text-white">Гарантия и возврат</Link>
            <Link href="/delivery" className="hover:text-white">Условия покупки</Link>
            <a href={site.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram Alma" className="text-white/70 hover:text-white">
              <InstagramIcon size={20} />
            </a>
            <a href={waLink()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp Alma" className="text-white/70 hover:text-white">
              <WhatsAppIcon size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
