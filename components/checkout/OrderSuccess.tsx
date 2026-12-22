"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { AlmaRing } from "@/components/ui/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/icons/Icon";
import { getStore } from "@/data/stores";
import { paymentMethods, orderText, type OrderInput } from "@/lib/order";
import { waLink } from "@/data/site";
import { OrderSummary } from "./OrderSummary";

export function OrderSuccess({ id, data }: { id: string; data: OrderInput }) {
  const reduce = useReducedMotion();
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    headingRef.current?.focus();
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  }, [reduce]);

  const store = data.method === "pickup" ? getStore(data.store ?? "") : undefined;
  const payment = paymentMethods.find((p) => p.value === data.payment)?.label;

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_420px] lg:gap-12">
      <section className="relative overflow-hidden rounded-3xl bg-carbon px-6 py-10 text-white sm:px-10 sm:py-14" aria-live="polite">
        <AlmaRing className="pointer-events-none absolute -right-24 -top-24 size-72 opacity-20" thickness={0.12} />

        <div className="relative size-24 sm:size-28">
          <motion.div
            className="absolute inset-0"
            initial={reduce ? false : { scale: 0.4, opacity: 0, rotate: -90 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <AlmaRing glow thickness={0.16} className="size-full" />
          </motion.div>
          <svg viewBox="0 0 100 100" className="absolute inset-0 size-full" aria-hidden>
            <motion.path
              d="M33 51 L45 63 L68 39"
              fill="none"
              stroke="#fff"
              strokeWidth="8"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={reduce ? false : { pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: reduce ? 0 : 0.55, ease: "easeOut" }}
            />
          </svg>
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: reduce ? 0 : 0.35 }}
        >
          <p className="mt-8 text-[13px] font-medium uppercase tracking-[0.2em] text-white/60">Заказ {id}</p>
          <h1 ref={headingRef} tabIndex={-1} className="mt-3 font-display text-[clamp(30px,4.5vw,52px)] font-extrabold leading-[1.02] tracking-[-0.03em] outline-none">
            Спасибо, {data.name.split(" ")[0]}! Заказ принят
          </h1>
          <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-white/75">
            Мы перезвоним в течение 15 минут в рабочее время по номеру <span className="whitespace-nowrap text-white">{data.phone}</span>, чтобы подтвердить
            наличие и детали.
          </p>

          <dl className="mt-8 grid gap-4 border-t border-white/10 pt-6 text-[14px] sm:grid-cols-2">
            <div>
              <dt className="text-white/50">{data.method === "pickup" ? "Самовывоз" : "Доставка"}</dt>
              <dd className="mt-1 text-white">
                {store ? (
                  <>
                    {store.city}, {store.address}
                    <span className="block text-white/60">{store.hours}</span>
                  </>
                ) : (
                  data.address
                )}
              </dd>
            </div>
            <div>
              <dt className="text-white/50">Оплата</dt>
              <dd className="mt-1 text-white">{payment}</dd>
            </div>
          </dl>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/catalog" variant="primary" size="lg">
              Продолжить покупки
            </ButtonLink>
            <ButtonLink href={waLink(orderText(data, id))} external variant="outline-light" size="lg">
              <WhatsAppIcon size={20} />
              Написать в WhatsApp
            </ButtonLink>
          </div>
        </motion.div>
      </section>

      <div className="lg:sticky lg:top-28 lg:self-start">
        <OrderSummary items={data.items} method={data.method} editable={false} />
      </div>
    </div>
  );
}
