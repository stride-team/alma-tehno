import type { Metadata } from "next";
import { articles } from "@/data/articles";
import { PageHero } from "@/components/content/PageHero";
import { JournalList } from "@/components/content/JournalList";
import { ApplianceVisual } from "@/components/product/ApplianceVisual";

export const metadata: Metadata = {
  title: "Журнал ALMA — гиды и советы по выбору техники",
  description: "Как выбрать холодильник, стиральную машину, телевизор и встраиваемую технику. Гиды покупателя, разбор технологий и советы от консультантов Alma Техно.",
  alternates: { canonical: "/journal" },
};

export default function JournalPage() {
  const sorted = [...articles].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <>
      <PageHero
        crumbs={[{ href: "/journal", label: "Журнал" }]}
        eyebrow="Журнал"
        title="Журнал ALMA"
        text="Гиды, сравнения и честные советы — чтобы выбрать технику без лишних сомнений."
        art={<ApplianceVisual kind="tv" finish="black" className="absolute inset-[14%]" />}
      />
      <section aria-label="Статьи" className="bg-white py-12 pb-28 md:py-16">
        <div className="container-x">
          <JournalList articles={sorted} />
        </div>
      </section>
    </>
  );
}
