import type { ReactNode } from "react";

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  className = "",
}: SectionHeadingProps) {
  return (
    <div
      className={`reveal mb-12 ${
        align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"
      } ${className}`}
    >
      {eyebrow && (
        <p className="mb-1 font-display text-lg font-black uppercase leading-none text-brand-bright md:text-2xl">
          {eyebrow}
        </p>
      )}
      <h2 className="mb-4 text-4xl leading-none md:text-6xl">{title}</h2>
      {subtitle && (
        <p className="text-base leading-relaxed text-muted-foreground md:text-lg">{subtitle}</p>
      )}
    </div>
  );
}
