import { z } from "zod";
import { getProductBySlug } from "./catalog";
import { formatPrice } from "./specs";
import { getStore } from "@/data/stores";

export const phoneRe = /^\+996 \(\d{3}\) \d{2}-\d{2}-\d{2}$/;

export function formatPhone(input: string) {
  let d = input.replace(/\D/g, "");
  if (d.startsWith("996")) d = d.slice(3);
  else if (d.startsWith("0")) d = d.slice(1);
  d = d.slice(0, 9);
  let out = "+996";
  if (d.length) out += ` (${d.slice(0, 3)}`;
  if (d.length >= 3) out += ")";
  if (d.length > 3) out += ` ${d.slice(3, 5)}`;
  if (d.length > 5) out += `-${d.slice(5, 7)}`;
  if (d.length > 7) out += `-${d.slice(7, 9)}`;
  return out;
}

/** Способы оплаты. online — место под будущую онлайн-оплату (включить, когда появится эквайринг). */
export const paymentMethods = [
  { value: "cash", label: "Наличными при получении", enabled: true },
  { value: "card", label: "Картой при получении", enabled: true },
  { value: "installment", label: "В рассрочку", enabled: true },
  { value: "online", label: "Онлайн на сайте", enabled: false },
] as const;

export const orderSchema = z
  .object({
    name: z.string().trim().min(2, "Укажите имя").max(60),
    phone: z.string().regex(phoneRe, "Введите номер полностью: +996 (XXX) XX-XX-XX"),
    method: z.enum(["pickup", "delivery"]),
    store: z.string().optional(),
    address: z.string().trim().max(200).optional(),
    payment: z.enum(["cash", "card", "installment", "online"]),
    comment: z.string().trim().max(500).optional(),
    items: z.array(z.object({ slug: z.string(), qty: z.number().int().min(1).max(99) })).min(1, "Корзина пуста"),
  })
  .superRefine((v, ctx) => {
    if (v.method === "delivery" && (!v.address || v.address.length < 5))
      ctx.addIssue({ code: "custom", path: ["address"], message: "Укажите адрес доставки" });
    if (v.method === "pickup" && !v.store) ctx.addIssue({ code: "custom", path: ["store"], message: "Выберите магазин" });
  });

export type OrderInput = z.infer<typeof orderSchema>;

export function orderLines(items: { slug: string; qty: number }[]) {
  return items
    .map((i) => ({ ...i, product: getProductBySlug(i.slug) }))
    .filter((i): i is { slug: string; qty: number; product: NonNullable<ReturnType<typeof getProductBySlug>> } => !!i.product);
}

export function orderTotal(items: { slug: string; qty: number }[]) {
  return orderLines(items).reduce((a, l) => a + l.product.price * l.qty, 0);
}

export function orderText(o: Partial<OrderInput> & { items: { slug: string; qty: number }[] }, id?: string) {
  const lines = orderLines(o.items);
  const rows = lines.map((l, n) => `${n + 1}. ${l.product.name} (арт. ${l.product.sku}) × ${l.qty} — ${formatPrice(l.product.price * l.qty)}`);
  const parts = [
    id ? `Заказ ${id} с сайта Alma Техно` : "Здравствуйте! Хочу оформить заказ:",
    "",
    ...rows,
    "",
    `Итого: ${formatPrice(orderTotal(o.items))}`,
  ];
  if (o.name) parts.push("", `Имя: ${o.name}`);
  if (o.phone) parts.push(`Телефон: ${o.phone}`);
  if (o.method) parts.push(o.method === "pickup" ? `Самовывоз: ${getStore(o.store ?? "")?.address ?? "—"}` : `Доставка: ${o.address}`);
  if (o.payment) parts.push(`Оплата: ${paymentMethods.find((p) => p.value === o.payment)?.label}`);
  if (o.comment) parts.push(`Комментарий: ${o.comment}`);
  return parts.join("\n");
}
