import { Suspense } from "react";
import type { Category, Product } from "@/lib/types";
import { CatalogView } from "./CatalogView";
import { ProductCard } from "../product/ProductCard";

/** Обёртка с Suspense: без JS отрисовывается статичная сетка (для SEO) */
export function CatalogShell({ products, category, title }: { products: Product[]; category?: Category; title?: string }) {
  return (
    <Suspense
      fallback={
        <ul className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 md:grid-cols-3 lg:ml-[calc(280px+3rem)] 2xl:grid-cols-4">
          {products.map((p) => (
            <li key={p.slug}>
              <ProductCard p={p} />
            </li>
          ))}
        </ul>
      }
    >
      <CatalogView products={products} category={category} title={title} />
    </Suspense>
  );
}
