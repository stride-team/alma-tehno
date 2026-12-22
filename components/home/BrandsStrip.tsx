import Link from "next/link";
import { activeBrands, productsByBrand } from "@/lib/catalog";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { pluralize } from "@/lib/specs";

export function BrandsStrip() {
  const list = activeBrands();
  return (
    <section aria-labelledby="brands-title" className="container-x pb-24 pt-4 md:pb-28">
      <SectionHeading eyebrow="Бренды" title={<span id="brands-title">Проверенные производители</span>} link={{ href: "/brands", label: "Все бренды" }} />
      <ul className="grid grid-cols-3 border-l border-t border-line lg:grid-cols-6">
        {list.map((b) => {
          const n = productsByBrand(b.slug).length;
          return (
            <li key={b.slug} className="border-b border-r border-line">
              <Link
                href={`/brands/${b.slug}`}
                className="group relative flex h-24 flex-col items-center justify-center gap-1.5 px-2 md:h-40 md:gap-2 md:px-4 transition-colors duration-500 hover:bg-porcelain md:h-40"
              >
                <span className="font-display text-[17px] xs:text-[20px] font-extrabold tracking-[-0.04em] text-carbon/60 transition-colors duration-500 group-hover:text-carbon md:text-[28px]">
                  {b.name}
                </span>
                <span className="text-[11.5px] font-medium text-steel transition-colors md:text-[12px] group-hover:text-red">
                  {n} {pluralize(n, ["модель", "модели", "моделей"])}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
