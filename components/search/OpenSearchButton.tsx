"use client";

import { useUi } from "@/store/shop";
import { buttonClass } from "../ui/Button";
import { Icon } from "../icons/Icon";

/** Кнопка, открывающая глобальный поиск (SearchOverlay) */
export function OpenSearchButton({ className, label = "Найти товар" }: { className?: string; label?: string }) {
  const setSearchOpen = useUi((s) => s.setSearchOpen);
  return (
    <button type="button" onClick={() => setSearchOpen(true)} className={buttonClass("primary", "lg", className)}>
      <Icon name="search" size={19} /> {label}
    </button>
  );
}
