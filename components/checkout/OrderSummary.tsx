import Link from "next/link";
import { ApplianceVisual } from "@/components/product/ApplianceVisual";
import { orderLines, orderTotal } from "@/lib/order";
import { formatPrice, pluralize } from "@/lib/specs";
import { site } from "@/data/site";
import { cn } from "@/lib/cn";
import { deliveryCost, type Method } from "./shared";

export function OrderSummary({
  items,
  method,
  className,
  editable = true,
}: {
  items: { slug: string; qty: number }[];
  method?: Method;
  className?: string;
  editable?: boolean;
}) {
  const lines = orderLines(items);
  const subtotal = orderTotal(items);
  const count = lines.reduce((a, l) => a + l.qty, 0);
  const delivery = deliveryCost(method, items);
  const total = subtotal + delivery;
  const left = site.delivery.freeFrom - subtotal;

  return (
    <section aria-labelledby="summary-title" className={cn("rounded-3xl bg-porcelain p-5 sm:p-7", className)}>
      <div className="flex items-baseline justify-between gap-4">
        <h2 id="summary-title" className="font-display text-xl font-bold tracking-tight">
          Ваш заказ
        </h2>
        {editable ? (
          <Link href="/cart" className="text-[13px] font-medium text-graphite underline-offset-4 transition hover:text-red hover:underline">
            Изменить
          </Link>
        ) : null}
      </div>
      <p className="mt-1 text-[13px] text-steel">
        {count} {pluralize(count, ["товар", "товара", "товаров"])}
      </p>

      <ul className="mt-5 divide-y divide-line">
        {lines.map((l) => (
          <li key={l.slug} className="flex items-center gap-3 py-3 first:pt-0">
            <span className="relative grid size-16 shrink-0 place-items-center rounded-2xl bg-white p-1.5">
              <ApplianceVisual kind={l.product.kind} finish={l.product.finish} shadow={false} />
              {l.qty > 1 ? (
                <span className="absolute -right-1.5 -top-1.5 grid min-w-5 place-items-center rounded-full bg-carbon px-1 text-[11px] font-bold leading-5 text-white">
                  {l.qty}
                </span>
              ) : null}
            </span>
            <span className="min-w-0 flex-1">
              <Link href={`/product/${l.slug}`} className="line-clamp-2 text-[14px] font-medium leading-snug transition hover:text-red">
                {l.product.name}
              </Link>
              <span className="mt-0.5 block text-[12px] text-steel tabular-nums">
                {l.qty} × {formatPrice(l.product.price)}
              </span>
            </span>
            <span className="shrink-0 font-display text-[15px] font-bold tabular-nums">{formatPrice(l.product.price * l.qty)}</span>
          </li>
        ))}
      </ul>

      <dl className="mt-4 space-y-2 border-t border-line pt-4 text-[14px]">
        <div className="flex justify-between gap-4">
          <dt className="text-steel">Товары</dt>
          <dd className="tabular-nums">{formatPrice(subtotal)}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-steel">{method === "delivery" ? "Доставка по Бишкеку" : "Самовывоз"}</dt>
          <dd className={cn("tabular-nums", delivery === 0 && "font-medium text-emerald-700")}>{delivery === 0 ? "Бесплатно" : formatPrice(delivery)}</dd>
        </div>
        {method === "delivery" && left > 0 ? (
          <p className="text-[12.5px] text-steel">
            Добавьте товаров ещё на {formatPrice(left)} — и доставка по Бишкеку будет бесплатной.
          </p>
        ) : null}
        <div className="flex items-baseline justify-between gap-4 border-t border-line pt-3">
          <dt className="font-semibold">Итого</dt>
          <dd className="font-display text-2xl font-extrabold tracking-tight tabular-nums">{formatPrice(total)}</dd>
        </div>
      </dl>
      {method === "delivery" ? (
        <p className="mt-2 text-[12px] text-steel">В регионы — {site.delivery.priceRegion}, менеджер рассчитает при звонке.</p>
      ) : null}
    </section>
  );
}
