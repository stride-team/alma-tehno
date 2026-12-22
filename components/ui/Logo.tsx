import { useId } from "react";
import { cn } from "@/lib/cn";

/** Знак Alma: красное кольцо с листиком (векторная версия логотипа) */
export function AlmaMark({ className, title }: { className?: string; title?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 100 142" className={className} role={title ? "img" : undefined} aria-hidden={title ? undefined : true}>
      {title ? <title>{title}</title> : null}
      <defs>
        <linearGradient id={`ring-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FF1E1E" />
          <stop offset="0.55" stopColor="#D50A10" />
          <stop offset="1" stopColor="#9E0309" />
        </linearGradient>
        <linearGradient id={`leaf-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FF2A1F" />
          <stop offset="1" stopColor="#C2070D" />
        </linearGradient>
      </defs>
      <path d="M28 3 C44 3 55 13 55 25 L55 31 C41 31 29 21 28 3 Z" fill={`url(#leaf-${id})`} />
      <path
        fillRule="evenodd"
        d="M50 42a50 50 0 1 1 0 100a50 50 0 1 1 0-100Zm0 21a29 29 0 1 0 0 58a29 29 0 1 0 0-58Z"
        fill={`url(#ring-${id})`}
      />
    </svg>
  );
}

/** Полный логотип «Alma Техно» */
export function Logo({ tone = "dark", className, size = "md" }: { tone?: "dark" | "light"; className?: string; size?: "sm" | "md" | "lg" | "xl" }) {
  const s = {
    sm: { mark: "h-8", word: "text-[22px]", sub: "text-[8px] tracking-[0.32em]" },
    md: { mark: "h-11", word: "text-[28px]", sub: "text-[9px] tracking-[0.36em]" },
    lg: { mark: "h-14", word: "text-[44px]", sub: "text-[12px] tracking-[0.4em]" },
    xl: { mark: "h-[clamp(80px,14vw,200px)]", word: "text-[clamp(64px,13vw,190px)]", sub: "text-[clamp(14px,1.8vw,26px)] tracking-[0.45em]" },
  }[size];
  return (
    <span className={cn("inline-flex items-end gap-[0.18em] select-none", className)} aria-label="Alma Техно">
      <AlmaMark className={cn(s.mark, "w-auto shrink-0")} />
      <span className="flex flex-col items-end leading-none">
        <span className={cn("font-display font-extrabold tracking-[-0.04em]", s.word, tone === "dark" ? "text-carbon" : "text-white")}>Alma</span>
        <span className={cn("font-sans font-medium uppercase -mr-[0.3em] mt-[0.2em]", s.sub, tone === "dark" ? "text-graphite" : "text-white/85")}>
          Техно
        </span>
      </span>
    </span>
  );
}

/** Фирменное кольцо — графический элемент дизайн-системы */
export function AlmaRing({
  className,
  thickness = 0.21,
  glow = false,
  spin = false,
}: {
  className?: string;
  thickness?: number;
  glow?: boolean;
  spin?: boolean;
}) {
  const id = useId().replace(/:/g, "");
  const r = 50 - (thickness * 100) / 2;
  const sw = thickness * 100;
  return (
    <svg viewBox="0 0 100 100" className={cn(className, spin && "animate-ring-spin")} aria-hidden>
      <defs>
        <linearGradient id={`r-${id}`} x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0" stopColor="#FF2A22" />
          <stop offset="0.5" stopColor="#ED1017" />
          <stop offset="1" stopColor="#8E0207" />
        </linearGradient>
        {glow ? (
          <filter id={`g-${id}`} x="-60%" y="-60%" width="220%" height="220%" filterUnits="objectBoundingBox">
            <feGaussianBlur stdDeviation="3" />
          </filter>
        ) : null}
      </defs>
      {glow ? <circle cx="50" cy="50" r={r} fill="none" stroke="#ED1017" strokeOpacity="0.55" strokeWidth={sw} filter={`url(#g-${id})`} /> : null}
      <circle cx="50" cy="50" r={r} fill="none" stroke={`url(#r-${id})`} strokeWidth={sw} strokeDasharray={spin ? `${Math.PI * r * 1.4} ${Math.PI * r * 0.6}` : undefined} />
    </svg>
  );
}

/** Лоадер на базе фирменного кольца */
export function RingLoader({ className }: { className?: string }) {
  return (
    <span role="status" aria-label="Загрузка" className={cn("inline-block", className)}>
      <AlmaRing spin thickness={0.14} className="h-full w-full" />
    </span>
  );
}
