"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState, type MouseEvent } from "react";
import type { Product } from "@/lib/types";
import { ApplianceVisual } from "./ApplianceVisual";
import { Modal } from "../ui/Overlay";
import { Icon } from "../icons/Icon";
import { AlmaRing } from "../ui/Logo";
import { cn } from "@/lib/cn";

type View = { id: string; label: string; bg: string; scale: number; origin: string; ring?: boolean; finish?: Product["finish"] };

function views(p: Product): View[] {
  const v: View[] = [
    { id: "front", label: "Вид спереди", bg: "bg-porcelain", scale: 1, origin: "50% 50%" },
    { id: "studio", label: "Студийный кадр", bg: "bg-carbon", scale: 0.92, origin: "50% 50%", ring: true },
    { id: "detail", label: "Детали", bg: "bg-[#ECECE9]", scale: 1.9, origin: "50% 22%" },
    { id: "detail2", label: "Крупный план", bg: "bg-porcelain", scale: 1.6, origin: "70% 60%" },
  ];
  if (p.colors?.length) {
    const alt = p.colors.find((c) => c.finish !== p.finish);
    if (alt) v.push({ id: "color", label: alt.name, bg: "bg-porcelain", scale: 1, origin: "50% 50%", finish: alt.finish });
  }
  return v;
}

function Stage({ p, view, zoomed, onMove }: { p: Product; view: View; zoomed?: boolean; onMove?: (e: MouseEvent<HTMLDivElement>) => void }) {
  return (
    <div className={cn("relative h-full w-full overflow-hidden", view.bg)} onMouseMove={onMove}>
      {view.ring ? <AlmaRing glow className="absolute left-1/2 top-1/2 size-[78%] -translate-x-1/2 -translate-y-1/2 opacity-90" thickness={0.12} /> : null}
      <div className="absolute inset-[7%] transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)]" style={{ transform: `scale(${view.scale * (zoomed ? 1.6 : 1)})`, transformOrigin: view.origin }}>
        <ApplianceVisual kind={p.kind} finish={view.finish ?? p.finish} title={`${p.name} — ${view.label}`} />
      </div>
    </div>
  );
}

export function ProductGallery({ p }: { p: Product }) {
  const list = views(p);
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  const [zoom, setZoom] = useState(false);
  const [origin, setOrigin] = useState("50% 50%");
  const go = (n: number) => {
    setDir(n > i ? 1 : -1);
    setI((n + list.length) % list.length);
  };
  const view = list[i];

  return (
    <div className="flex flex-col-reverse gap-3 md:flex-row">
      <div className="no-scrollbar flex gap-2 overflow-x-auto md:w-20 md:flex-col" role="tablist" aria-label="Фотографии товара">
        {list.map((v, n) => (
          <button
            key={v.id}
            role="tab"
            type="button"
            aria-selected={n === i}
            aria-label={v.label}
            onClick={() => go(n)}
            className={cn("relative size-16 shrink-0 overflow-hidden rounded-xl border-2 transition md:size-20", n === i ? "border-carbon" : "border-transparent opacity-70 hover:opacity-100")}
          >
            <span className={cn("absolute inset-0", v.bg)} />
            <span className="absolute inset-1.5" style={{ transform: `scale(${Math.min(v.scale, 1.4)})`, transformOrigin: v.origin }}>
              <ApplianceVisual kind={p.kind} finish={v.finish ?? p.finish} shadow={false} />
            </span>
          </button>
        ))}
      </div>
      <div className="relative aspect-square flex-1 overflow-hidden rounded-[28px]">
        <AnimatePresence initial={false} custom={dir} mode="popLayout">
          <motion.div
            key={view.id}
            custom={dir}
            className="absolute inset-0 cursor-zoom-in touch-pan-y"
            initial={{ opacity: 0, x: dir * 60, scale: 1.04 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -dir * 60, scale: 0.98 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.2}
            onDragEnd={(_, info) => {
              if (info.offset.x < -60) go(i + 1);
              else if (info.offset.x > 60) go(i - 1);
            }}
            onClick={() => setZoom(true)}
          >
            <Stage p={p} view={view} />
          </motion.div>
        </AnimatePresence>
        <div className="pointer-events-none absolute inset-x-0 bottom-4 flex justify-center gap-1.5 md:hidden">
          {list.map((v, n) => (
            <span key={v.id} className={cn("h-1.5 rounded-full transition-all", n === i ? "w-6 bg-carbon" : "w-1.5 bg-carbon/25")} />
          ))}
        </div>
        <button
          type="button"
          onClick={() => setZoom(true)}
          className="absolute bottom-4 right-4 hidden size-11 place-items-center rounded-full bg-white/90 text-carbon shadow-sm backdrop-blur hover:bg-white md:grid"
          aria-label="Увеличить изображение"
        >
          <Icon name="zoom" size={19} />
        </button>
        <div className="absolute left-4 top-1/2 hidden -translate-y-1/2 md:block">
          <button type="button" onClick={() => go(i - 1)} aria-label="Предыдущее фото" className="grid size-11 place-items-center rounded-full bg-white/80 text-carbon shadow-sm hover:bg-white">
            <Icon name="chevron-left" />
          </button>
        </div>
        <div className="absolute right-4 top-1/2 hidden -translate-y-1/2 md:block">
          <button type="button" onClick={() => go(i + 1)} aria-label="Следующее фото" className="grid size-11 place-items-center rounded-full bg-white/80 text-carbon shadow-sm hover:bg-white">
            <Icon name="chevron-right" />
          </button>
        </div>
      </div>

      <Modal open={zoom} onClose={() => setZoom(false)} title={`${p.name} — увеличение`} bare className="max-w-5xl">
        <div className="aspect-square max-h-[85dvh] w-full">
          <div
            className="h-full w-full"
            onMouseMove={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              setOrigin(`${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`);
            }}
          >
            <Stage p={p} view={{ ...view, origin }} zoomed />
          </div>
        </div>
      </Modal>
    </div>
  );
}
