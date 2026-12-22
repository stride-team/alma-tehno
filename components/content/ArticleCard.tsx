import Link from "next/link";
import type { Article } from "@/lib/types";
import { ApplianceVisual } from "@/components/product/ApplianceVisual";
import { cn } from "@/lib/cn";
import { formatDateRu } from "./utils";

const finishes = ["steel", "white", "black", "graphite", "beige"] as const;

/** Обложка статьи: векторная «фотография» техники на фирменном фоне */
export function ArticleArt({ article, index = 0, dark = false, className }: { article: Article; index?: number; dark?: boolean; className?: string }) {
  return (
    <div className={cn("relative overflow-hidden", dark ? "bg-carbon" : "bg-porcelain", className)} aria-hidden>
      <div className="absolute left-1/2 top-1/2 aspect-square h-[82%] -translate-x-1/2 -translate-y-1/2 rounded-full border-[clamp(14px,3vw,36px)] border-red/90" />
      <div className="absolute inset-[8%] transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.04] motion-reduce:transition-none">
        <ApplianceVisual kind={article.kind} finish={dark ? "steel" : finishes[index % finishes.length]} />
      </div>
    </div>
  );
}

export function ArticleMeta({ article, className, tone = "dark" }: { article: Article; className?: string; tone?: "dark" | "light" }) {
  return (
    <p className={cn("flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px]", tone === "dark" ? "text-steel" : "text-white/60", className)}>
      <span className="font-semibold text-red">{article.rubric}</span>
      <span aria-hidden>·</span>
      <span>{article.readTime} мин чтения</span>
      <span aria-hidden>·</span>
      <time dateTime={article.date}>{formatDateRu(article.date)}</time>
    </p>
  );
}

export function ArticleCard({ article, index = 0, size = "sm", headingLevel = 3 }: { article: Article; index?: number; size?: "sm" | "lg"; headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? "h2" : "h3";
  const lg = size === "lg";
  return (
    <Link href={`/journal/${article.slug}`} className="group flex h-full flex-col">
      <ArticleArt article={article} index={index} dark={lg} className={cn("rounded-3xl", lg ? "aspect-[4/3] md:aspect-[5/4]" : "aspect-[4/3]")} />
      <ArticleMeta article={article} className="mt-4" />
      <H
        className={cn(
          "mt-2 font-display font-bold tracking-tight text-carbon transition group-hover:text-red",
          lg ? "text-[26px] leading-[1.08] md:text-[38px]" : "text-[18px] leading-snug md:text-[20px]",
        )}
      >
        {article.title}
      </H>
      {lg ? <p className="mt-3 max-w-xl text-[16px] leading-relaxed text-steel">{article.excerpt}</p> : null}
    </Link>
  );
}
