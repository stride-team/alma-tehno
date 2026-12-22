import { products, popularProducts, getCategory } from "@/lib/catalog";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Product } from "@/lib/types";
import { PopularRail, type PopularGroup } from "./PopularRail";

const byPopularity = [...products].sort((a, b) => b.popularity - a.popularity);
const groupOf = (p: Product) => getCategory(p.category)?.group;

export function PopularProducts() {
  const groups: PopularGroup[] = [
    { value: "all", label: "Все", items: popularProducts(8) },
    { value: "kitchen", label: "Кухня", items: byPopularity.filter((p) => groupOf(p) === "kitchen").slice(0, 8) },
    { value: "wash", label: "Стирка", items: byPopularity.filter((p) => p.category === "stiralnye-mashiny").slice(0, 8) },
    { value: "media", label: "ТВ и климат", items: byPopularity.filter((p) => ["media", "climate"].includes(groupOf(p) ?? "")).slice(0, 8) },
  ];
  return (
    <section aria-labelledby="popular-title" className="bg-porcelain py-20 md:py-28">
      <div className="container-x">
        <SectionHeading
          eyebrow="Популярное"
          title={<span id="popular-title">Выбор покупателей</span>}
          link={{ href: "/catalog", label: "Весь каталог" }}
        />
        <PopularRail groups={groups} />
      </div>
    </section>
  );
}
