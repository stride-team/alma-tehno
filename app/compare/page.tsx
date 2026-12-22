import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CompareView } from "@/components/cart/CompareView";

export const metadata: Metadata = {
  title: "Сравнение товаров",
  description: "Сравните до 4 моделей бытовой техники по цене, габаритам, гарантии и характеристикам — Alma Техно.",
  alternates: { canonical: "/compare" },
  robots: { index: false, follow: true },
};

export default function ComparePage() {
  return (
    <div className="bg-white pb-24 md:pb-0">
      <div className="container-x pt-6 md:pt-8">
        <Breadcrumbs items={[{ href: "/compare", label: "Сравнение" }]} />
        <h1 className="mt-5 font-display text-[clamp(34px,5.2vw,64px)] font-bold leading-[0.98] tracking-[-0.04em] text-carbon">Сравнение</h1>
      </div>
      <CompareView />
    </div>
  );
}
