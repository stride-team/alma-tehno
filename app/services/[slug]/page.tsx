import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getService, services } from "@/data/services";
import { waLink } from "@/data/site";
import { PageHero } from "@/components/content/PageHero";
import { LeadForm } from "@/components/content/LeadForm";
import { Icon, WhatsAppIcon } from "@/components/icons/Icon";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { ApplianceVisual } from "@/components/product/ApplianceVisual";
import type { ApplianceKind, Service } from "@/lib/types";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return {
    title: `${s.title} — услуги Alma Техно`,
    description: `${s.short} ${s.description}`.slice(0, 160),
    alternates: { canonical: `/services/${s.slug}` },
    openGraph: { title: s.title, url: `/services/${s.slug}` },
  };
}

const art: Record<Service["icon"], ApplianceKind> = {
  consult: "fridge",
  truck: "fridge-sbs",
  tools: "washer",
  home: "oven",
  shield: "dishwasher",
  card: "tv",
};

export default async function ServicePage({ params }: { params: Params }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  const others = services.filter((o) => o.slug !== s.slug);

  return (
    <>
      <PageHero
        tone="dark"
        crumbs={[
          { href: "/services", label: "Услуги" },
          { href: `/services/${s.slug}`, label: s.title },
        ]}
        eyebrow="Услуга"
        title={s.title}
        text={s.short}
        art={<ApplianceVisual kind={art[s.icon]} finish="steel" className="absolute inset-[12%]" />}
      >
        <ButtonLink href="#zayavka" size="lg">
          Оставить заявку
        </ButtonLink>
        <ButtonLink href={waLink(`Здравствуйте! Интересует услуга «${s.title}».`)} external size="lg" variant="outline-light">
          <WhatsAppIcon size={20} /> WhatsApp
        </ButtonLink>
      </PageHero>

      <section aria-labelledby="svc-about" className="bg-white py-16 md:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <div>
            <h2 id="svc-about" className="h-section text-carbon">
              Как это работает
            </h2>
            <p className="mt-6 max-w-xl text-[18px] leading-relaxed text-graphite">{s.description}</p>
            {/* TODO: требует подтверждения клиента — условия и цены услуги */}
            {s.todo ? <p className="mt-4 text-[13px] text-steel">Точные условия и стоимость уточняйте у менеджера — они зависят от модели и адреса.</p> : null}
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {s.points.map((pt) => (
              <li key={pt} className="flex items-start gap-3 rounded-3xl bg-porcelain p-5">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-red text-white">
                  <Icon name="check" size={16} strokeWidth={2.2} />
                </span>
                <span className="pt-1 text-[16px] font-semibold leading-snug text-carbon">{pt}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="svc-steps" className="border-t border-line bg-white py-16 md:py-24">
        <div className="container-x">
          <h2 id="svc-steps" className="h-section text-carbon">
            Три простых шага
          </h2>
          <ol className="relative mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
            <span aria-hidden className="absolute left-[27px] top-0 h-full w-px bg-line md:left-0 md:top-[27px] md:h-px md:w-full" />
            {s.steps.map((st, i) => (
              <li key={st.title} className="relative pl-20 md:pl-0">
                <Reveal delay={i * 0.08}>
                  <span className="absolute left-0 top-0 grid size-14 place-items-center rounded-full border-[6px] border-white bg-carbon font-display text-lg font-bold text-white md:relative">
                    {i + 1}
                  </span>
                  <h3 className="font-display text-[22px] font-bold tracking-tight text-carbon md:mt-6">{st.title}</h3>
                  <p className="mt-2 max-w-xs text-[16px] leading-relaxed text-steel">{st.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="zayavka" aria-label="Заявка на услугу" className="scroll-mt-28 bg-porcelain py-16 md:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-center">
          <div>
            <h2 className="h-section text-carbon">Заявка на услугу</h2>
            <p className="mt-5 max-w-md text-[17px] leading-relaxed text-steel">
              Заполните форму — мы откроем WhatsApp с готовым сообщением, останется только отправить его.
            </p>
          </div>
          <LeadForm topic={s.title} title={s.title} />
        </div>
      </section>

      <section aria-labelledby="svc-other" className="bg-white py-16 pb-28 md:py-24">
        <div className="container-x">
          <h2 id="svc-other" className="h-section text-carbon">
            Другие услуги
          </h2>
          <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/services/${o.slug}`} className="group flex h-full flex-col rounded-3xl border border-line p-5 transition hover:border-carbon">
                  <span className="grid size-11 place-items-center rounded-xl bg-porcelain text-red transition group-hover:bg-red group-hover:text-white">
                    <Icon name={o.icon} size={22} />
                  </span>
                  <span className="mt-6 font-display text-[18px] font-bold leading-snug tracking-tight text-carbon">{o.title}</span>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-[13px] font-semibold text-steel transition group-hover:text-red">
                    Подробнее <Icon name="arrow-right" size={14} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
