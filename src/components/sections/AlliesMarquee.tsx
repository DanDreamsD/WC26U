import { alianzas } from "@/lib/assets";
import { SectionHeading } from "./SectionHeading";

/** Logos blancos que necesitan fondo oscuro para leerse. */
const logosClaros = new Set(["ASME"]);

export function AlliesMarquee() {
  if (!alianzas.length) return null;

  return (
    <section className="overflow-hidden py-16">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Gracias a ellos"
          title={
            <>
              Aliados que hicieron posible <span className="gradient-text">CEIISE 2026</span>
            </>
          }
        />
      </div>

      <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
        <div className="flex animate-slide-left gap-8 py-8">
          {[...alianzas, ...alianzas].map((alianza, index) => (
            <div
              key={`${alianza.name}-${index}`}
              className="alliance-item flex min-w-max flex-shrink-0 items-center gap-3 px-4"
            >
              <div
                className={`flex h-16 w-28 shrink-0 items-center justify-center rounded-lg border border-border px-3 py-2 ${logosClaros.has(alianza.name) ? "bg-[#3c0465]" : "bg-white"}`}
              >
                <img
                  src={alianza.logo}
                  alt={alianza.name}
                  className="max-h-10 w-auto object-contain"
                />
              </div>
              <span className="alliance-text font-display text-sm font-semibold uppercase tracking-[0.25em] text-foreground/80">
                {alianza.name.toUpperCase()}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
