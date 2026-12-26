import { useEffect, useRef } from "react";

/** Partículas luminosas que ascienden y se apartan del cursor. Se pausan fuera de pantalla. */
export function Sparks({ density = 1 }: { density?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const host = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !host || !ctx) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const colors = ["#ffffff", "#d45cff", "#b100df"];
    // Halo pintado una sola vez por color: mucho más barato que shadowBlur en cada cuadro.
    const sprites = colors.map((color) => {
      const sprite = document.createElement("canvas");
      sprite.width = sprite.height = 32;
      const c = sprite.getContext("2d")!;
      const g = c.createRadialGradient(16, 16, 0, 16, 16, 16);
      g.addColorStop(0, "#ffffff");
      g.addColorStop(0.18, color);
      g.addColorStop(1, `${color}00`);
      c.fillStyle = g;
      c.fillRect(0, 0, 32, 32);
      return sprite;
    });

    let width = 0;
    let height = 0;
    let frame = 0;
    let last = 0;
    const mouse = { x: -999, y: -999 };
    type Spark = { x: number; y: number; r: number; v: number; phase: number; sprite: number };
    let sparks: Spark[] = [];

    const resize = () => {
      const ratio = Math.min(devicePixelRatio, 1.5);
      width = host.clientWidth;
      height = host.clientHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      const count = Math.min(70, Math.round(((width * height) / 14000) * density));
      sparks = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 2 + Math.random() * 6,
        v: 8 + Math.random() * 22,
        phase: Math.random() * 6.28,
        sprite: Math.floor(Math.random() * sprites.length),
      }));
    };

    const draw = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      ctx.clearRect(0, 0, width, height);
      for (const s of sparks) {
        s.y -= s.v * dt;
        s.x += Math.sin(now / 1800 + s.phase) * 10 * dt;
        const dx = s.x - mouse.x;
        const dy = s.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 120 && dist > 0) {
          s.x += (dx / dist) * (120 - dist) * 2 * dt;
          s.y += (dy / dist) * (120 - dist) * 2 * dt;
        }
        if (s.y < -10) {
          s.y = height + 10;
          s.x = Math.random() * width;
        }
        ctx.globalAlpha = 0.35 + 0.45 * Math.sin(now / 700 + s.phase) ** 2;
        ctx.drawImage(sprites[s.sprite], s.x - s.r, s.y - s.r, s.r * 2, s.r * 2);
      }
      frame = requestAnimationFrame(draw);
    };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    const onLeave = () => {
      mouse.x = mouse.y = -999;
    };

    const resizer = new ResizeObserver(resize);
    const viewer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) {
        last = performance.now();
        frame = requestAnimationFrame(draw);
      }
    });
    resizer.observe(host);
    viewer.observe(canvas);
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      resizer.disconnect();
      viewer.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
    };
  }, [density]);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
