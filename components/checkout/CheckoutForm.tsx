"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { z } from "zod";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useShop } from "@/store/shop";
import { useHydrated } from "@/lib/useHydrated";
import { formatPhone, orderLines, orderSchema, orderText, paymentMethods, type OrderInput } from "@/lib/order";
import { stores } from "@/data/stores";
import { site, waLink } from "@/data/site";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Icon, WhatsAppIcon, type IconName } from "@/components/icons/Icon";
import { AlmaRing, RingLoader } from "@/components/ui/Logo";
import { Skeleton } from "@/components/ui/Skeleton";
import { cn } from "@/lib/cn";
import { formatPrice } from "@/lib/specs";
import { CheckoutSteps } from "./CheckoutSteps";
import { OrderSummary } from "./OrderSummary";
import { OrderSuccess } from "./OrderSuccess";

type FormIn = z.input<typeof orderSchema>;

/** Маска телефона: +996 (XXX) XX-XX-XX; корректно стирает через разделители и убирает ведущий 0 */
function maskPhone(next: string, prev: string) {
  const local = (v: string) => {
    let d = v.replace(/\D/g, "");
    if (d.startsWith("996")) d = d.slice(3);
    return d.replace(/^0+/, "");
  };
  let d = local(next);
  const p = local(prev);
  const erasing = next.length < prev.length;
  if (erasing && d === p) d = d.slice(0, -1);
  if (!d) return erasing && !p ? "" : "+996 ";
  return formatPhone("996" + d);
}

/** Способы оплаты, доступные сейчас. Отключённые (online) скрыты — включаются флагом enabled в lib/order.ts */
const activePayments = paymentMethods.filter((p) => p.enabled);

const paymentHints: Partial<Record<(typeof paymentMethods)[number]["value"], string>> = {
  installment: `${site.installment.months.join(", ")} мес. ${site.installment.note}`, // TODO: требует подтверждения клиента
  card: "Visa, Mastercard, Элкарт — терминал у курьера и в магазине", // TODO: требует подтверждения клиента
};

const inputCls =
  "w-full rounded-2xl border bg-white px-4 text-[15px] text-carbon placeholder:text-steel/70 transition focus:outline-none focus:ring-4 aria-[invalid=true]:border-red aria-[invalid=true]:focus:ring-red/15";
const inputOk = "border-carbon/15 hover:border-carbon/30 focus:border-carbon focus:ring-carbon/10";

