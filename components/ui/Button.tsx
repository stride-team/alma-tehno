import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "dark" | "outline" | "ghost" | "light" | "outline-light";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  primary: "bg-red text-white hover:bg-red-deep active:bg-red-deep shadow-[0_10px_30px_-12px_rgba(237,16,23,0.7)]",
  dark: "bg-carbon text-white hover:bg-graphite",
  outline: "border border-carbon/15 text-carbon hover:border-carbon bg-white",
  ghost: "text-carbon hover:bg-porcelain",
  light: "bg-white text-carbon hover:bg-porcelain",
  "outline-light": "border border-white/30 text-white hover:border-white hover:bg-white/5",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-[13px] gap-1.5",
  md: "h-12 px-6 text-[15px] gap-2",
  lg: "h-14 px-8 text-base gap-2.5",
};

export function buttonClass(variant: Variant = "primary", size: Size = "md", className?: string) {
  return cn(
    "inline-flex items-center justify-center rounded-full font-semibold whitespace-nowrap transition-[background,color,border,transform,box-shadow] duration-300 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none",
    variants[variant],
    sizes[size],
    className,
  );
}

type Common = { variant?: Variant; size?: Size; className?: string; children: ReactNode };

export function Button({ variant, size, className, children, ...rest }: Common & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={buttonClass(variant, size, className)} {...rest}>
      {children}
    </button>
  );
}

export function ButtonLink({
  href,
  variant,
  size,
  className,
  children,
  external,
  ...rest
}: Common & { href: string; external?: boolean; "aria-label"?: string }) {
  if (external)
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={buttonClass(variant, size, className)} {...rest}>
        {children}
      </a>
    );
  return (
    <Link href={href} className={buttonClass(variant, size, className)} {...rest}>
      {children}
    </Link>
  );
}

export function IconButton({
  className,
  active,
  children,
  label,
  tone = "light",
  ...rest
}: { label: string; active?: boolean; tone?: "light" | "dark" } & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      aria-pressed={active}
      className={cn(
        "inline-grid size-10 place-items-center rounded-full transition-all duration-300 active:scale-90",
        tone === "light" ? "bg-white/90 text-carbon hover:bg-white shadow-sm backdrop-blur" : "bg-white/10 text-white hover:bg-white/20",
        active && "!text-red",
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  );
}
