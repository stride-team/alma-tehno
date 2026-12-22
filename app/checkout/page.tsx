import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CheckoutForm } from "@/components/checkout/CheckoutForm";

export const metadata: Metadata = {
  title: "Оформление заказа",
  description: "Оформление заказа в Alma Техно: самовывоз из магазина в Бишкеке или Кара-Балте либо доставка. Менеджер перезвонит и подтвердит заказ.",
  alternates: { canonical: "/checkout" },
  robots: { index: false, follow: false },
};

export default function CheckoutPage() {
  return (
    <div className="bg-white pb-24 md:pb-0">
      <div className="container-x pt-6 md:pt-10">
        <Breadcrumbs
          items={[
            { href: "/cart", label: "Корзина" },
            { href: "/checkout", label: "Оформление заказа" },
          ]}
        />
      </div>
      <CheckoutForm />
    </div>
  );
}
