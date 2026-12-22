"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { Article } from "@/lib/types";
import { Chip } from "@/components/ui/Chip";
import { ArticleCard } from "./ArticleCard";

/** Список статей журнала с фильтром по рубрикам */
export function JournalList({ articles }: { articles: Article[] }) {
  const [rubric, setRubric] = useState<string | null>(null);
  const reduce = useReducedMotion();
  const rubrics = useMemo(() => [...new Set(articles.map((a) => a.rubric))], [articles]);
  const list = rubric ? articles.filter((a) => a.rubric === rubric) : articles;

  return (
    <>
      <div role="group" aria-label="Рубрики" className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1">
        <Chip active={!rubric} onClick={() => setRubric(null)}>
          Все статьи · {articles.length}
        </Chip>
        {rubrics.map((r) => (
          <Chip key={r} active={rubric === r} onClick={() => setRubric(rubric === r ? null : r)}>
            {r} · {articles.filter((a) => a.rubric === r).length}
          </Chip>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        Показано статей: {list.length}
      </p>
      <motion.ul layout={!reduce} className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence initial={false} mode="popLayout">
          {list.map((a, i) => (
            <motion.li
              key={a.slug}
              layout={!reduce}
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className={!rubric && i === 0 ? "sm:col-span-2 lg:col-span-2 lg:row-span-2" : undefined}
            >
              <ArticleCard article={a} index={i} size={!rubric && i === 0 ? "lg" : "sm"} headingLevel={2} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </>
  );
}
