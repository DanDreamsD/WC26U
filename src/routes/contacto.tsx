import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ChevronDown, Mail } from "lucide-react";
import { site } from "@/data/site";

export const Route = createFileRoute("/contacto")({
  head: () => ({
    meta: [
      { title: "Contacto — CEIISE" },
      {
        name: "description",
        content:
          "Resuelve tus dudas sobre CEIISE, las ediciones anteriores y la próxima edición. Contacta al equipo organizador de IISE UNSA.",
      },
      { property: "og:title", content: "Contacto — CEIISE" },
      {
        property: "og:description",
        content: "Preguntas frecuentes y canales de contacto del equipo organizador de CEIISE.",
      },
    ],
  }),
  component: ContactPage,
});

const faqs = [
  {
    q: "¿Quiénes pueden participar en el congreso?",
    a: "El congreso está dirigido a estudiantes universitarios, egresados, docentes, investigadores, profesionales y público en general interesado en ampliar sus conocimientos y desarrollar nuevas habilidades. No es necesario pertenecer a la Universidad Nacional de San Agustín para participar; el evento está abierto a todas las personas que deseen formar parte de esta experiencia académica y profesional.",
  },
  {
    q: "¿Cuándo será la próxima edición?",
    a: "Aún no hay una fecha confirmada. CEIISE 2027 se encuentra en etapa de planificación y muy pronto compartiremos las novedades a través de nuestros canales oficiales.",
  },
  {
    q: "¿Dónde puedo ver las fotografías de CEIISE 2026?",
    a: "Estamos recopilando el material fotográfico de la edición. Las imágenes se irán publicando progresivamente en la sección Ediciones de esta página web.",
  },
  {
    q: "¿Cómo puedo comunicarme con los organizadores?",
    a: `Para cualquier consulta puedes escribirnos a ${site.email}. Nuestro equipo estará dispuesto a brindar orientación y resolver cualquier duda de manera oportuna.`,
  },
];

export function ContactPage() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div>
      <section className="py-20">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <p className="mb-1 font-display text-xl font-black uppercase leading-none text-brand-bright md:text-3xl">
            Soporte
          </p>
          <h1 className="mb-6 text-4xl leading-none md:text-6xl">
            Ayuda y <span className="gradient-text">Contacto</span>
          </h1>
          <p className="text-lg text-muted-foreground">Estamos para resolver tus dudas.</p>
        </div>
      </section>

      <section className="pb-12">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="mb-6 text-3xl">Preguntas frecuentes</h2>
          <div className="space-y-3">
            {faqs.map((faq, index) => {
              const open = openIdx === index;
              return (
                <div key={faq.q} className="glass-card overflow-hidden rounded-2xl">
                  <button
                    onClick={() => setOpenIdx(open ? null : index)}
                    className="flex w-full items-center justify-between p-5 text-left"
                  >
                    <span className="font-medium">{faq.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`}
                    />
                  </button>
                  {open && <div className="px-5 pb-5 text-sm text-muted-foreground">{faq.a}</div>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="mx-auto max-w-3xl px-6">
          <div className="glass-card flex flex-col items-center gap-3 rounded-2xl p-8 text-center">
            <Mail className="h-8 w-8 text-brand-bright" />
            <h2 className="text-2xl">Escríbenos</h2>
            <a
              href={`mailto:${site.email}`}
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              {site.email}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
