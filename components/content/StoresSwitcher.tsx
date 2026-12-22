"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { stores } from "@/data/stores";
import { Tabs } from "@/components/ui/Tabs";
import { StoreDetails, StoreMapFrame } from "./StoreDetails";
import { cn } from "@/lib/cn";

/** Переключатель магазинов: вкладки + контакты + карта */
export function StoresSwitcher({ tone = "dark", className }: { tone?: "light" | "dark"; className?: string }) {
  const [active, setActive] = useState(stores[0].id);
  const reduce = useReducedMotion();
  const store = stores.find((s) => s.id === active) ?? stores[0];
  return (
    <div className={className}>
      <Tabs label="Выберите магазин" tone={tone === "dark" ? "dark" : "light"} tabs={stores.map((s) => ({ value: s.id, label: s.city }))} value={active} onChange={setActive} />
      <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={store.id}
            role="tabpanel"
            aria-label={store.name}
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <StoreDetails store={store} tone={tone} />
          </motion.div>
        </AnimatePresence>
        <StoreMapFrame store={store} className={cn("aspect-[4/3] lg:aspect-auto lg:min-h-[440px]", tone === "dark" && "ring-1 ring-white/10")} />
      </div>
    </div>
  );
}