export function CheckoutForm() {
  const hydrated = useHydrated();
  const cart = useShop((s) => s.cart);
  const clearCart = useShop((s) => s.clearCart);
  const reduce = useReducedMotion();

  const [sending, setSending] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const [done, setDone] = useState<{ id: string; data: OrderInput } | null>(null);
  const errorRef = useRef<HTMLDivElement>(null);

  const {
    register,
    control,
    handleSubmit,
    setValue,
    getValues,
    formState: { errors },
  } = useForm<FormIn, unknown, OrderInput>({
    resolver: zodResolver(orderSchema),
    mode: "onTouched",
    defaultValues: {
      name: "",
      phone: "",
      method: "pickup",
      store: stores[0].id,
      address: "",
      payment: "cash",
      comment: "",
      items: [],
    },
  });

  // Корзина → скрытое поле items
  useEffect(() => {
    setValue("items", cart.map(({ slug, qty }) => ({ slug, qty })));
  }, [cart, setValue]);

  const method = useWatch({ control, name: "method" });

  useEffect(() => {
    if (apiError) errorRef.current?.focus();
  }, [apiError]);

  const sendToManager = handleSubmit(async (data) => {
    setApiError(null);
    setSending(true);
    try {
      const res = await fetch("/api/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = (await res.json().catch(() => null)) as { ok?: boolean; id?: string; error?: string } | null;
      if (!res.ok || !json?.ok || !json.id) throw new Error(json?.error || "Сервер не ответил");
      setDone({ id: json.id, data });
      clearCart();
    } catch {
      setApiError("Не получилось отправить заказ — похоже, проблема со связью. Попробуйте ещё раз или отправьте заказ в WhatsApp: менеджер ответит так же быстро.");
    } finally {
      setSending(false);
    }
  });

  const sendToWhatsApp = handleSubmit((data) => {
    window.open(waLink(orderText(data)), "_blank", "noopener,noreferrer");
  });

  if (!hydrated) {
    return (
      <div className="container-x py-8 md:py-12" aria-busy="true">
        <Skeleton className="h-12 w-72 rounded-2xl" />
        <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_420px]">
          <Skeleton className="h-[640px] rounded-3xl" />
          <Skeleton className="h-[420px] rounded-3xl" />
        </div>
      </div>
    );
  }

  if (done) {
    return (
      <div className="container-x py-8 md:py-12">
        <CheckoutSteps current={2} />
        <div className="mt-8">
          <OrderSuccess id={done.id} data={done.data} />
        </div>
      </div>
    );
  }

  if (orderLines(cart).length === 0) {
    return (
      <div className="container-x py-12 md:py-20">
        <div className="relative mx-auto flex max-w-xl flex-col items-center overflow-hidden rounded-3xl bg-porcelain px-6 py-14 text-center">
          <AlmaRing className="size-20" thickness={0.18} />
          <h1 className="mt-6 font-display text-3xl font-extrabold tracking-tight">В корзине пока пусто</h1>
          <p className="mt-3 max-w-sm text-[15px] text-steel">Чтобы оформить заказ, добавьте технику в корзину — в каталоге больше 40 моделей с доставкой и рассрочкой.</p>
          <ButtonLink href="/catalog" size="lg" className="mt-8">
            Перейти в каталог
            <Icon name="arrow-right" size={18} />
          </ButtonLink>
        </div>
      </div>
    );
  }

  const fieldErr = (k: keyof FormIn) => errors[k]?.message as string | undefined;

  return (
    <div className="container-x py-6 md:py-10">
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <h1 className="font-display text-[clamp(32px,5vw,56px)] font-extrabold leading-none tracking-[-0.035em]">Оформление заказа</h1>
        <CheckoutSteps current={1} />
      </div>

      <div className="mt-8 grid gap-8 lg:mt-10 lg:grid-cols-[minmax(0,1fr)_420px] lg:gap-12">
        <form noValidate onSubmit={sendToManager} className="min-w-0 space-y-10" aria-describedby="checkout-consent">
          {/* Контакты */}
          <FormSection n={1} title="Контакты" text="Перезвоним, чтобы подтвердить заказ.">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field id="co-name" label="Имя" error={fieldErr("name")}>
                {(a) => <input {...a} {...register("name")} type="text" autoComplete="given-name" placeholder="Как к вам обращаться" className={cn(inputCls, inputOk, "h-14")} />}
              </Field>
              <Controller
                control={control}
                name="phone"
                render={({ field, fieldState }) => (
                  <Field id="co-phone" label="Телефон" error={fieldState.error?.message} hint="Номер в Кыргызстане, +996">
                    {(a) => (
                      <input
                        {...a}
                        ref={field.ref}
                        name={field.name}
                        value={field.value}
                        onBlur={field.onBlur}
                        onFocus={() => {
                          if (!field.value) field.onChange("+996 ");
                        }}
                        onChange={(e) => field.onChange(maskPhone(e.target.value, field.value ?? ""))}
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        placeholder="+996 (700) 00-00-00"
                        className={cn(inputCls, inputOk, "h-14 tabular-nums")}
                      />
                    )}
                  </Field>
                )}
              />
            </div>
          </FormSection>

          {/* Способ получения */}
          <FormSection n={2} title="Способ получения">
            <fieldset>
              <legend className="sr-only">Способ получения</legend>
              <div className="grid gap-3 sm:grid-cols-2">
                <ChoiceCard
                  big
                  icon="pin"
                  title="Самовывоз"
                  text="Бесплатно, сегодня — если товар в магазине"
                  input={<input type="radio" value="pickup" {...register("method")} className="sr-only" />}
                />
                <ChoiceCard
                  big
                  icon="truck"
                  title="Доставка"
                  text={`${formatPrice(site.delivery.priceCity)}, бесплатно от ${formatPrice(site.delivery.freeFrom)}`}
                  input={<input type="radio" value="delivery" {...register("method")} className="sr-only" />}
                />
              </div>
            </fieldset>

            <AnimatePresence mode="wait" initial={false}>
              {method === "pickup" ? (
                <motion.div
                  key="pickup"
                  initial={reduce ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="mt-5"
                >
                  <fieldset aria-describedby={fieldErr("store") ? "co-store-error" : undefined}>
                    <legend className="mb-3 text-[14px] font-semibold">Магазин</legend>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {stores.map((s) => {
                        const lines = orderLines(cart);
                        const avail = lines.filter((l) => (l.product.stock[s.id] ?? 0) >= l.qty).length;
                        const all = avail === lines.length;
                        return (
                          <ChoiceCard
                            key={s.id}
                            title={s.name}
                            invalid={!!fieldErr("store")}
                            input={
                              <input type="radio" value={s.id} {...register("store")} className="sr-only" />
                            }
                          >
                            <span className="mt-1 block text-[13.5px] text-graphite">
                              {s.city}, {s.address}
                            </span>
                            <span className="mt-2 flex items-center gap-1.5 text-[12.5px] text-steel">
                              <Icon name="clock" size={14} /> {s.hours}
                            </span>
                            <span className={cn("mt-1.5 flex items-center gap-1.5 text-[12.5px] font-medium", all ? "text-emerald-700" : "text-amber-700")}>
                              <span className={cn("size-1.5 rounded-full", all ? "bg-emerald-500" : "bg-amber-500")} />
                              {all
                                ? "Все товары в наличии"
                                : avail === 0
                                  ? "Привезём со склада за 1–3 дня" /* TODO: требует подтверждения клиента */
                                  : `В наличии ${avail} из ${lines.length}, остальное привезём за 1–3 дня`}
                            </span>
                          </ChoiceCard>
                        );
                      })}
                    </div>
                    <ErrorText id="co-store-error" message={fieldErr("store")} />
                  </fieldset>
                </motion.div>
              ) : (
                <motion.div
                  key="delivery"
                  initial={reduce ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="mt-5 space-y-3"
                >
                  <Field id="co-address" label="Адрес доставки" error={fieldErr("address")} hint="Город, улица, дом, квартира, подъезд и этаж">
                    {(a) => (
                      <textarea
                        {...a}
                        {...register("address")}
                        rows={3}
                        autoComplete="street-address"
                        placeholder="Бишкек, ул. Киевская, 203, кв. 12, 3 этаж"
                        className={cn(inputCls, inputOk, "resize-none py-3.5")}
                      />
                    )}
                  </Field>
                  {/* TODO: требует подтверждения клиента — условия доставки из data/site.ts */}
                  <div className="flex gap-3 rounded-2xl bg-porcelain p-4 text-[13.5px] leading-relaxed text-graphite">
                    <Icon name="truck" size={20} className="mt-0.5 shrink-0 text-red" />
                    <p>
                      Доставка {site.delivery.terms} — {formatPrice(site.delivery.priceCity)}; бесплатно при заказе от {formatPrice(site.delivery.freeFrom)}. В регионы —{" "}
                      {site.delivery.priceRegion}. Подъём на этаж и установку менеджер согласует при звонке.
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </FormSection>

          {/* Оплата */}
          <FormSection n={3} title="Оплата" text="Оплата при получении — после проверки техники.">
            <fieldset>
              <legend className="sr-only">Способ оплаты</legend>
              <div className="space-y-2.5">
                {activePayments.map((p) => (
                  <label
                    key={p.value}
                    className="flex cursor-pointer items-start gap-3 rounded-2xl border border-carbon/10 bg-white p-4 transition hover:border-carbon/30 has-[:checked]:border-carbon has-[:checked]:shadow-[inset_0_0_0_1px_#0B0B0B] has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-carbon/10"
                  >
                    <input type="radio" value={p.value} {...register("payment")} className="peer sr-only" />
                    <span
                      aria-hidden
                      className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border-2 border-carbon/25 transition peer-checked:border-red peer-checked:[&>span]:scale-100"
                    >
                      <span className="size-2.5 scale-0 rounded-full bg-red transition-transform" />
                    </span>
                    <span>
                      <span className="block text-[15px] font-medium">{p.label}</span>
                      {paymentHints[p.value] ? <span className="mt-0.5 block text-[13px] text-steel">{paymentHints[p.value]}</span> : null}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
          </FormSection>

          {/* Комментарий */}
          <FormSection n={4} title="Комментарий" text="Необязательно.">
            <Field id="co-comment" label="Комментарий к заказу" srLabel error={fieldErr("comment")}>
              {(a) => (
                <textarea
                  {...a}
                  {...register("comment")}
                  rows={3}
                  maxLength={500}
                  placeholder="Удобное время звонка, нужна ли установка или вывоз старой техники"
                  className={cn(inputCls, inputOk, "resize-none py-3.5")}
                />
              )}
            </Field>
          </FormSection>

          {/* Ошибка отправки */}
          {apiError ? (
            <div ref={errorRef} tabIndex={-1} role="alert" className="flex flex-col gap-4 rounded-2xl border border-red/30 bg-red/[0.04] p-5 outline-none sm:flex-row sm:items-center">
              <p className="flex-1 text-[14px] leading-relaxed text-carbon">{apiError}</p>
              <ButtonLink href={waLink(orderText(getValues() as OrderInput))} external variant="dark" size="md" className="shrink-0">
                <WhatsAppIcon size={18} />
                Отправить в WhatsApp
              </ButtonLink>
            </div>
          ) : null}

          {/* Отправка */}
          <div className="space-y-4 border-t border-line pt-8">
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button type="submit" size="lg" disabled={sending} aria-busy={sending} className="sm:flex-1">
                {sending ? (
                  <>
                    <RingLoader className="size-5" />
                    Отправляем…
                  </>
                ) : (
                  <>
                    Отправить заказ менеджеру
                    <Icon name="arrow-right" size={18} />
                  </>
                )}
              </Button>
              <Button type="button" variant="outline" size="lg" onClick={() => sendToWhatsApp()} disabled={sending} className="sm:flex-1">
                <WhatsAppIcon size={20} className="text-[#25D366]" />
                Оформить через WhatsApp
              </Button>
            </div>
            <p id="checkout-consent" className="text-[12.5px] leading-relaxed text-steel">
              Нажимая «Отправить заказ», вы соглашаетесь на обработку персональных данных для связи по заказу. Мы не передаём ваши данные третьим лицам. Оплата — только после
              получения и проверки техники.
            </p>
          </div>
        </form>

        <aside className="order-first lg:order-none lg:sticky lg:top-28 lg:self-start" aria-label="Состав заказа">
          <OrderSummary items={cart} method={method} />
          <ul className="mt-4 hidden space-y-2 px-2 text-[13px] text-graphite lg:block">
            <li className="flex items-center gap-2">
              <Icon name="shield" size={16} className="text-red" /> Официальная гарантия производителя
            </li>
            <li className="flex items-center gap-2">
              <Icon name="card" size={16} className="text-red" /> Рассрочка {site.installment.months.join(" / ")} мес.
            </li>
            <li className="flex items-center gap-2">
              <Icon name="phone" size={16} className="text-red" />
              <a href={site.phoneHref} className="transition hover:text-red">
                {site.phone}
              </a>
            </li>
          </ul>
        </aside>
      </div>
    </div>
  );
}

/* ——— вспомогательные компоненты ——— */

function FormSection({ n, title, text, children }: { n: number; title: string; text?: string; children: ReactNode }) {
  return (
    <section aria-labelledby={`co-sec-${n}`}>
      <div className="mb-5 flex items-baseline gap-3">
        <span className="font-display text-[13px] font-bold tabular-nums text-red">0{n}</span>
        <div>
          <h2 id={`co-sec-${n}`} className="font-display text-[22px] font-bold tracking-tight">
            {title}
          </h2>
          {text ? <p className="mt-0.5 text-[13.5px] text-steel">{text}</p> : null}
        </div>
      </div>
      {children}
    </section>
  );
}

type A11y = { id: string; "aria-invalid": boolean; "aria-describedby"?: string };

function Field({
  id,
  label,
  error,
  hint,
  srLabel,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  srLabel?: boolean;
  children: (a: A11y) => ReactNode;
}) {
  const describedBy = [error ? `${id}-error` : null, hint ? `${id}-hint` : null].filter(Boolean).join(" ") || undefined;
  return (
    <div>
      <label htmlFor={id} className={cn("mb-2 block text-[14px] font-semibold", srLabel && "sr-only")}>
        {label}
      </label>
      {children({ id, "aria-invalid": !!error, "aria-describedby": describedBy })}
      <ErrorText id={`${id}-error`} message={error} />
      {hint && !error ? (
        <p id={`${id}-hint`} className="mt-1.5 text-[12.5px] text-steel">
          {hint}
        </p>
      ) : hint ? (
        <span id={`${id}-hint`} className="sr-only">
          {hint}
        </span>
      ) : null}
    </div>
  );
}

function ErrorText({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 flex items-center gap-1.5 text-[13px] font-medium text-red">
      <span aria-hidden className="grid size-4 shrink-0 place-items-center rounded-full bg-red text-[10px] font-bold text-white">
        !
      </span>
      {message}
    </p>
  );
}

function ChoiceCard({
  title,
  text,
  icon,
  big,
  input,
  invalid,
  children,
}: {
  invalid?: boolean;
  title: string;
  text?: string;
  icon?: IconName;
  big?: boolean;
  input: ReactNode;
  children?: ReactNode;
}) {
  return (
    <label
      className={cn(
        "group relative flex cursor-pointer gap-4 rounded-3xl border border-carbon/10 bg-white transition",
        "hover:border-carbon/30 has-[:checked]:border-carbon has-[:checked]:shadow-[inset_0_0_0_1px_#0B0B0B]",
        "has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-carbon/10",
        invalid && "border-red",
        big ? "items-center p-5" : "items-start p-4",
      )}
    >
      {input}
      {icon ? (
        <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-porcelain text-carbon transition group-has-[:checked]:bg-red group-has-[:checked]:text-white">
          <Icon name={icon} size={22} />
        </span>
      ) : null}
      <span className="min-w-0 flex-1">
        <span className={cn("block font-semibold", big ? "font-display text-[18px] tracking-tight" : "text-[15px]")}>{title}</span>
        {text ? <span className="mt-0.5 block text-[13px] text-steel">{text}</span> : null}
        {children}
      </span>
      <span
        aria-hidden
        className="grid size-6 shrink-0 place-items-center self-start rounded-full border-2 border-carbon/15 text-white transition group-has-[:checked]:border-red group-has-[:checked]:bg-red"
      >
        <Icon name="check" size={13} strokeWidth={3} className="opacity-0 transition group-has-[:checked]:opacity-100" />
      </span>
    </label>
  );
}
