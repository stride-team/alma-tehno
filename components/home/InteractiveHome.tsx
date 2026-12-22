"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { ApplianceVisual } from "@/components/product/ApplianceVisual";
import { Tabs } from "@/components/ui/Tabs";
import { Price } from "@/components/ui/Price";
import { MaskLines, Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/icons/Icon";
import { brandName, getProductBySlug } from "@/lib/catalog";
import { formatPrice, formatSpec, pluralize, specLabel } from "@/lib/specs";
import type { ApplianceKind, Product } from "@/lib/types";
import { useShop, useUi } from "@/store/shop";
import { cn } from "@/lib/cn";
import { roomScenes, SCENE_H, SCENE_W, type RoomId } from "./RoomScenes";

/** Габариты корпуса каждого вида техники внутри 400×400 ApplianceVisual */
const BOX: Partial<
  Record<ApplianceKind | "tv-stand", [number, number, number, number]>
> = {
  fridge: [128, 22, 144, 348],
  "fridge-sbs": [88, 34, 224, 336],
  washer: [100, 70, 200, 290],
  dryer: [100, 70, 200, 290],
  oven: [80, 90, 240, 230],
  hob: [30, 170, 340, 128],
  dishwasher: [105, 60, 190, 300],
  hood: [60, 30, 280, 278],
  tv: [26, 70, 348, 214],
  "tv-stand": [26, 70, 348, 260],
  ac: [40, 140, 320, 100],
  robot: [50, 198, 300, 100],
  stick: [130, 26, 140, 330],
  microwave: [60, 120, 280, 170],
  coffee: [120, 44, 160, 316],
  kettle: [116, 96, 204, 260],
  iron: [62, 131, 286, 181],
};

interface Spot {
  slug: string;
  /** Левый верхний угол и ширина в координатах сцены 1600×900 */
  x: number;
  y: number;
  w: number;
  /** Сжатие по вертикали (для варочной панели в перспективе) */
  sy?: number;
  box?: keyof typeof BOX;
  /** Положение точки внутри предмета, 0–1 */
  hx?: number;
  hy?: number;
}

interface Room {
  id: RoomId;
  label: string;
  title: string;
  spots: Spot[];
}

const rooms: Room[] = [
  {
    id: "kitchen",
    label: "Кухня",
    title: "Кухня",
    spots: [
      { slug: "samsung-rb38c7b6cs9", x: 330, y: 200, w: 216, hy: 0.32 },
      { slug: "bosch-bfl524ms0", x: 585, y: 238, w: 180 },
      { slug: "bosch-hbg536es0r", x: 585, y: 380, w: 180, hy: 0.55 },
      { slug: "bosch-smv4hvx31e", x: 822, y: 476, w: 132, hy: 0.45 },
      {
        slug: "bosch-pue611bb5e",
        x: 975,
        y: 418,
        w: 270,
        sy: 0.3,
        hx: 0.3,
        hy: 0.4,
      },
      { slug: "electrolux-lfv616k", x: 950, y: 0, w: 320, hy: 0.8 },
      { slug: "delonghi-ecam22-110", x: 1290, y: 292, w: 78, hy: 0.35 },
    ],
  },
  {
    id: "living",
    label: "Гостиная",
    title: "Гостиная",
    spots: [
      { slug: "lg-oled55c4", x: 895, y: 205, w: 500, hx: 0.62, hy: 0.42 },
      { slug: "lg-dualcool-s12eq", x: 230, y: 70, w: 300, hx: 0.7 },
      { slug: "samsung-jet-bot-ai", x: 690, y: 790, w: 190, hy: 0.4 },
    ],
  },
  {
    id: "laundry",
    label: "Прачечная",
    title: "Прачечная",
    spots: [
      { slug: "lg-f2v5hs0w", x: 330, y: 404, w: 216, hy: 0.55 },
      { slug: "electrolux-ew7h458b", x: 590, y: 404, w: 216, hy: 0.55 },
      { slug: "tefal-fv6872", x: 790, y: 290, w: 160, hx: 0.75, hy: 0.15 },
      { slug: "philips-xc3131", x: 1090, y: 250, w: 200, hx: 0.55, hy: 0.25 },
    ],
  },
  {
    id: "bedroom",
    label: "Спальня",
    title: "Спальня",
    spots: [
      { slug: "midea-msag-12hrfn8", x: 590, y: 100, w: 300, hx: 0.6 },
      {
        slug: "samsung-ue50du7100",
        x: 1300,
        y: 330,
        w: 270,
        box: "tv-stand",
        hy: 0.35,
      },
      { slug: "tefal-ko693", x: 286, y: 490, w: 78, hx: 0.5, hy: -0.12 },
    ],
  },
];

const pct = (v: number, of: number) => `${(v / of) * 100}%`;

function geometry(s: Spot, p: Product) {
  const [bx, by, bw, bh] = BOX[s.box ?? p.kind] ?? [0, 0, 400, 400];
  const sy = s.sy ?? 1;
  const h = (s.w * bh) / bw;
  return {
    frame: {
      left: pct(s.x, SCENE_W),
      top: pct(s.y, SCENE_H),
      width: pct(s.w, SCENE_W),
      height: pct(h * sy, SCENE_H),
    } as CSSProperties,
    inner: {
      height: `${100 / sy}%`,
      transform: sy === 1 ? undefined : `scaleY(${sy})`,
      transformOrigin: "top",
    } as CSSProperties,
    svg: {
      left: `${(-bx / bw) * 100}%`,
      top: `${(-by / bh) * 100}%`,
      width: `${(400 / bw) * 100}%`,
      height: `${(400 / bh) * 100}%`,
    } as CSSProperties,
    hot: {
      left: pct(s.x + s.w * (s.hx ?? 0.5), SCENE_W),
      top: pct(s.y + h * sy * (s.hy ?? 0.5), SCENE_H),
    },
    hx: (s.x + s.w * (s.hx ?? 0.5)) / SCENE_W,
    hy: (s.y + h * sy * (s.hy ?? 0.5)) / SCENE_H,
  };
}

function keySpec(p: Product) {
  return p.keySpecs
    .filter((k) => p.specs[k] !== undefined && p.specs[k] !== false)
    .slice(0, 2)
    .map((k) =>
      typeof p.specs[k] === "boolean"
        ? specLabel(k)
        : `${specLabel(k)} ${formatSpec(k, p.specs[k])}`,
    );
}

function addOne(p: Product) {
  useShop.getState().addToCart(p.slug);
  useUi
    .getState()
    .pushToast({
      kind: "cart",
      title: "Добавлено в корзину",
      text: p.name,
      href: "/cart",
    });
}

/* ——— Карточка-поповер ——— */
function SpotCard({
  p,
  onClose,
  className,
  style,
  id,
}: {
  p: Product;
  onClose: () => void;
  className?: string;
  style?: CSSProperties;
  id?: string;
}) {
  return (
    <div
      id={id}
      role="dialog"
      aria-label={p.name}
      className={cn(
        "w-[300px] rounded-3xl bg-white p-4 text-carbon shadow-[0_30px_80px_-20px_rgba(0,0,0,0.55)]",
        className,
      )}
      style={style}
    >
      <div className="flex gap-3">
        <div className="grid size-20 shrink-0 place-items-center rounded-2xl bg-porcelain p-1.5">
          <ApplianceVisual kind={p.kind} finish={p.finish} shadow={false} />
        </div>
        <div className="min-w-0 flex-1 pr-6">
          <p className="truncate text-[11px] font-semibold uppercase tracking-[0.16em] text-steel">
            {brandName(p.brand)} · {p.model}
          </p>
          <p className="mt-1 line-clamp-2 font-display text-[15px] font-bold leading-snug tracking-tight">
            {p.name}
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Закрыть"
          className="absolute right-3 top-3 grid size-8 place-items-center rounded-full text-steel transition hover:bg-porcelain hover:text-carbon"
        >
          <Icon name="close" size={16} />
        </button>
      </div>
      <ul className="mt-3 flex flex-wrap gap-1.5">
        {keySpec(p).map((s) => (
          <li
            key={s}
            className="rounded-full bg-porcelain px-2.5 py-1 text-[12px] font-medium text-graphite"
          >
            {s}
          </li>
        ))}
      </ul>
      <div className="mt-4 flex items-center justify-between gap-2">
        <Price
          value={p.price}
          old={p.oldPrice}
          size="md"
          className="flex-col !gap-0"
        />
        <div className="flex items-center gap-1.5">
          <Link
            href={`/product/${p.slug}`}
            className="inline-flex h-10 items-center rounded-full border border-carbon/15 px-4 text-[13px] font-semibold transition hover:border-carbon"
          >
            Подробнее
          </Link>
          <button
            type="button"
            onClick={() => addOne(p)}
            aria-label={`Добавить в корзину: ${p.name}`}
            className="grid size-10 place-items-center rounded-full bg-red text-white transition hover:bg-red-deep active:scale-90"
          >
            <Icon name="plus" size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}

/* ——— Сцена комнаты ——— */
function Scene({
  room,
  items,
  active,
  hover,
  onSpot,
  dir,
}: {
  room: Room;
  items: { spot: Spot; p: Product }[];
  active: string | null;
  hover: string | null;
  onSpot: (slug: string, el: HTMLButtonElement) => void;
  dir: number;
}) {
  const reduce = useReducedMotion();
  const Bg = roomScenes[room.id];
  return (
    <motion.div
      className="absolute inset-0"
      initial={
        reduce ? { opacity: 0 } : { opacity: 0, x: `${dir * 4}%`, scale: 1.03 }
      }
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={
        reduce ? { opacity: 0 } : { opacity: 0, x: `${dir * -3}%`, scale: 0.99 }
      }
      transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
    >
      <Bg />
      {items.map(({ spot, p }, i) => {
        const g = geometry(spot, p);
        return (
          <motion.div
            key={p.slug}
            className="absolute overflow-hidden"
            style={g.frame}
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              delay: 0.2 + i * 0.06,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            <div className="absolute inset-x-0 top-0" style={g.inner}>
              <div className="absolute" style={g.svg}>
                <ApplianceVisual
                  kind={p.kind}
                  finish={p.finish}
                  shadow={false}
                />
              </div>
            </div>
          </motion.div>
        );
      })}
      {/* мягкая виньетка и тёплый свет */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_45%,transparent_55%,rgba(0,0,0,0.28)_100%)]" />
      {items.map(({ spot, p }, i) => {
        const g = geometry(spot, p);
        const on = active === p.slug;
        const hl = hover === p.slug;
        return (
          <motion.button
            key={`h-${p.slug}`}
            type="button"
            data-spot={p.slug}
            aria-label={`${p.name} — ${formatPrice(p.price)}`}
            aria-expanded={on}
            aria-haspopup="dialog"
            aria-controls={on ? "showroom-popover" : undefined}
            onClick={(e) => onSpot(p.slug, e.currentTarget)}
            className="group absolute z-10 grid size-7 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full outline-none md:size-10"
            style={g.hot}
            initial={reduce ? false : { opacity: 0, scale: 0.4 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 0.5,
              delay: 0.55 + i * 0.07,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            <span
              className={cn(
                "absolute inset-0 rounded-full border-2 border-red motion-safe:animate-ping",
                on && "hidden",
              )}
              style={{ animationDuration: "2.2s" }}
            />
            <span
              className={cn(
                "relative grid size-full place-items-center rounded-full border-[3px] border-red shadow-[0_6px_20px_-4px_rgba(237,16,23,0.7)] transition duration-300 group-hover:scale-110 group-focus-visible:ring-4 group-focus-visible:ring-white/80",
                on || hl
                  ? "scale-110 bg-red text-white"
                  : "bg-white/85 text-red backdrop-blur",
              )}
            >
              <Icon
                name="plus"
                size={16}
                strokeWidth={2.6}
                className={cn(
                  "transition-transform duration-300",
                  on && "rotate-45",
                )}
              />
            </span>
          </motion.button>
        );
      })}
    </motion.div>
  );
}

export function InteractiveHome({ className }: { className?: string }) {
  const [roomId, setRoomId] = useState<RoomId>("kitchen");
  const [dir, setDir] = useState(1);
  const [active, setActive] = useState<string | null>(null);
  const [hover, setHover] = useState<string | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const popRef = useRef<HTMLDivElement | null>(null);
  const mobileRef = useRef<HTMLDivElement | null>(null);
  const panRef = useRef<HTMLDivElement | null>(null);

  // На мобильных интерьер шире экрана: при смене комнаты показываем центр
  useEffect(() => {
    const el = panRef.current;
    if (el && el.scrollWidth > el.clientWidth)
      el.scrollLeft = (el.scrollWidth - el.clientWidth) / 2;
  }, [roomId]);

  const room = rooms.find((r) => r.id === roomId)!;
  const items = useMemo(
    () =>
      room.spots.flatMap((spot) => {
        const p = getProductBySlug(spot.slug);
        return p ? [{ spot, p }] : [];
      }),
    [room],
  );
  const total = items.reduce((a, { p }) => a + p.price, 0);
  const activeItem = items.find((i) => i.p.slug === active);

  const changeRoom = (id: RoomId) => {
    const from = rooms.findIndex((r) => r.id === roomId);
    const to = rooms.findIndex((r) => r.id === id);
    setDir(to >= from ? 1 : -1);
    setActive(null);
    setRoomId(id);
  };

  const close = useCallback((restore = true) => {
    setActive(null);
    if (restore) triggerRef.current?.focus();
  }, []);

  const onSpot = (slug: string, el: HTMLButtonElement) => {
    triggerRef.current = el;
    setActive((a) => (a === slug ? null : slug));
  };

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    const onDown = (e: PointerEvent) => {
      const t = e.target as Node;
      if (
        popRef.current?.contains(t) ||
        mobileRef.current?.contains(t) ||
        triggerRef.current?.contains(t)
      )
        return;
      close(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [active, close]);

  const addKit = () => {
    const slugs = items.map((i) => i.p.slug);
    useShop.getState().addManyToCart(slugs);
    useUi.getState().pushToast({
      kind: "cart",
      title: `Комплект «${room.title}» в корзине`,
      text: `${slugs.length} ${pluralize(slugs.length, ["товар", "товара", "товаров"])} на ${formatPrice(total)}`,
      href: "/cart",
    });
  };

  // Позиция поповера
  let popStyle: CSSProperties = {};
  if (activeItem) {
    const g = geometry(activeItem.spot, activeItem.p);
    const right = g.hx > 0.55;
    const vert = g.hy < 0.3 ? "top" : g.hy > 0.62 ? "bottom" : "mid";
    popStyle = {
      ...(right
        ? { right: `calc(${(1 - g.hx) * 100}% + 30px)` }
        : { left: `calc(${g.hx * 100}% + 30px)` }),
      ...(vert === "top"
        ? { top: `calc(${g.hy * 100}% - 28px)` }
        : vert === "bottom"
          ? { bottom: `calc(${(1 - g.hy) * 100}% - 28px)` }
          : { top: `${g.hy * 100}%`, transform: "translateY(-50%)" }),
    };
  }

  return (
    <section
      aria-label="Интерактивный шоурум"
      className={cn(
        "relative overflow-hidden bg-carbon py-20 text-white md:py-32",
        className,
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 -top-40 size-[520px] rounded-full border-[60px] border-red/15"
      />
      <div className="container-x relative">
        <div className="mb-10 flex flex-col gap-8 md:mb-14 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="mb-4 flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.22em] text-red">
              <span className="inline-block size-2 rounded-full border-2 border-current" />
              Интерактивный шоурум
            </p>
            <MaskLines
              lines={["Создайте пространство,", "в котором хочется жить"]}
              className="h-section text-[clamp(34px,5.4vw,76px)] text-white"
            />
            <Reveal delay={0.15}>
              <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-white/60">
                Загляните в комнаты и нажмите на&nbsp;точки — техника
                из&nbsp;нашего каталога уже на&nbsp;своих местах. Соберите
                комплект целиком или выберите отдельные модели.
              </p>
            </Reveal>
          </div>
          <Tabs
            label="Комнаты"
            tone="dark"
            value={roomId}
            onChange={changeRoom}
            tabs={rooms.map((r) => ({ value: r.id, label: r.label }))}
          />
        </div>

        <Reveal y={40}>
          <div className="relative">
            <div
              ref={panRef}
              className="no-scrollbar -mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0 md:overflow-visible"
            >
              <div
                className="relative aspect-[16/9] w-[210%] overflow-hidden rounded-[20px] bg-[#1a1a1a] ring-1 ring-white/10 sm:w-[150%] md:w-full md:rounded-[32px]"
                role="group"
                aria-roledescription="интерьер"
                aria-label={`${room.title}: ${items.length} ${pluralize(items.length, ["предмет", "предмета", "предметов"])} техники`}
              >
                <AnimatePresence initial={false} custom={dir}>
                  <Scene
                    key={room.id}
                    room={room}
                    items={items}
                    active={active}
                    hover={hover}
                    onSpot={onSpot}
                    dir={dir}
                  />
                </AnimatePresence>
                <div className="pointer-events-none absolute left-3 top-3 z-20 rounded-full bg-carbon/70 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur md:left-6 md:top-6 md:px-4 md:py-2 md:text-[12px]">
                  {room.title} · {items.length}{" "}
                  {pluralize(items.length, [
                    "предмет",
                    "предмета",
                    "предметов",
                  ])}
                </div>
              </div>
            </div>
            <p className="mt-3 flex items-center justify-center gap-2 text-[12.5px] text-white/50 md:hidden">
              <Icon name="chevron-left" size={14} />
              Листайте интерьер и нажимайте на точки
              <Icon name="chevron-right" size={14} />
            </p>
            {/* поповер (планшет и десктоп) */}
            <AnimatePresence>
              {activeItem ? (
                <motion.div
                  key={activeItem.p.slug}
                  ref={popRef}
                  className="absolute z-30 hidden md:block"
                  style={popStyle}
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                >
                  <SpotCard
                    id="showroom-popover"
                    p={activeItem.p}
                    onClose={() => close()}
                    className="relative"
                  />
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        </Reveal>

        {/* карточка выбранного предмета на мобильных */}
        <div ref={mobileRef} className="md:hidden" aria-live="polite">
          <AnimatePresence mode="wait">
            {activeItem ? (
              <motion.div
                key={activeItem.p.slug}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 6 }}
                transition={{ duration: 0.25 }}
                className="mt-3"
              >
                <SpotCard
                  p={activeItem.p}
                  onClose={() => close()}
                  className="relative w-full"
                />
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>

        {/* список техники и комплект */}
        <div className="mt-6 grid gap-4 md:mt-8 lg:grid-cols-[1fr_340px] lg:items-start">
          <ul
            className="grid content-start gap-2 sm:grid-cols-2 xl:grid-cols-3"
            aria-label={`Техника в комнате «${room.title}»`}
          >
            {items.map(({ p }) => (
              <li
                key={p.slug}
                onMouseEnter={() => setHover(p.slug)}
                onMouseLeave={() => setHover(null)}
                className={cn(
                  "flex min-w-0 items-center gap-3 rounded-2xl bg-white/[0.06] p-2 pr-2.5 ring-1 ring-white/5 transition-colors",
                  (hover === p.slug || active === p.slug) &&
                    "bg-white/[0.12] ring-red/60",
                )}
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-white/90 p-1">
                  <ApplianceVisual
                    kind={p.kind}
                    finish={p.finish}
                    shadow={false}
                  />
                </span>
                <span className="min-w-0 flex-1">
                  <Link
                    href={`/product/${p.slug}`}
                    className="line-clamp-1 text-[13.5px] font-medium text-white/90 transition hover:text-white hover:underline"
                  >
                    {p.name}
                  </Link>
                  <span className="text-[13px] font-semibold tabular-nums text-white/60">
                    {formatPrice(p.price)}
                  </span>
                </span>
                <button
                  type="button"
                  onClick={() => addOne(p)}
                  aria-label={`Добавить в корзину: ${p.name}`}
                  className="grid size-9 shrink-0 place-items-center rounded-full bg-white/10 text-white transition hover:bg-red active:scale-90"
                >
                  <Icon name="plus" size={16} />
                </button>
              </li>
            ))}
          </ul>
          <div className="flex flex-col justify-between gap-4 rounded-3xl bg-white p-5 text-carbon sm:flex-row sm:items-center lg:flex-col lg:items-stretch">
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-steel">
                Комплект «{room.title}»
              </p>
              <AnimatePresence mode="wait" initial={false}>
                <motion.p
                  key={total}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3 }}
                  className="mt-1 font-display text-[28px] font-bold tracking-tight tabular-nums"
                >
                  {formatPrice(total)}
                </motion.p>
              </AnimatePresence>
              <p className="text-[13px] text-steel">
                {items.length}{" "}
                {pluralize(items.length, ["предмет", "предмета", "предметов"])}{" "}
                · доставка и установка по запросу
              </p>
            </div>
            <button
              type="button"
              onClick={addKit}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-red px-6 text-[15px] font-semibold text-white shadow-[0_10px_30px_-12px_rgba(237,16,23,0.7)] transition hover:bg-red-deep active:scale-[0.98]"
            >
              <Icon name="bag" size={18} />
              Собрать комплект
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default InteractiveHome;
