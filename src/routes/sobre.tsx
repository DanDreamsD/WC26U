import { createFileRoute } from "@tanstack/react-router";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import iisefoto from "@/assets/iisefoto.jpg";

export const Route = createFileRoute("/sobre")({
  head: () => ({
    meta: [
      { title: "Sobre IISE UNSA — CEIISE" },
      {
        name: "description",
        content:
          "Conoce a IISE UNSA, el voluntariado estudiantil que organiza el Congreso Estudiantil de Ingeniería Industrial y de Sistemas.",
      },
      { property: "og:title", content: "Sobre IISE UNSA — CEIISE" },
      {
        property: "og:description",
        content: "El equipo detrás del Congreso Estudiantil IISE UNSA.",
      },
    ],
  }),
  component: AboutPage,
});

export function AboutPage() {
  const pageRef = useScrollReveal();

  return (
    <div ref={pageRef}>
      <section className="py-12">
        <div className="mx-auto max-w-5xl px-6 grid md:grid-cols-2 gap-6">
          <div className="reveal reveal-left fx-card glass-card rounded-2xl p-8">
            <h2 className="text-3xl leading-none mb-4">Organizado por IISE UNSA</h2>
            <p className="text-muted-foreground leading-relaxed">
              El Instituto de Ingenieros Industriales y de Sistemas de la Universidad Nacional de
              San Agustín de Arequipa <strong className="text-foreground">(IISE-UNSA) </strong>
              es un voluntariado estudiantil conformado por estudiantes de Ingeniería Industrial,
              orientado al fortalecimiento de sus conocimientos, competencias y habilidades
              profesionales.
            </p>
          </div>
          <div className="reveal reveal-wipe reveal-delay-2 fx-shine leaf-right overflow-hidden">
            <img
              src={iisefoto}
              alt="Equipo IISE"
              className="fx-parallax w-full h-full object-cover"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
