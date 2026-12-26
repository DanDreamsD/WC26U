import type { ReactNode } from "react";
import ondas from "@/assets/marca/ondas.svg";

/** Líneas onduladas de la línea gráfica CEIISE. Decorativas. */
export function Waves({ side = "left" }: { side?: "left" | "right" }) {
  return (
    <img
      src={ondas}
      alt=""
      aria-hidden="true"
      className={`pointer-events-none absolute top-0 h-full w-auto max-w-none select-none ${
        side === "left" ? "left-0" : "right-0 -scale-x-100"
      }`}
    />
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
    <div className={`dark brand-panel relative overflow-hidden text-foreground ${className}`}>
      {children}
    </div>
  );
}
