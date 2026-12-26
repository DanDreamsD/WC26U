import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { LoadingScreen } from "@/components/LoadingScreen";
import { HeroPostEvent } from "@/components/sections/HeroPostEvent";
import { RecapStats } from "@/components/sections/RecapStats";
import { GalleryGrid } from "@/components/sections/GalleryGrid";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { NextEditionTeaser } from "@/components/sections/NextEditionTeaser";
import { Testimonials } from "@/components/sections/Testimonials";
import { AlliesMarquee } from "@/components/sections/AlliesMarquee";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { edition2026Photos } from "@/lib/assets";
import { currentEdition } from "@/data/event";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CEIISE 2026 — Memorias y resultados" },
      {
        name: "description",
        content:
          "Revive el CEIISE 2026: conferencias, talleres, visitas técnicas y networking. Conoce los resultados de la edición y las novedades de CEIISE 2027.",
      },
      { property: "og:title", content: "CEIISE 2026 — Memorias y resultados" },
      {
        property: "og:description",
        content:
          "Gracias por vivir CEIISE 2026. Revive los mejores momentos y prepárate para la próxima edición.",
      },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const [loaded, setLoaded] = useState(false);
  const pageRef = useScrollReveal();

  return (
    <div className="relative" ref={pageRef}>
      {!loaded && <LoadingScreen onDone={() => setLoaded(true)} />}

      <HeroPostEvent ready={loaded} />
      <RecapStats />

      <section id="galeria" className="scroll-mt-24 py-16">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="Galería"
            title={
              <>
                Momentos de <span className="gradient-text">CEIISE {currentEdition.year}</span>
              </>
            }
            subtitle="Estamos recopilando las mejores fotografías de la edición. Muy pronto estarán disponibles aquí."
          />

          <GalleryGrid photos={edition2026Photos} placeholderCount={6} />

          <div className="mt-10 text-center">
            <a
              href="/ediciones"
              className="fx-shine inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 transition-colors hover:bg-secondary"
            >
              Explorar ediciones anteriores
            </a>
          </div>
        </div>
      </section>

      <NextEditionTeaser />
      <Testimonials />
      <AlliesMarquee />
      <ContactCTA />
    </div>
  );
}
