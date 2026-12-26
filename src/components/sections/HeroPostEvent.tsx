import type { CSSProperties } from "react";
import { ArrowRight } from "lucide-react";
import logo from "@/assets/marca/ceiise-blanco.webp";
import auditorio from "@/assets/marca/auditorio.webp";
import { BrandPanel, Waves } from "@/components/BrandPanel";
import { Sparks } from "@/components/fx/Sparks";
import { currentEdition } from "@/data/event";

export function HeroPostEvent({ ready }: { ready: boolean }) {
  return (
    <section>
      <BrandPanel className="grid lg:min-h-[calc(100svh-7rem)] lg:grid-cols-[1.1fr_1fr]">
        <div className="relative flex items-center px-6 py-16 md:px-12 lg:py-20">
          <div className="orb -left-40 -top-40" />
          <Waves />
          <Sparks />
          <div
            className={`hero-in ${ready ? "is-ready" : ""} relative mx-auto flex w-full max-w-xl flex-col items-center text-center`}
          >
            <p className="mb-3 font-display text-2xl uppercase md:text-3xl">
              <strong className="font-extrabold">VI</strong> edición
            </p>
            <h1 className="w-full">
              <span className="relative mx-auto block max-w-lg">
                <img
                  src={logo}
                  alt={`CEIISE ${currentEdition.year}: ${currentEdition.theme}`}
                  className="w-full"
                />
                <span
                  aria-hidden="true"
                  className="logo-shine"
                  style={{ "--logo": `url("${logo}")` } as CSSProperties}
                />
              </span>
              <span className="mt-8 block text-3xl leading-tight md:text-4xl">
                Una edición <span className="gradient-text">para recordar</span>
              </span>
            </h1>

            <p className="mt-6 w-full border-y-2 border-white py-3 text-base font-semibold uppercase md:text-lg">
              {currentEdition.dates}
            </p>
            <p className="mt-4 text-muted-foreground">
              {currentEdition.location}. Gracias por acompañarnos.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a
                href="#galeria"
                className="fx-shine fx-pulse inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-brand-deep [--shine:rgb(177_0_223/0.45)] transition-transform hover:scale-105"
              >
                Ver memorias {currentEdition.year} <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#proxima-edicion"
                className="fx-shine inline-flex items-center gap-2 rounded-full border-2 border-white/70 px-6 py-3 font-bold transition-colors hover:bg-white/10"
              >
                Próxima edición
              </a>
            </div>
          </div>
        </div>

        <div className="relative min-h-72 overflow-hidden border-t-8 border-brand-mid lg:border-l-[14px] lg:border-t-0">
          <img
            src={auditorio}
            alt="Auditorio con asistentes durante una edición de CEIISE"
            className="ken-burns absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-brand-deep/20" />
        </div>
      </BrandPanel>
    </section>
  );
}
