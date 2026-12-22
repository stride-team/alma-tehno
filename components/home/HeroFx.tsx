"use client";

import { useEffect } from "react";

/**
 * Анимации hero на GSAP (загружается лениво, только на главной).
 * Работает поверх серверной разметки Hero через data-атрибуты.
 */
export function HeroFx() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>("[data-hero]");
    if (!root) return;
    const layers = Array.from(root.querySelectorAll<HTMLElement>("[data-hero-layer]"));
    const ring = root.querySelector<HTMLElement>("[data-hero-ring]");
    const scene = root.querySelector<HTMLElement>("[data-hero-scene]");
    const stage = root.querySelector<HTMLElement>("[data-hero-stage]");
    const spec = root.querySelector<HTMLElement>("[data-hero-spec]");
    const reveal = () => [ring, ...layers].forEach((el) => el && (el.style.opacity = "1"));

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      reveal();
      return;
    }

    let disposed = false;
    let cleanup = () => {};

    (async () => {
      try {
        const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
        if (disposed) return;
        gsap.registerPlugin(ScrollTrigger);
        const mobile = window.matchMedia("(max-width: 1023px)").matches;
        const fine = window.matchMedia("(pointer: fine)").matches && !mobile;

        const ctx = gsap.context(() => {
          const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
          if (ring) {
            tl.fromTo(ring, { opacity: 0, scale: 0.6, rotate: -40 }, { opacity: 1, scale: 1, rotate: 0, duration: 1.6 }, 0.05);
          }
          tl.fromTo(
            layers,
            mobile
              ? { opacity: 0, y: 40 }
              : { opacity: 0, y: 90, rotateY: (i: number) => (i === 1 ? -18 : 14), scale: 0.92, transformOrigin: "50% 100%" },
            { opacity: 1, y: 0, rotateY: 0, scale: 1, duration: mobile ? 1 : 1.4, stagger: 0.14 },
            0.2,
          );

          // scroll: композиция уходит вглубь
          if (scene) {
            gsap.to(scene, {
              scale: 0.86,
              yPercent: 10,
              opacity: 0.25,
              ease: "none",
              scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: mobile ? true : 0.6 },
            });
          }
        }, root);

        let onMove: ((e: PointerEvent) => void) | null = null;
        let onLeave: (() => void) | null = null;
        if (fine && stage) {
          const movers = [ring, ...layers].filter(Boolean).map((el) => {
            const d = Number(el!.dataset.depth || 0.5);
            return { d, x: gsap.quickTo(el!, "x", { duration: 0.9, ease: "power3.out" }), y: gsap.quickTo(el!, "y", { duration: 0.9, ease: "power3.out" }) };
          });
          const sx = spec ? gsap.quickTo(spec, "left", { duration: 0.5, ease: "power3.out" }) : null;
          const sy = spec ? gsap.quickTo(spec, "top", { duration: 0.5, ease: "power3.out" }) : null;
          onMove = (e) => {
            const r = root.getBoundingClientRect();
            const nx = (e.clientX - r.left) / r.width - 0.5;
            const ny = (e.clientY - r.top) / r.height - 0.5;
            movers.forEach((m) => {
              m.x(nx * 28 * m.d);
              m.y(ny * 18 * m.d);
            });
            if (spec && sx && sy) {
              const s = stage.getBoundingClientRect();
              sx(e.clientX - s.left);
              sy(e.clientY - s.top);
              gsap.to(spec, { opacity: 1, duration: 0.4, overwrite: "auto" });
            }
          };
          onLeave = () => {
            movers.forEach((m) => {
              m.x(0);
              m.y(0);
            });
            if (spec) gsap.to(spec, { opacity: 0, duration: 0.6, overwrite: "auto" });
          };
          root.addEventListener("pointermove", onMove);
          root.addEventListener("pointerleave", onLeave);
        }

        cleanup = () => {
          if (onMove) root.removeEventListener("pointermove", onMove);
          if (onLeave) root.removeEventListener("pointerleave", onLeave);
          ctx.revert();
          reveal();
        };
      } catch {
        reveal();
      }
    })();

    return () => {
      disposed = true;
      cleanup();
    };
  }, []);

  return null;
}
