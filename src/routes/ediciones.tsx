import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  BookOpen,
  Calendar,
  Cpu,
  Leaf,
  Zap,
  Users,
  MapPin,
  Briefcase,
} from "lucide-react";
import auditorium from "@/assets/auditorium.jpg";
import speaker1 from "@/assets/speaker1.jpg";
import panel from "@/assets/panel.jpg";
import networking from "@/assets/networking.jpg";
import visita_almacenes from "@/assets/VISITA_ALMACEN.jpg";
import merch from "@/assets/MERCH.jpg";
import grupal from "@/assets/GRUPAL.jpg";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { GalleryGrid } from "@/components/sections/GalleryGrid";
import { currentEdition, recapHighlights } from "@/data/event";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { edition2026Photos, pastEditionPhotos } from "@/lib/assets";

export const Route = createFileRoute("/ediciones")({
  head: () => ({
    meta: [
      { title: "Ediciones — CEIISE" },
      {
        name: "description",
        content:
          "Revive CEIISE 2026 y recorre la trayectoria de las ediciones anteriores: memorias, estadísticas y galería.",
      },
      { property: "og:title", content: "Ediciones — CEIISE" },
      {
        property: "og:description",
        content: "Memorias, estadísticas y galería de las ediciones pasadas de CEIISE.",
      },
    ],
  }),
  component: PastPage,
});

const stats = [
  { value: 200, prefix: "+", label: "Asistentes" },
  { value: 12, label: "Empresas" },
  { value: 24, label: "Ponentes" },
  { value: 10, label: "Aliados institucionales" },
];

/* ─── Animated counter ──────────────────────────────── */
function AnimatedNumber({
  value,
  prefix = "",
  duration = 1400,
  isActive = false,
}: {
  value: number;
  prefix?: string;
  duration?: number;
  isActive?: boolean;
}) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!isActive) {
      setDisplayValue(0);
      return;
    }
    let frame = 0;
    let startTime: number | null = null;
    const step = (ts: number) => {
      if (startTime === null) startTime = ts;
      const progress = Math.min((ts - startTime) / duration, 1);
      setDisplayValue(Math.floor(value * (1 - Math.pow(1 - progress, 3))));
      if (progress < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [value, duration, isActive]);

  return <>{`${prefix}${displayValue}`}</>;
}

