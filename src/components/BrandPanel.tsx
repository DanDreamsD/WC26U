import type { ReactNode } from "react";

const LINES = 8;
const HEIGHT = 1000;

/** Una línea del haz. Va de -160 a 1160 para que sus extremos queden siempre fuera del panel. */
function wavePath(index: number) {
  const t = index / (LINES - 1);
  const points: [number, number][] = [];
  for (let y = -160; y <= HEIGHT + 160; y += 40) {
    const v = y / HEIGHT;
    const sweep = 1 / (1 + Math.exp(-6 * (v - 0.62)));
    const x =
      70 + 210 * sweep + 38 * Math.sin(v * 5.6 + t * 1.5) + t * 90 * Math.cos(v * 4.4 + 0.5) * 0.6;
    points.push([x, y]);
  }
  // Curvas cuadráticas por los puntos medios: trazo suave y sin cortes.
  let d = `M${points[0][0].toFixed(1)} ${points[0][1]}`;
  for (let i = 1; i < points.length - 1; i++) {
    const [x, y] = points[i];
    const [nx, ny] = points[i + 1];
    d += `Q${x.toFixed(1)} ${y} ${((x + nx) / 2).toFixed(1)} ${(y + ny) / 2}`;
  }
  return d;
}

const waves = Array.from({ length: LINES }, (_, i) => wavePath(i));

/** Haz de líneas onduladas de la línea gráfica CEIISE. Decorativo. */
export function Waves({ side = "left" }: { side?: "left" | "right" }) {
  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 400 ${HEIGHT}`}
      preserveAspectRatio="none"
      className={`pointer-events-none absolute inset-y-0 h-full w-[clamp(150px,24vw,340px)] overflow-visible ${
        side === "left" ? "left-0" : "right-0 -scale-x-100"
      }`}
    >
      <g className="waves-sway" fill="none">
        {waves.map((d, i) => (
          <path
            key={i}
            d={d}
            stroke={i % 2 ? "#b100df" : "#ffffff"}
            strokeOpacity={i % 2 ? 0.85 : 0.6}
            strokeWidth={1.4}
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </g>
    </svg>
  );
}

/** Panel violeta de marca. Fija los tokens oscuros en ambos temas. */
export function BrandPanel({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`dark fx-spot brand-panel relative overflow-hidden text-foreground ${className}`}
    >
      <div className="fx-spot-light" />
      {children}
    </div>
  );
}
