import { Quote } from "lucide-react";
import auditorium from "@/assets/auditorium.jpg";
import { SectionHeading } from "./SectionHeading";

const testimonios = [
  {
    name: "Melany Cruz",
    role: "Estudiante participante del IV CEIISE (2024)",
    text: "Participar en el IV CEIISE fue una experiencia que superó mis expectativas. Las ponencias me permitieron conocer herramientas y tendencias que actualmente se aplican en la industria, mientras que los espacios de interacción me ayudaron a conectar con estudiantes que compartían los mismos intereses profesionales, así como con profesionales activos en la industria, con amplia experiencia. Sin duda, este congreso reforzó mi motivación por seguir aprendiendo y preparándome para los retos de la Ingeniería Industrial.",
  },
  {
    name: "Abigail Medina",
    role: "Participante del V CEIISE (2025)",
    text: "El V CEIISE representó una gran oportunidad de crecimiento personal y académico. Escuchar las experiencias de profesionales destacados me permitió ampliar mi perspectiva sobre las diferentes áreas de desarrollo de la carrera. Además, el permitirme ser parte de las visitas técnicas a empresas importantes de la ciudad, tuve la oportunidad de ir a Plastisur y conocer de cerca cómo funciona una empresa realmente, hizo que esta actividad fuera muy enriquecedora. Recomiendo totalmente vivir esta experiencia a todos los estudiantes.",
  },
  {
    name: "Flor Mamani",
    role: "Participante de las ediciones IV (2024) y V (2025)",
    text: "He tenido la oportunidad de asistir a más de una edición del CEIISE y puedo afirmar que cada año el congreso eleva su nivel. No solo brinda conocimientos técnicos, sino que también inspira a los estudiantes a desarrollar habilidades de liderazgo, trabajo en equipo y visión profesional. Es un evento que deja huella, ya que está constantemente actualizando sus ejes temáticos y contribuye significativamente a nuestra formación integral, y espero con ansias poder participar de esta nueva edición, de las visitas técnicas, y del crédito extracurricular.",
  },
];

const delays = ["reveal-delay-1", "reveal-delay-2", "reveal-delay-3"] as const;

export function Testimonials() {
  return (
    <section className="relative py-24">
      <div className="absolute inset-0 -z-10 overflow-hidden opacity-30">
        <img
          src={auditorium}
          alt=""
          className="fx-parallax h-full w-full object-cover"
          width={1280}
          height={800}
          loading="lazy"
        />
        <div className="absolute inset-0 bg-background/80" />
      </div>

      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Nuestra trayectoria"
          title={
            <>
              Lo que dicen de <span className="gradient-text">nuestras ediciones</span>
            </>
          }
        />

        <div className="grid gap-5 md:grid-cols-3">
          {testimonios.map((testimonio, index) => (
            <figure
              key={testimonio.name}
              className={`reveal ${["reveal-left", "", "reveal-right"][index]} ${delays[index]} fx-card glass-card rounded-2xl p-6`}
            >
              <Quote className="fx-float mb-4 h-8 w-8 text-brand-bright" />
              <blockquote className="mb-6 text-foreground/90">"{testimonio.text}"</blockquote>
              <figcaption>
                <div className="font-semibold">{testimonio.name}</div>
                <div className="text-sm text-muted-foreground">{testimonio.role}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
