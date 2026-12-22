"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useMemo, useRef, useState } from "react";
import { ApplianceVisual } from "@/components/product/ApplianceVisual";
import { ProductCard } from "@/components/product/ProductCard";
import { MaskLines, Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/icons/Icon";
import { getQuizCategory, quizCatalogLink, quizCategories, rankProducts, type Answers, type QuizCat } from "@/lib/quiz";
import { pluralize } from "@/lib/specs";
import { cn } from "@/lib/cn";

const ease = [0.16, 1, 0.3, 1] as const;

function MatchRing({ value }: { value: number }) {
  const r = 15;
  const c = 2 * Math.PI * r;
  return (
    <span className="inline-flex items-center gap-2 rounded-full bg-carbon py-1 pl-1 pr-3 text-[12.5px] font-semibold text-white">
      <svg viewBox="0 0 36 36" className="size-7 -rotate-90" aria-hidden>
        <circle cx="18" cy="18" r={r} fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="4" />
        <circle cx="18" cy="18" r={r} fill="none" stroke="#ED1017" strokeWidth="4" strokeLinecap="round" strokeDasharray={`${(c * value) / 100} ${c}`} />
      </svg>
      Совпадение {value}%
    </span>
  );
}

export function Quiz({ className }: { className?: string }) {
  const reduce = useReducedMotion();
  const [cat, setCat] = useState<QuizCat | null>(null);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [dir, setDir] = useState(1);
  const [picked, setPicked] = useState<string | null>(null);
  const topRef = useRef<HTMLDivElement>(null);

  const config = cat ? getQuizCategory(cat) : null;
  const total = config ? config.questions.length + 1 : 5;
  const done = !!config && step > config.questions.length;
  const progress = done ? 1 : step / total;
  const question = config && step >= 1 && !done ? config.questions[step - 1] : null;

  const results = useMemo(() => (done && cat ? rankProducts(cat, answers) : []), [done, cat, answers]);
  const catalog = useMemo(() => (done && cat ? quizCatalogLink(cat, answers) : null), [done, cat, answers]);

  const go = (n: number) => {
    setDir(n > step ? 1 : -1);
    setPicked(null);
    setStep(n);
  };

  const choose = (fn: () => void, key: string) => {
    if (picked) return;
    setPicked(key);
    window.setTimeout(fn, reduce ? 0 : 260);
  };

  const pickCat = (id: QuizCat) =>
    choose(() => {
      if (id !== cat) setAnswers({});
      setCat(id);
      go(1);
    }, id);

  const answer = (qid: string, value: string) =>
    choose(() => {
      setAnswers((a) => ({ ...a, [qid]: value }));
      go(step + 1);
      if (config && step === config.questions.length) topRef.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    }, value);

  const restart = () => {
    setDir(-1);
    setPicked(null);
    setAnswers({});
    setCat(null);
    setStep(0);
  };

  const variants = {
    enter: (d: number) => (reduce ? { opacity: 0 } : { opacity: 0, x: d * 40 }),
    center: { opacity: 1, x: 0 },
    exit: (d: number) => (reduce ? { opacity: 0 } : { opacity: 0, x: d * -40 }),
  };

  const stepKey = done ? "result" : `${cat ?? "none"}-${step}`;
  const summary = config
    ? config.questions.map((q) => q.options.find((o) => o.value === answers[q.id])?.label).filter(Boolean)
    : [];

  return (
    <section id="podbor" aria-label="Подбор техники" className={cn("scroll-mt-28 bg-porcelain py-20 md:py-32", className)}>
      <div ref={topRef} className="container-x scroll-mt-28">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* левая колонка */}
          <div className={cn("lg:col-span-5", done && "lg:col-span-12")}>
            <p className="mb-4 flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.22em] text-red">
              <span className="inline-block size-2 rounded-full border-2 border-current" />
              Подбор техники
            </p>
            <MaskLines lines={done ? ["Вот что мы", "рекомендуем"] : ["Подберём технику", "за минуту"]} className="h-section text-[clamp(34px,4.8vw,64px)] text-carbon" key={done ? "d" : "q"} />
            <Reveal delay={0.1}>
              <p className="mt-5 max-w-md text-[17px] leading-relaxed text-steel">
                {done
                  ? "Мы сравнили ответы с характеристиками каждой модели в каталоге и отсортировали их по совпадению."
                  : "Ответьте на несколько простых вопросов — сравним характеристики моделей в наличии и покажем самые подходящие."}
              </p>
            </Reveal>

            <div className={cn("mt-8 max-w-md", done && "max-w-none")}>
              <div className="mb-2 flex items-center justify-between text-[13px] font-medium text-steel">
                <span aria-live="polite">{done ? "Готово" : `Шаг ${step + 1} из ${total}`}</span>
                {step > 0 ? (
                  <button type="button" onClick={restart} className="inline-flex items-center gap-1.5 font-semibold text-carbon transition hover:text-red">
                    <Icon name="history" size={15} />
                    Начать заново
                  </button>
                ) : null}
              </div>
              <div
                className="h-1.5 overflow-hidden rounded-full bg-carbon/10"
                role="progressbar"
                aria-label="Прогресс подбора"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(progress * 100)}
              >
                <motion.div className="h-full origin-left rounded-full bg-red" initial={false} animate={{ scaleX: Math.max(progress, 0.04) }} transition={{ duration: 0.6, ease }} />
              </div>
              {done && summary.length ? (
                <ul className="mt-5 flex flex-wrap gap-2" aria-label="Ваши ответы">
                  <li className="rounded-full bg-carbon px-3.5 py-1.5 text-[13px] font-semibold text-white">{config!.label}</li>
                  {summary.map((s) => (
                    <li key={s} className="rounded-full border border-carbon/10 bg-white px-3.5 py-1.5 text-[13px] font-medium text-graphite">
                      {s}
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          </div>

          {/* правая колонка: шаги */}
          <div className={cn("relative lg:col-span-7", done && "lg:col-span-12")}>
            <AnimatePresence mode="wait" custom={dir} initial={false}>
              <motion.div
                key={stepKey}
                custom={dir}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.45, ease }}
              >
                {step === 0 ? (
                  <div className="rounded-[28px] bg-white p-5 shadow-[0_30px_80px_-50px_rgba(11,11,11,0.35)] md:rounded-[32px] md:p-8">
                    <h3 className="font-display text-[22px] font-bold tracking-tight text-carbon md:text-[26px]">Что выбираете?</h3>
                    <p className="mt-1 text-[15px] text-steel">Начнём с категории — дальше 3–4 вопроса.</p>
                    <div className="mt-6 grid grid-cols-2 gap-3">
                      {quizCategories.map((c) => {
                        const on = picked === c.id || (!picked && cat === c.id);
                        return (
                          <button
                            key={c.id}
                            type="button"
                            aria-pressed={cat === c.id}
                            onClick={() => pickCat(c.id)}
                            className={cn(
                              "group relative flex flex-col overflow-hidden rounded-3xl bg-porcelain p-4 text-left transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_20px_40px_-24px_rgba(11,11,11,0.35)] md:p-5",
                              on && "ring-2 ring-red",
                            )}
                          >
                            <span className="pointer-events-none absolute -right-8 -top-8 size-24 rounded-full border-[12px] border-red/0 transition-all duration-500 group-hover:border-red/90" />
                            <span className="relative mx-auto aspect-square w-[72%] max-w-[150px] transition-transform duration-500 group-hover:scale-105">
                              <ApplianceVisual kind={c.kind} finish={c.kind === "tv" ? "graphite" : "white"} />
                            </span>
                            <span className="mt-2 font-display text-[15px] font-bold leading-tight tracking-tight text-carbon md:text-[17px]">{c.label}</span>
                            <span className="mt-1 hidden text-[13px] text-steel sm:block">{c.hint}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ) : null}

                {question && config ? (
                  <div className="rounded-[28px] bg-white p-5 shadow-[0_30px_80px_-50px_rgba(11,11,11,0.35)] md:rounded-[32px] md:p-8">
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => go(step - 1)}
                        aria-label="Назад"
                        className="grid size-10 shrink-0 place-items-center rounded-full border border-carbon/10 text-carbon transition hover:border-carbon"
                      >
                        <Icon name="chevron-left" size={18} />
                      </button>
                      <span className="text-[12px] font-semibold uppercase tracking-[0.16em] text-steel">{config.label}</span>
                    </div>
                    <h3 className="mt-5 font-display text-[22px] font-bold leading-tight tracking-tight text-carbon md:text-[28px]">{question.title}</h3>
                    {question.text ? <p className="mt-2 text-[15px] text-steel">{question.text}</p> : null}
                    <div role="group" aria-label={question.title} className={cn("mt-6 grid gap-3", question.options.length > 3 ? "sm:grid-cols-2" : "")}>
                      {question.options.map((o) => {
                        const on = picked === o.value || (!picked && answers[question.id] === o.value);
                        return (
                          <button
                            key={o.value}
                            type="button"
                            aria-pressed={answers[question.id] === o.value}
                            onClick={() => answer(question.id, o.value)}
                            className={cn(
                              "group flex items-center gap-4 rounded-2xl border bg-white p-4 text-left transition duration-300 md:p-5",
                              on ? "border-red bg-red/[0.04]" : "border-carbon/10 hover:border-carbon/40",
                            )}
                          >
                            <span className={cn("grid size-6 shrink-0 place-items-center rounded-full border-2 transition", on ? "border-red" : "border-carbon/20 group-hover:border-carbon/50")}>
                              <span className={cn("size-2.5 rounded-full bg-red transition-transform duration-300", on ? "scale-100" : "scale-0")} />
                            </span>
                            <span className="min-w-0">
                              <span className="block text-[16px] font-semibold text-carbon">{o.label}</span>
                              {o.hint ? <span className="mt-0.5 block text-[13.5px] text-steel">{o.hint}</span> : null}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ) : null}

                {done && config ? (
                  <div>
                    <ul className="grid grid-cols-2 gap-x-3 gap-y-8 md:gap-x-5 lg:grid-cols-4">
                      {results.slice(0, 4).map((r, i) => (
                        <motion.li
                          key={r.product.slug}
                          className={cn("flex flex-col", i === 3 && "lg:hidden")}
                          initial={reduce ? false : { opacity: 0, y: 24 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.6, delay: 0.1 + i * 0.08, ease }}
                        >
                          <div className="mb-3 flex flex-wrap items-center gap-2">
                            <MatchRing value={r.match} />
                            {i === 0 ? <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-red">Лучший выбор</span> : null}
                          </div>
                          <ProductCard p={r.product} />
                          <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Почему подходит">
                            {r.reasons.slice(0, 4).map((x, k) => (
                              <li
                                key={x.label}
                                className={cn(
                                  k === 3 && "max-sm:hidden",
                                  "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[12px] font-medium",
                                  x.ok ? "bg-emerald-50 text-emerald-800" : "bg-carbon/[0.05] text-steel",
                                )}
                              >
                                {x.ok ? <Icon name="check" size={12} strokeWidth={2.4} /> : <span aria-hidden>·</span>}
                                <span className="sr-only">{x.ok ? "Подходит: " : "Не совсем: "}</span>
                                {x.label}
                              </li>
                            ))}
                          </ul>
                        </motion.li>
                      ))}
                      <motion.li
                        className="col-span-2 lg:col-span-1"
                        initial={reduce ? false : { opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.35, ease }}
                      >
                        <div className="relative flex h-full flex-col justify-between gap-8 overflow-hidden rounded-[22px] bg-carbon p-6 text-white md:p-8 lg:mt-[52px]">
                          <span aria-hidden className="pointer-events-none absolute -right-14 -top-14 size-36 rounded-full border-[18px] border-red/90" />
                          <div className="relative">
                            <p className="pr-16 text-[12px] font-semibold uppercase tracking-[0.16em] text-white/50">В каталоге</p>
                            <p className="mt-3 font-display text-[26px] font-bold leading-tight tracking-tight md:text-[30px]">
                              {catalog!.count} {pluralize(catalog!.count, ["модель", "модели", "моделей"])} по вашим параметрам
                            </p>
                            <p className="mt-3 text-[15px] leading-relaxed text-white/60">Откроем каталог с уже выставленными фильтрами — их можно уточнить.</p>
                          </div>
                          <div className="relative flex flex-col gap-2 sm:flex-row lg:flex-col">
                            <Link
                              href={catalog!.href}
                              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-red px-6 text-[15px] font-semibold text-white transition hover:bg-red-deep"
                            >
                              Смотреть в каталоге
                              <Icon name="arrow-right" size={18} />
                            </Link>
                            <button
                              type="button"
                              onClick={restart}
                              className="inline-flex h-12 items-center justify-center rounded-full border border-white/30 px-6 text-[15px] font-semibold text-white transition hover:border-white"
                            >
                              Пройти заново
                            </button>
                          </div>
                        </div>
                      </motion.li>
                    </ul>
                  </div>
                ) : null}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Quiz;
