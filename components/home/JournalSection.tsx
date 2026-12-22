import { articles } from "@/data/articles";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ArticleCard } from "@/components/content/ArticleCard";

/** Главная: «Журнал ALMA» — 1 крупная статья + 4 небольших */
export function JournalSection() {
  const sorted = [...articles].sort((a, b) => b.date.localeCompare(a.date));
  const [lead, ...rest] = sorted;
  if (!lead) return null;
  return (
    <section aria-labelledby="home-journal" className="bg-white py-20 md:py-28">
      <div className="container-x">
        <SectionHeading
          eyebrow="Журнал"
          title={<span id="home-journal">Журнал ALMA</span>}
          text="Гиды, сравнения и честные советы — чтобы выбрать технику без лишних сомнений."
          link={{ href: "/journal", label: "Все статьи" }}
        />
        <div className="grid gap-x-6 gap-y-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <ArticleCard article={lead} size="lg" />
          </Reveal>
          <ul className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:col-span-6">
            {rest.slice(0, 4).map((a, i) => (
              <li key={a.slug}>
                <Reveal delay={i * 0.06} className="h-full">
                  <ArticleCard article={a} index={i + 1} />
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
