import { site } from "@/data/site";
import { orderTotal } from "@/lib/order";

export type Method = "pickup" | "delivery";

/** Стоимость доставки. TODO: требует подтверждения клиента (условия в data/site.ts) */
export function deliveryCost(method: Method | undefined, items: { slug: string; qty: number }[]) {
  if (method !== "delivery") return 0;
  return orderTotal(items) >= site.delivery.freeFrom ? 0 : site.delivery.priceCity;
}
