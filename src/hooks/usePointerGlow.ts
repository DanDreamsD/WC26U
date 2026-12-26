import { useEffect } from "react";

/** Resplandor que sigue al cursor (.fx-card, .fx-spot) e inclinación 3D (.fx-tilt). */
export function usePointerGlow() {
  useEffect(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let tilted: HTMLElement | null = null;

    const onMove = (event: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const target = event.target instanceof Element ? event.target : null;
        for (const selector of [".fx-card", ".fx-spot"]) {
          const el = target?.closest<HTMLElement>(selector);
          if (!el) continue;
          const rect = el.getBoundingClientRect();
          el.style.setProperty("--mx", `${event.clientX - rect.left}px`);
          el.style.setProperty("--my", `${event.clientY - rect.top}px`);
        }

        const card = target?.closest<HTMLElement>(".fx-tilt") ?? null;
        if (tilted && tilted !== card) tilted.style.transform = "";
        tilted = card;
        if (card) {
          const rect = card.getBoundingClientRect();
          const x = (event.clientX - rect.left) / rect.width - 0.5;
          const y = (event.clientY - rect.top) / rect.height - 0.5;
          card.style.transform = `perspective(800px) rotateX(${-y * 9}deg) rotateY(${x * 9}deg)`;
        }
      });
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("pointermove", onMove);
    };
  }, []);
}
