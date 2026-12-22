import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { isPreview } from "@/data/site";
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
      {isPreview ? (
        <div className="container-x py-12">
          <h1 className="text-3xl font-bold">Оформление заказа</h1>
          <p className="mt-4">Это демонстрационная версия. Здесь нельзя отправить заказ или оставить контактные данные.</p>
        </div>
      ) : <CheckoutForm />}
    </div>
  );
}
