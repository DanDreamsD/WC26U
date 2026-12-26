import { BrandPanel, Waves } from "@/components/BrandPanel";
import { LightTrails } from "@/components/fx/LightTrails";
import { Sparks } from "@/components/fx/Sparks";
import { nextEdition } from "@/data/event";

export function NextEditionTeaser() {
  return (
    <section id="proxima-edicion" className="scroll-mt-28 py-20">
      <BrandPanel className="fx-grow">
        <div className="orb -left-32 -top-48" />
        <div className="orb -bottom-60 -right-32 [animation-delay:-5s]" />
        <LightTrails />
        <Sparks density={1.3} />
        <div className="reveal reveal-zoom relative mx-auto max-w-4xl px-6 py-24 text-center md:py-32">
          <p className="font-display text-2xl font-black uppercase leading-none text-brand-bright md:text-4xl">
            Próximamente
          </p>
          <h2 className="neon mb-6 text-5xl leading-none md:text-8xl">{nextEdition.name}</h2>
          <p className="mx-auto max-w-2xl text-lg md:text-xl">{nextEdition.message}</p>
        </div>
      </BrandPanel>
    </section>
  );
}
