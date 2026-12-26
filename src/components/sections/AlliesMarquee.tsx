import { alianzas, empresas, type LogoAsset } from "@/lib/assets";
import { SectionHeading } from "./SectionHeading";

/** Fondo propio de los logos que no se leen sobre blanco. El resto usa tarjeta blanca. */
const fondos: Record<string, string> = {
  ASME: "#3c0465",
  mayugo: "#3c0465",
  IDEA: "#002cc9",
  "CEIS UNSA": "#121e2a",
  FLIT: "linear-gradient(135deg, #fa3930, #dd0858 50%, #a701bb)",
};

function LogoRow({
  logos,
  repeat,
  reverse = false,
}: {
  logos: LogoAsset[];
  repeat: number;
  reverse?: boolean;
}) {
  // Dos mitades idénticas: al avanzar una mitad exacta, el ciclo no se nota.
  const half = Array.from({ length: repeat }, () => logos).flat();

  return (
    <div className="overflow-hidden py-3 [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)] motion-reduce:overflow-x-auto">
      <div className={`logo-track flex w-max ${reverse ? "[animation-direction:reverse]" : ""}`}>
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy > 0} className="flex shrink-0 gap-5 pr-5">
            {half.map((logo, index) => {
              const duplicate = copy > 0 || index >= logos.length;
              return (
                <li
                  key={`${logo.name}-${index}`}
                  aria-hidden={duplicate}
                  className="logo-card fx-shine h-[106px] w-48 shrink-0 rounded-2xl [--shine:rgb(212_92_255/0.35)] md:h-[132px] md:w-60"
                  style={{ background: fondos[logo.name] ?? "#ffffff" }}
                >
                  <img
                    src={logo.logo}
                    alt={duplicate ? "" : logo.name}
                    width={480}
                    height={264}
                    loading="lazy"
                    className="h-full w-full object-contain"
                  />
                </li>
              );
            })}
          </ul>
        ))}
      </div>
    </div>
  );
}

export function AlliesMarquee() {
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
      <LogoRow logos={alianzas} repeat={2} />
      <LogoRow logos={empresas} repeat={3} reverse />
    </section>
  );
}
