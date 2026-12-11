"use client";

import { useEffect, type RefObject } from "react";

// Parallasse leggero senza librerie: muove solo transform (e opacity se
// richiesto) dentro requestAnimationFrame, e lavora solo mentre la sezione
// e' visibile. Si spegne da solo su telefono/tablet (schermo stretto o
// touch) e con "riduci movimento" attivo nel sistema operativo.

export type ParallaxLayer = {
  ref: RefObject<HTMLElement | null>;
  /** px di spostamento per ogni px di scorrimento (0.2 = lento, negativo = verso l'alto) */
  speed: number;
  /** sfuma il livello mentre la sezione esce in alto (solo per l'apertura) */
  fadeOut?: boolean;
};

const DISABLE_QUERY =
  "(prefers-reduced-motion: reduce), (max-width: 767px), (pointer: coarse)";

export function useParallax(
  sectionRef: RefObject<HTMLElement | null>,
  layers: ParallaxLayer[]
) {
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const targets = layers
      .map((layer) => ({ el: layer.ref.current, speed: layer.speed, fadeOut: layer.fadeOut }))
      .filter((t): t is { el: HTMLElement; speed: number; fadeOut: boolean | undefined } => t.el !== null);

    const mq = window.matchMedia(DISABLE_QUERY);
    let frame = 0;
    let visible = false;

    const reset = () => {
      for (const { el } of targets) {
        el.style.removeProperty("transform");
        el.style.removeProperty("opacity");
        el.style.removeProperty("will-change");
      }
    };

    const update = () => {
      frame = 0;
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 quando il centro della sezione coincide con il centro dello schermo
      const offset = rect.top + rect.height / 2 - vh / 2;
      const scrolledOut = Math.max(0, -rect.top) / rect.height;

      for (const { el, speed, fadeOut } of targets) {
        el.style.setProperty("transform", `translate3d(0, ${(-offset * speed).toFixed(1)}px, 0)`);
        if (fadeOut) {
          el.style.setProperty("opacity", Math.max(0, 1 - scrolledOut * 1.4).toFixed(3));
        }
      }
    };

    const onScroll = () => {
      if (!visible || mq.matches || frame) return;
      frame = requestAnimationFrame(update);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) onScroll();
      },
      { rootMargin: "100px 0px" }
    );

    const apply = () => {
      if (mq.matches) {
        reset();
      } else {
        for (const { el } of targets) el.style.setProperty("will-change", "transform");
        onScroll();
      }
    };

    observer.observe(section);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    mq.addEventListener("change", apply);
    apply();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      mq.removeEventListener("change", apply);
      if (frame) cancelAnimationFrame(frame);
      reset();
    };
    // I livelli sono definiti una volta sola dal componente.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
