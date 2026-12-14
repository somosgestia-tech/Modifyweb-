import { ArrowRight } from "lucide-react";
import { Reveal, Eyebrow } from "./Reveal";

const STEPS = [
  {
    n: "01",
    t: "Analizamos",
    d: "Cómo funciona tu empresa hoy: sus procesos, sus herramientas y su forma de trabajar.",
  },
  {
    n: "02",
    t: "Identificamos",
    d: "Los problemas que frenan tu crecimiento y las oportunidades que la tecnología puede abrir.",
  },
  {
    n: "03",
    t: "Diseñamos",
    d: "La solución adecuada para tu negocio, sin plantillas ni atajos.",
  },
  {
    n: "04",
    t: "Desarrollamos",
    d: "Herramientas digitales construidas a medida, con avances visibles durante el proceso.",
  },
  {
    n: "05",
    t: "Optimizamos",
    d: "Medimos, mejoramos y acompañamos la solución para que siga creciendo contigo.",
  },
];

export default function Philosophy() {
  return (
    <section id="filosofia" className="relative bg-white py-16 md:py-32">
      <div className="mx-auto max-w-[1280px] px-5 md:px-8">
        <div className="grid gap-12 lg:grid-cols-[.9fr_1.1fr] lg:gap-20">
          {/* Editorial intro — sticky on desktop */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <Eyebrow>Filosofía Modify</Eyebrow>
              <h2 className="font-display mt-4 text-[32px] font-bold leading-[1.05] tracking-[-0.02em] text-[#111111] md:text-[48px]">
                No hacemos tecnología por hacer <span className="accent">tecnología.</span>
              </h2>
              <p className="mt-5 max-w-[520px] text-[16px] leading-relaxed text-[#777777]">
                Cada proyecto empieza entendiendo el negocio. Antes de escribir una línea de código, analizamos cómo funciona tu empresa, dónde pierde tiempo y qué necesita para crecer.
              </p>
              <p className="mt-4 max-w-[520px] text-[16px] leading-relaxed text-[#777777]">
                La tecnología viene después: como respuesta a un problema real, no como un fin en sí misma.
              </p>
              <a
                href="#proceso"
                className="group mt-7 inline-flex items-center gap-2 text-[14.5px] font-bold text-[#111111]"
              >
                Conoce nuestra metodología
                <span className="grid h-8 w-8 place-items-center rounded-full bg-[#111111] text-white transition-transform group-hover:translate-x-1">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </a>
            </Reveal>
          </div>

          {/* Numbered editorial list */}
          <div>
            {STEPS.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.05}>
                <div className="group flex items-start gap-4 border-t border-[#E5E5E5] py-7 transition-colors duration-300 hover:bg-[#F5F5F7] md:gap-10 md:px-4">
                  <span className="font-display text-outline w-[52px] shrink-0 text-[36px] font-bold leading-none tabular-nums md:w-[72px] md:text-[52px]">
                    {s.n}
                  </span>
                  <div className="pt-1">
                    <h3 className="font-display text-[20px] font-bold tracking-tight text-[#111111] md:text-[24px]">
                      {s.t}
                    </h3>
                    <p className="mt-1.5 max-w-[480px] text-[15px] leading-relaxed text-[#777777]">
                      {s.d}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
            <div className="border-t border-[#E5E5E5]" />
          </div>
        </div>
      </div>
    </section>
  );
}
