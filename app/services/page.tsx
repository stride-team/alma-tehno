import type { Metadata } from "next";
import Link from "next/link";
import { services } from "@/data/services";
import { PageHero } from "@/components/content/PageHero";
import { LeadForm } from "@/components/content/LeadForm";
import { Icon, WhatsAppIcon } from "@/components/icons/Icon";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { ApplianceVisual } from "@/components/product/ApplianceVisual";
import { waLink } from "@/data/site";

export const metadata: Metadata = {
  title: "Услуги — подбор, доставка, установка и рассрочка",
  description:
    "Сервис Alma Техно в Бишкеке и Кара-Балте: помощь в подборе техники, доставка, установка и подключение, комплектация квартир, гарантийное обслуживание и рассрочка.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        tone="dark"
        crumbs={[{ href: "/services", label: "Услуги" }]}
        eyebrow="Сервис Alma"
        title={
          <>
            Не просто техника.
            <br />
            <span className="text-white/50">Забота о комфорте</span>
          </>
        }
        text="От первого вопроса до запуска техники у вас дома — мы рядом на каждом шаге."
        art={<ApplianceVisual kind="washer" finish="white" className="absolute inset-[14%]" />}
      >
        <ButtonLink href={waLink("Здравствуйте! Хочу узнать об услугах Alma.")} external size="lg">
          <WhatsAppIcon size={20} /> Спросить в WhatsApp
        </ButtonLink>
      </PageHero>

      <section aria-label="Список услуг" className="bg-white py-16 md:py-24">
        <div className="container-x">
          <ol className="divide-y divide-line border-y border-line">
            {services.map((s, i) => (
              <li key={s.slug}>
                <Reveal y={16}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="group grid items-center gap-4 py-7 md:grid-cols-[80px_1fr_1.2fr_auto] md:gap-8 md:py-9"
                  >
                    <span className="flex items-center gap-4">
                      <span className="grid size-14 place-items-center rounded-2xl bg-porcelain text-red transition group-hover:bg-red group-hover:text-white">
                        <Icon name={s.icon} size={26} />
                      </span>
                      <span className="font-display text-sm font-semibold tabular-nums text-steel md:hidden">0{i + 1}</span>
                    </span>
                    <h2 className="font-display text-[26px] font-bold leading-tight tracking-tight text-carbon transition group-hover:text-red md:text-[34px]">
                      {s.title}
                    </h2>
                    <p className="text-[16px] leading-relaxed text-steel">{s.short}</p>
                    <span className="hidden size-12 place-items-center rounded-full border border-line text-carbon transition group-hover:border-red group-hover:bg-red group-hover:text-white md:grid">
                      <Icon name="arrow-right" size={20} />
                    </span>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-label="Заявка" className="bg-porcelain py-16 pb-28 md:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-center">
          <div>
            <h2 className="h-section text-carbon">Не знаете, с чего начать?</h2>
            <p className="mt-5 max-w-md text-[17px] leading-relaxed text-steel">
              Опишите задачу в двух словах — консультант подскажет, какие услуги понадобятся, и рассчитает стоимость.
            </p>
          </div>
          <LeadForm topic="Консультация по услугам" />
        </div>
      </section>
    </>
  );
}
