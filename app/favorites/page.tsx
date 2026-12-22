import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { FavoritesView } from "@/components/cart/FavoritesView";

export const metadata: Metadata = {
  title: "Избранное",
  description: "Товары, которые вы отметили в Alma Техно. Сравните, добавьте в корзину или вернитесь к ним позже.",
  alternates: { canonical: "/favorites" },
  robots: { index: false, follow: true },
};

export default function FavoritesPage() {
  return (
    <div className="bg-white pb-24 md:pb-0">
      <div className="container-x pt-6 md:pt-8">
        <Breadcrumbs items={[{ href: "/favorites", label: "Избранное" }]} />
        <h1 className="mt-5 font-display text-[clamp(34px,5.2vw,64px)] font-bold leading-[0.98] tracking-[-0.04em] text-carbon">Избранное</h1>
      </div>
      <FavoritesView />
    </div>
  );
}