/* ─── Photo Carousel ────────────────────────────────── */
function GalleryCarousel({ photos }: { photos: string[] }) {
  const [current, setCurrent] = useState(0);
  const total = photos.length;
  const dragStartX = useRef<number | null>(null);

  const goTo = useCallback(
    (idx: number) => {
      if (!total) return;
      setCurrent(((idx % total) + total) % total);
    },
    [total],
  );

  useEffect(() => {
    if (!total) return;
    const id = setInterval(() => goTo(current + 1), 3500);
    return () => clearInterval(id);
  }, [current, goTo, total]);

  if (!total) return null;

  const onPointerDown = (e: React.PointerEvent) => {
    dragStartX.current = e.clientX;
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onPointerUp = (e: React.PointerEvent) => {
    if (dragStartX.current === null) return;
    const delta = e.clientX - dragStartX.current;
    if (Math.abs(delta) > 40) {
      if (delta < 0) {
        goTo(current + 1);
      } else {
        goTo(current - 1);
      }
    }
    dragStartX.current = null;
  };

  return (
    <div className="relative mx-auto w-full max-w-4xl select-none overflow-hidden">
      <div
        className="relative mx-auto aspect-[16/10] max-h-[60vh] w-full max-w-3xl cursor-grab overflow-hidden rounded-2xl active:cursor-grabbing"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
      >
        {photos.map((src, i) => (
          <div
            key={i}
            className="absolute inset-0"
            style={{
              transform: `translateX(${(i - current) * 100}%)`,
              opacity: i === current ? 1 : 0.35,
              transition: "transform 0.55s cubic-bezier(0.22,1,0.36,1), opacity 0.55s ease",
            }}
          >
            <img
              src={src}
              alt={`Foto ${i + 1}`}
              className="h-full w-full object-cover"
              loading="lazy"
            />
            {i === current && (
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
            )}
          </div>
        ))}

        <div className="absolute right-4 top-4 rounded-full bg-black/50 px-3 py-1 font-mono text-xs text-white backdrop-blur-sm">
          {current + 1} / {total}
        </div>

        <button
          onClick={() => goTo(current - 1)}
          className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/40 text-white backdrop-blur-sm transition-colors hover:bg-primary/60"
          aria-label="Anterior"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          onClick={() => goTo(current + 1)}
          className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/40 text-white backdrop-blur-sm transition-colors hover:bg-primary/60"
          aria-label="Siguiente"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      <div className="mt-4 flex justify-center gap-2">
        {photos.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === current ? "w-6 bg-primary" : "w-1.5 bg-foreground/20 hover:bg-foreground/40"
            }`}
            aria-label={`Foto ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

/* ─── Page ──────────────────────────────────────────── */
export function PastPage() {
  const pageRef = useScrollReveal();
  const [isStatsVisible, setIsStatsVisible] = useState(false);
  const statsSectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const node = statsSectionRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsStatsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={pageRef}>
      {/* HERO */}
      <section className="py-20">
        <div className="mx-auto max-w-4xl px-6">
          <SectionHeading
            eyebrow="Ediciones"
            title={
              <>
                Una <span className="gradient-text">trayectoria</span> que respalda
              </>
            }
            subtitle="Memorias, fotografías y datos de las ediciones que construyeron el CEIISE."
          />
        </div>
      </section>

      {/* Edición 2026 */}
      <section className="pb-16">
        <div className="mx-auto max-w-6xl px-6">
          <div className="glass-card rounded-3xl p-8 md:p-12">
            <div className="mb-10 grid items-center gap-8 lg:grid-cols-[1.1fr_1fr]">
              <div>
                <p className="mb-1 font-display text-lg font-black uppercase leading-none text-brand-bright md:text-2xl">
                  VI edición · {currentEdition.year}
                </p>
                <h2 className="mb-4 text-4xl md:text-5xl">
                  CEIISE <span className="gradient-text">{currentEdition.year}</span>
                </h2>
                <p className="mb-4 font-semibold uppercase">
                  {currentEdition.dates} · {currentEdition.location}
                </p>
                <p className="leading-relaxed text-muted-foreground">
                  Cinco días de conferencias, talleres, visitas técnicas y networking que reunieron
                  a estudiantes, profesionales y empresas en torno al liderazgo, la innovación y la
                  logística inteligente.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {recapHighlights.map((highlight) => (
                  <div
                    key={highlight.label}
                    className="rounded-2xl border border-border/60 bg-secondary/40 p-5 text-center"
                  >
                    <div className="mb-1 font-display text-3xl font-black gradient-text md:text-4xl">
                      {highlight.value}
                    </div>
                    <div className="text-[10px] uppercase tracking-wider text-muted-foreground md:text-xs">
                      {highlight.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <GalleryGrid photos={edition2026Photos} placeholderCount={6} />

            <p className="mt-6 text-center text-sm text-muted-foreground">
              Las fotografías de la edición se irán publicando próximamente.
            </p>
          </div>
        </div>
      </section>

      {/* Stats 2025 */}
      <section ref={statsSectionRef} className="py-12">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            eyebrow="Edición 2025"
            title={
              <>
                CEIISE en <span className="gradient-text">números</span>
              </>
            }
          />
          <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="glass-card rounded-2xl p-8 text-center">
                <div className="mb-2 font-display text-5xl font-black gradient-text md:text-6xl">
                  <AnimatedNumber
                    value={stat.value}
                    prefix={stat.prefix}
                    isActive={isStatsVisible}
                  />
                </div>
                <div className="text-sm uppercase tracking-wider text-muted-foreground">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Edición 2025 info */}
      <section className="py-16">
        <div className="mx-auto grid max-w-6xl items-stretch gap-10 px-6 lg:grid-cols-2">
          <div className="glass-card h-full overflow-hidden rounded-2xl p-0">
            <img
              src={auditorium}
              alt="Edición 2025"
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>
          <div>
            <h2 className="mb-4 text-4xl">
              Memorias <span className="gradient-text">2025</span>
            </h2>
            <p className="mb-6 leading-relaxed text-muted-foreground">
              Se desarrolló la{" "}
              <strong>V edición del Congreso Estudiantil IISE UNSA (CEIISE 2025)</strong> del{" "}
              <strong>4 al 8 de agosto</strong>, consolidándose como un espacio académico de
              encuentro entre estudiantes, profesionales y expertos nacionales e internacionales.
            </p>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {[
                { icon: Calendar, title: "Fechas", desc: "4 - 8 de agosto" },
                {
                  icon: Cpu,
                  title: "Inteligencia Artificial",
                  desc: "IA aplicada a la industria",
                },
                {
                  icon: Leaf,
                  title: "Sostenibilidad",
                  desc: "Ingeniería y desarrollo sostenible",
                },
                {
                  icon: Zap,
                  title: "Automatización",
                  desc: "Transformación digital y automatización",
                },
                {
                  icon: Users,
                  title: "Ponencias y Conversatorios",
                  desc: "Ponencias especializadas e interdisciplinarias",
                },
                {
                  icon: MapPin,
                  title: "Visitas Técnicas",
                  desc: "Visitas empresariales en Arequipa",
                },
                {
                  icon: Briefcase,
                  title: "Feria Laboral",
                  desc: "Feria de innovación y oportunidades profesionales",
                },
                {
                  icon: BookOpen,
                  title: "Talleres",
                  desc: "Talleres prácticos en herramientas tecnológicas",
                },
              ].map(({ icon: Icon, title, desc }) => (
                <div
                  key={title}
                  className="glass-card cursor-pointer rounded-2xl p-5 transition-transform hover:scale-105 glow"
                >
                  <div className="flex items-start gap-3">
                    <Icon className="mt-0.5 h-6 w-6 shrink-0 text-brand-bright" />
                    <div>
                      <div className="font-semibold">{title}</div>
                      <div className="text-sm text-muted-foreground">{desc}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Galería 2025 — Mosaico + Carrusel */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="Momentos que quedaron para siempre"
            title={
              <>
                Galería <span className="gradient-text">CEIISE 2025</span>
              </>
            }
          />

          <div
            className="mb-16 grid gap-3"
            style={{
              gridTemplateColumns: "repeat(4, 1fr)",
              gridTemplateRows: "220px 220px",
              gridTemplateAreas: `
                "hero  hero  sm1  sm2"
                "tall1 tall2 sm3  sm4"
              `,
            }}
          >
            {[
              { area: "hero", src: grupal, alt: "Foto grupal · CEIISE 2025" },
              { area: "tall1", src: speaker1, alt: "Ponente" },
              { area: "tall2", src: networking, alt: "Networking" },
              { area: "sm1", src: panel, alt: "Panel" },
              { area: "sm2", src: visita_almacenes, alt: "Visita técnica" },
              { area: "sm3", src: merch, alt: "Merch" },
              { area: "sm4", src: auditorium, alt: "Auditorio" },
            ].map(({ area, src, alt }) => (
              <div
                key={area}
                style={{ gridArea: area }}
                className={`group relative overflow-hidden ${area === "hero" || area === "sm2" || area === "tall2" ? "leaf-right" : "leaf-left"}`}
              >
                <img
                  src={src}
                  alt={alt}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              </div>
            ))}
          </div>

          <h3 className="mb-8 text-center text-2xl font-bold">
            Explora la <span className="gradient-text">galería completa</span>
          </h3>
          <GalleryCarousel photos={pastEditionPhotos} />
        </div>
      </section>
    </div>
  );
}
