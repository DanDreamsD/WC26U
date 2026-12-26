import type { CSSProperties } from "react";
import logo from "@/assets/marca/ceiise-blanco.webp";

/** Límites de cada pieza dentro del logo (1100 × 276 px): [izquierda, derecha]. */
const WIDTH = 1100;
const letters = [
  [249, 449],
  [449, 621],
  [621, 690],
  [690, 757],
  [757, 935],
  [935, 1100],
];

const piece = (left: number, right: number, top = "0%", bottom = "0%") =>
  `inset(${top} ${(1 - right / WIDTH) * 100}% ${bottom} ${(left / WIDTH) * 100}%)`;

/** Logo oficial que se compone solo: las letras de CEIISE, luego el zorro y el lema. */
export function LogoIntro({ alt }: { alt: string }) {
  return (
    <span className="logo-intro relative mx-auto block max-w-lg">
      <img
        src={logo}
        alt={alt}
        width={1100}
        height={276}
        fetchPriority="high"
        className="h-auto w-full opacity-0"
      />
      <span aria-hidden="true" className="intro-word">
        {letters.map(([left, right], i) => (
          <img
            key={left}
            src={logo}
            alt=""
            className="intro-letter"
            style={
              {
                "--i": i,
                clipPath: piece(left, right, "0%", "14%"),
                transformOrigin: `${((left + right) / 2 / WIDTH) * 100}% 84%`,
              } as CSSProperties
            }
          />
        ))}
      </span>
      <img
        src={logo}
        alt=""
        aria-hidden="true"
        className="intro-fox"
        style={{ clipPath: piece(0, 242) }}
      />
      <img
        src={logo}
        alt=""
        aria-hidden="true"
        className="intro-motto"
        style={{ clipPath: piece(242, WIDTH, "86%") }}
      />
      <span
        aria-hidden="true"
        className="logo-shine"
        style={{ "--logo": `url("${logo}")` } as CSSProperties}
      />
    </span>
  );
}
