import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CartView } from "@/components/cart/CartView";

export const metadata: Metadata = {
  title: "Корзина",
  description: "Корзина Alma Техно: проверьте товары, количество и стоимость доставки, затем оформите заказ или отправьте его в WhatsApp.",
  alternates: { canonical: "/cart" },
  robots: { index: false, follow: true },
};

export default function CartPage() {
  return (
    <div className="bg-white pb-24 md:pb-0">
      <div className="container-x pt-6 md:pt-8">
        <Breadcrumbs items={[{ href: "/cart", label: "Корзина" }]} />
        <h1 className="mt-5 font-display text-[clamp(34px,5.2vw,64px)] font-bold leading-[0.98] tracking-[-0.04em] text-carbon">Корзина</h1>
      </div>
      <CartView />
    </div>
  );
}
