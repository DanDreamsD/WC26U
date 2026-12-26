import { ArrowRight } from "lucide-react";
import { BrandPanel } from "@/components/BrandPanel";
import { site } from "@/data/site";

export function ContactCTA() {
  return (
    <section className="py-20">
      <div className="reveal reveal-zoom mx-auto max-w-5xl px-6">
        <BrandPanel className="rounded-3xl p-10 md:p-14">
          <div className="orb -right-40 -top-60" />
          <div className="relative flex flex-col items-start gap-8 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="mb-3 text-3xl leading-none md:text-4xl">
                ¿Tienes alguna <span className="gradient-text">consulta?</span>
              </h2>
              <p className="text-lg">Escríbenos y con gusto te responderemos.</p>
            </div>
            <a
              href={`mailto:${site.email}`}
              className="fx-shine fx-pulse [--shine:rgb(177_0_223/0.45)] inline-flex max-w-full items-center gap-2 rounded-full bg-white px-6 py-4 text-sm md:shrink-0 font-bold text-brand-deep transition-transform hover:scale-105 sm:text-base"
            >
              <span className="break-all">{site.email}</span>
              <ArrowRight className="h-5 w-5 shrink-0" />
            </a>
          </div>
        </BrandPanel>
      </div>
    </section>
  );
}
