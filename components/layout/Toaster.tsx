"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useUi } from "@/store/shop";
import { Icon } from "../icons/Icon";

export function Toaster() {
  const { toasts, dismissToast } = useUi();
  return (
    <div aria-live="polite" className="pointer-events-none fixed inset-x-3 bottom-[76px] z-[95] flex flex-col items-center gap-2 md:inset-x-auto md:bottom-6 md:right-6 md:items-end">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            layout
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 420, damping: 32 }}
            className="pointer-events-auto flex w-full max-w-sm items-center gap-3 rounded-2xl bg-carbon p-3 pr-2 text-white shadow-2xl"
          >
            <span className="relative grid size-10 shrink-0 place-items-center rounded-full bg-red">
              <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.1, type: "spring", stiffness: 500 }}>
                <Icon name={t.kind === "favorite" ? "heart" : t.kind === "compare" ? "compare" : t.kind === "cart" ? "check" : "sparkle"} size={18} />
              </motion.span>
              <motion.span
                className="absolute inset-0 rounded-full border-2 border-red"
                initial={{ scale: 1, opacity: 0.8 }}
                animate={{ scale: 1.7, opacity: 0 }}
                transition={{ duration: 0.8 }}
              />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[14px] font-semibold">{t.title}</p>
              {t.text ? <p className="truncate text-[12.5px] text-white/60">{t.text}</p> : null}
            </div>
            {t.href ? (
              <Link href={t.href} onClick={() => dismissToast(t.id)} className="rounded-full bg-white/10 px-3 py-2 text-[12.5px] font-semibold hover:bg-white/20">
                Перейти
              </Link>
            ) : null}
            <button type="button" aria-label="Закрыть уведомление" onClick={() => dismissToast(t.id)} className="grid size-8 place-items-center rounded-full text-white/60 hover:text-white">
              <Icon name="close" size={15} />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
