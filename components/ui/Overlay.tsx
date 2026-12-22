"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { cn } from "@/lib/cn";
import { Icon } from "../icons/Icon";
import { useHydrated } from "@/lib/useHydrated";

function useOverlayBehavior(open: boolean, onClose: () => void, ref: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    const html = document.documentElement;
    const prevOverflow = html.style.overflow;
    html.style.overflow = "hidden";
    const t = setTimeout(() => {
      const el = ref.current?.querySelector<HTMLElement>("[data-autofocus], input, button, a[href]");
      el?.focus();
    }, 60);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && ref.current) {
        const f = ref.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])');
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      html.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
      prev?.focus?.();
    };
  }, [open, onClose, ref]);
}

export function Drawer({
  open,
  onClose,
  title,
  side = "right",
  children,
  footer,
  className,
  full,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  side?: "right" | "left" | "bottom";
  children: ReactNode;
  footer?: ReactNode;
  className?: string;
  full?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const hydrated = useHydrated();
  useOverlayBehavior(open, onClose, ref);
  if (!hydrated) return null;
  const from = side === "right" ? { x: "100%" } : side === "left" ? { x: "-100%" } : { y: "100%" };
  return createPortal(
    <AnimatePresence>
      {open ? (
        <div className="fixed inset-0 z-[80]">
          <motion.div
            className="absolute inset-0 bg-carbon/50 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            ref={ref}
            role="dialog"
            aria-modal="true"
            aria-label={title}
            initial={from}
            animate={{ x: 0, y: 0 }}
            exit={from}
            transition={{ type: "tween", ease: [0.16, 1, 0.3, 1], duration: 0.5 }}
            className={cn(
              "absolute flex flex-col bg-white shadow-2xl",
              side === "right" && "inset-y-0 right-0 w-full max-w-[440px]",
              side === "left" && "inset-y-0 left-0 w-full max-w-[440px]",
              side === "bottom" && (full ? "inset-0" : "inset-x-0 bottom-0 max-h-[92dvh] rounded-t-3xl"),
              className,
            )}
          >
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <h2 className="font-display text-xl font-bold tracking-tight text-carbon">{title}</h2>
              <button type="button" onClick={onClose} aria-label="Закрыть" className="grid size-10 place-items-center rounded-full hover:bg-porcelain">
                <Icon name="close" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto overscroll-contain">{children}</div>
            {footer ? <div className="border-t border-line p-4 pb-[max(16px,env(safe-area-inset-bottom))]">{footer}</div> : null}
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}

export function Modal({
  open,
  onClose,
  title,
  children,
  className,
  bare,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  className?: string;
  bare?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const hydrated = useHydrated();
  useOverlayBehavior(open, onClose, ref);
  if (!hydrated) return null;
  return createPortal(
    <AnimatePresence>
      {open ? (
        <div className="fixed inset-0 z-[90] grid place-items-center p-3 md:p-8">
          <motion.div className="absolute inset-0 bg-carbon/70 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
          <motion.div
            ref={ref}
            role="dialog"
            aria-modal="true"
            aria-label={title}
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ ease: [0.16, 1, 0.3, 1], duration: 0.45 }}
            className={cn("relative w-full max-w-lg overflow-hidden rounded-3xl bg-white shadow-2xl", className)}
          >
            {!bare ? (
              <div className="flex items-center justify-between px-6 pt-5">
                <h2 className="font-display text-xl font-bold tracking-tight">{title}</h2>
                <button type="button" onClick={onClose} aria-label="Закрыть" className="grid size-10 place-items-center rounded-full hover:bg-porcelain">
                  <Icon name="close" />
                </button>
              </div>
            ) : (
              <button type="button" onClick={onClose} aria-label="Закрыть" className="absolute right-3 top-3 z-10 grid size-11 place-items-center rounded-full bg-white/90 shadow">
                <Icon name="close" />
              </button>
            )}
            {children}
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}
