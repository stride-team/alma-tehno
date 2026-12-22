import type { Metadata } from "next";
import Link from "next/link";
import { categories } from "@/lib/catalog";
import { AlmaRing } from "@/components/ui/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { OpenSearchButton } from "@/components/search/OpenSearchButton";
import { ApplianceVisual } from "@/components/product/ApplianceVisual";

export const metadata: Metadata = {
  title: "Страница не найдена",
  description: "Такой страницы нет. Перейдите в каталог Alma Техно или воспользуйтесь поиском.",
  robots: { index: false, follow: true },
};

const popular = ["holodilniki", "stiralnye-mashiny", "televizory", "kondicionery", "duhovye-shkafy", "posudomoechnye-mashiny"];

export default function NotFound() {
  const cats = popular.map((s) => categories.find((c) => c.slug === s)).filter((c) => c !== undefined);
  const list = cats.length >= 4 ? cats : categories.slice(0, 6); // запасной вариант, если слаги категорий изменятся
  return (
    <>
      <section className="relative overflow-hidden bg-carbon text-white">
        <div className="container-x flex flex-col items-center pb-14 pt-14 text-center md:pb-20 md:pt-20">
          <p className="text-[13px] font-semibold uppercase tracking-[0.24em] text-red">Ошибка 404</p>
          <div
            className="mt-4 flex items-center font-display text-[clamp(120px,26vw,340px)] font-extrabold leading-[0.8] tracking-[-0.06em]"
            role="img"
            aria-label="404"
          >
            <span aria-hidden>4</span>
            <span aria-hidden className="relative mx-[0.04em] inline-block size-[0.78em]">
              <AlmaRing className="absolute inset-0 size-full" glow thickness={0.22} />
            </span>
            <span aria-hidden>4</span>
          </div>
          <h1 className="mt-8 font-display text-[clamp(26px,3.4vw,44px)] font-bold tracking-[-0.03em]">Такой страницы нет</h1>
          <p className="mt-3 max-w-md text-[16px] leading-relaxed text-white/65">
            Возможно, ссылка устарела или товар сняли с продажи. Попробуйте найти нужное через поиск или загляните в каталог.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <OpenSearchButton />
            <ButtonLink href="/catalog" variant="light" size="lg">
              Каталог
            </ButtonLink>
            <ButtonLink href="/" variant="outline-light" size="lg">
              На главную
            </ButtonLink>
          </div>
        </div>
      </section>
      <section className="container-x py-12 pb-24 md:pb-16" aria-labelledby="nf-popular">
        <h2 id="nf-popular" className="font-display text-[clamp(24px,2.6vw,34px)] font-bold tracking-[-0.03em]">
          Популярные категории
        </h2>
        <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {list.map((c) => (
            <li key={c.slug}>
              <Link href={`/catalog/${c.slug}`} className="group flex h-full flex-col rounded-2xl bg-porcelain p-4 transition hover:bg-carbon hover:text-white">
                <span className="mx-auto block aspect-square w-3/4 transition duration-500 group-hover:scale-105">
                  <ApplianceVisual kind={c.kind} finish="steel" shadow={false} />
                </span>
                <span className="mt-2 text-[14px] font-semibold leading-tight">{c.short}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
