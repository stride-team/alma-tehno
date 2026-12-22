import Link from "next/link";
import { services } from "@/data/services";
import { Icon } from "@/components/icons/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

/** Главная: «Не просто техника. Забота о вашем комфорте» — 6 услуг */
export function ServicesSection() {
  return (
    <section aria-labelledby="home-services" className="bg-white py-20 md:py-28">
      <div className="container-x">
        <SectionHeading
          eyebrow="Сервис Alma"
          title={
            <span id="home-services">
              Не просто техника.
              <br />
              <span className="text-steel">Забота о вашем комфорте</span>
            </span>
          }
          text="Подберём, привезём, подключим и останемся на связи после покупки."
          link={{ href: "/services", label: "Все услуги" }}
        />
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 md:gap-4">
          {services.map((s, i) => (
            <li key={s.slug}>
              <Reveal delay={(i % 3) * 0.06} className="h-full">
                <Link
                  href={`/services/${s.slug}`}
                  className="group relative flex h-full flex-col overflow-hidden rounded-3xl bg-porcelain p-6 transition-colors duration-500 hover:bg-carbon md:min-h-[280px] md:p-8"
                >
                  <span
                    aria-hidden
                    className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full border-[28px] border-red/0 transition-all duration-700 group-hover:border-red/90 motion-reduce:transition-none"
                  />
                  <div className="relative flex items-start justify-between">
                    <span className="grid size-14 place-items-center rounded-2xl bg-white text-red shadow-sm transition duration-500 group-hover:bg-red group-hover:text-white">
                      <Icon name={s.icon} size={26} />
                    </span>
                    <span className="font-display text-sm font-semibold tabular-nums text-steel transition group-hover:text-white/50">0{i + 1}</span>
                  </div>
                  <h3 className="relative mt-auto pt-6 font-display md:pt-10 text-[22px] font-bold leading-tight tracking-tight text-carbon transition group-hover:text-white md:text-2xl">
                    {s.title}
                  </h3>
                  <p className="relative mt-2 text-[15px] leading-relaxed text-steel transition group-hover:text-white/65">{s.short}</p>
                  <span className="relative mt-5 inline-flex items-center gap-2 text-[14px] font-semibold text-carbon transition group-hover:text-white">
                    Подробнее
                    <Icon name="arrow-right" size={16} className="transition group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
