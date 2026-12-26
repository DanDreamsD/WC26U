import { recapHighlights } from "@/data/event";
import { CountUp } from "@/components/fx/CountUp";
import { SectionHeading } from "./SectionHeading";

const delays = [
  "reveal-delay-1",
  "reveal-delay-2",
  "reveal-delay-3",
  "reveal-delay-4",
  "reveal-delay-4",
] as const;

export function RecapStats() {
  return (
    <section className="py-16">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Balance de la edición"
          title={
            <>
              Así se vivió <span className="gradient-text">CEIISE 2026</span>
            </>
          }
          subtitle="Un encuentro dedicado al liderazgo, la innovación y la logística inteligente."
        />

        <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
          {recapHighlights.map((highlight, index) => (
            <div
              key={highlight.label}
              className={`reveal reveal-zoom ${delays[index]} ${index === 0 ? "col-span-2 md:col-span-1" : ""} fx-card fx-tilt glass-card rounded-2xl p-6 text-center`}
            >
              <div className="mb-2 font-display text-4xl font-black gradient-text md:text-5xl">
                <CountUp value={highlight.value} />
              </div>
              <div className="text-xs uppercase tracking-wider text-muted-foreground">
                {highlight.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
