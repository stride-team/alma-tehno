"use client";

import { useId, useState, type FormEvent } from "react";
import { z } from "zod";
import { formatPhone, phoneRe } from "@/lib/order";
import { isPreview, site, waLink } from "@/data/site";
import { WhatsAppIcon } from "@/components/icons/Icon";
import { cn } from "@/lib/cn";

const schema = z.object({
  name: z.string().trim().min(2, "Укажите имя").max(60, "Слишком длинное имя"),
  phone: z.string().regex(phoneRe, "Введите номер полностью: +996 (XXX) XX-XX-XX"),
  comment: z.string().trim().max(500, "Не больше 500 символов").optional(),
});

type Errors = Partial<Record<"name" | "phone" | "comment", string>>;

/**
 * Заявка без бэкенда: собирает имя, телефон и комментарий и открывает WhatsApp
 * с готовым сообщением менеджеру.
 */
export function LeadForm({
  topic,
  title = "Оставьте заявку",
  text = "Менеджер ответит в WhatsApp в рабочее время магазина.",
  tone = "light",
  className,
}: {
  /** Тема заявки — например, название услуги */
  topic?: string;
  title?: string;
  text?: string;
  tone?: "light" | "dark";
  className?: string;
}) {
  const id = useId();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [comment, setComment] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const dark = tone === "dark";

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const r = schema.safeParse({ name, phone, comment: comment || undefined });
    if (!r.success) {
      const next: Errors = {};
      for (const issue of r.error.issues) {
        const k = issue.path[0] as keyof Errors;
        if (!next[k]) next[k] = issue.message;
      }
      setErrors(next);
      const first = (["name", "phone", "comment"] as const).find((k) => next[k]);
      if (first) document.getElementById(`${id}-${first}`)?.focus();
      return;
    }
    setErrors({});
    const msg = [
      `Здравствуйте! Заявка с сайта ${site.name}`,
      topic ? `Тема: ${topic}` : null,
      `Имя: ${r.data.name}`,
      `Телефон: ${r.data.phone}`,
      r.data.comment ? `Комментарий: ${r.data.comment}` : null,
    ]
      .filter(Boolean)
      .join("\n");
    window.open(waLink(msg), "_blank", "noopener,noreferrer");
    setSent(true);
  };

  const field = cn(
    "w-full rounded-2xl border px-4 text-[15px] outline-none transition focus-visible:ring-2 focus-visible:ring-red/40",
    dark ? "border-white/15 bg-white/5 text-white placeholder:text-white/40 focus:border-white/60" : "border-line bg-white text-carbon placeholder:text-steel/70 focus:border-carbon",
  );
  const label = cn("mb-2 block text-[13px] font-semibold", dark ? "text-white/80" : "text-graphite");
  const err = "mt-1.5 text-[13px] font-medium text-red";

  if (isPreview) return null;

  return (
    <form
      noValidate
      onSubmit={submit}
      aria-labelledby={`${id}-title`}
      className={cn("rounded-3xl p-6 md:p-8", dark ? "bg-graphite text-white" : "border border-line bg-white", className)}
    >
      <h2 id={`${id}-title`} className={cn("font-display text-2xl font-bold tracking-tight md:text-[28px]", dark ? "text-white" : "text-carbon")}>
        {title}
      </h2>
      {text ? <p className={cn("mt-2 text-[15px] leading-relaxed", dark ? "text-white/60" : "text-steel")}>{text}</p> : null}

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-name`} className={label}>
            Имя
          </label>
          <input
            id={`${id}-name`}
            name="name"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? `${id}-name-err` : undefined}
            className={cn(field, "h-12", errors.name && "border-red")}
            placeholder="Как к вам обращаться"
          />
          {errors.name ? (
            <p id={`${id}-name-err`} className={err}>
              {errors.name}
            </p>
          ) : null}
        </div>
        <div>
          <label htmlFor={`${id}-phone`} className={label}>
            Телефон
          </label>
          <input
            id={`${id}-phone`}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            value={phone}
            onFocus={() => !phone && setPhone("+996 ")}
            onChange={(e) => setPhone(formatPhone(e.target.value))}
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? `${id}-phone-err` : undefined}
            className={cn(field, "h-12 tabular-nums", errors.phone && "border-red")}
            placeholder="+996 (XXX) XX-XX-XX"
          />
          {errors.phone ? (
            <p id={`${id}-phone-err`} className={err}>
              {errors.phone}
            </p>
          ) : null}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor={`${id}-comment`} className={label}>
            Комментарий <span className={dark ? "font-normal text-white/40" : "font-normal text-steel"}>— необязательно</span>
          </label>
          <textarea
            id={`${id}-comment`}
            name="comment"
            rows={3}
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            aria-invalid={!!errors.comment}
            className={cn(field, "resize-none py-3", errors.comment && "border-red")}
            placeholder="Например: нужна стиральная машина глубиной до 45 см"
          />
          {errors.comment ? <p className={err}>{errors.comment}</p> : null}
        </div>
      </div>

      <button
        type="submit"
        className="mt-6 inline-flex h-14 w-full items-center justify-center gap-2.5 rounded-full bg-red px-8 font-semibold text-white shadow-[0_10px_30px_-12px_rgba(237,16,23,0.7)] transition hover:bg-red-deep active:scale-[0.98] sm:w-auto"
      >
        <WhatsAppIcon size={20} />
        Отправить в WhatsApp
      </button>
      <p className={cn("mt-4 text-[12px] leading-relaxed", dark ? "text-white/45" : "text-steel")} aria-live="polite">
        {sent
          ? "Открыли WhatsApp с готовым сообщением — осталось нажать «Отправить». Если окно не открылось, напишите нам по номеру " + site.phone + "."
          : "Нажимая кнопку, вы соглашаетесь на обработку персональных данных для ответа на заявку."}
      </p>
    </form>
  );
}
