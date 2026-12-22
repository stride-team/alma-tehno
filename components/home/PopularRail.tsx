"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Tabs } from "@/components/ui/Tabs";
import { ProductCard } from "@/components/product/ProductCard";
import type { Product } from "@/lib/types";

export interface PopularGroup {
  value: string;
  label: string;
  items: Product[];
}

export function PopularRail({ groups }: { groups: PopularGroup[] }) {
  const [value, setValue] = useState(groups[0].value);
  const reduce = useReducedMotion();
  const current = groups.find((g) => g.value === value) ?? groups[0];
  return (
    <div>
      <Tabs label="Группы товаров" tabs={groups.map(({ value, label }) => ({ value, label }))} value={value} onChange={setValue} tone="light" className="mb-8 !bg-white" />
      <AnimatePresence mode="wait" initial={false}>
        <motion.ul
          key={current.value}
          role="tabpanel"
          aria-label={current.label}
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? undefined : { opacity: 0, y: -8 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="no-scrollbar -mx-[clamp(16px,3.2vw,48px)] flex snap-x snap-mandatory gap-3 overflow-x-auto px-[clamp(16px,3.2vw,48px)] pb-2 md:mx-0 md:grid md:snap-none md:grid-cols-3 md:gap-5 md:overflow-visible md:px-0 lg:grid-cols-4"
        >
          {current.items.map((p, i) => (
            <li key={p.slug} className="w-[46%] shrink-0 snap-start xs:w-[44%] sm:w-[34%] md:w-auto">
              <ProductCard p={p} priority={i < 2} className="h-full" />
            </li>
          ))}
        </motion.ul>
      </AnimatePresence>
    </div>
  );
}
