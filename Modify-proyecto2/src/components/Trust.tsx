import { HeartHandshake, Lightbulb, MessagesSquare, Puzzle, Compass } from "lucide-react";
import { Reveal, Eyebrow } from "./Reveal";

const ITEMS = [
  { icon: Puzzle, t: "Soluciones adaptadas a cada negocio", d: "Nada de plantillas rígidas. Escuchamos cómo trabajas y construimos alrededor de eso." },
  { icon: Lightbulb, t: "Tecnología aplicada a problemas reales", d: "Solo usamos tecnología que te ahorra tiempo o te trae clientes. Sin modas innecesarias." },
  { icon: MessagesSquare, t: "Comunicación directa", d: "Hablas con quien desarrolla tu proyecto. Respuestas claras y avances visibles." },
  { icon: HeartHandshake, t: "Desarrollo personalizado", d: "Diseño, textos y funciones pensados para tu sector y tus clientes." },
  { icon: Compass, t: "Acompañamiento durante el proceso", d: "Te guiamos antes, durante y después del lanzamiento. No desaparecemos al entregar." },
];

export default function Trust() {
  return (
    <section className="bg-white py-16 md:py-28">
      <div className="mx-auto max-w-[1280px] px-5 md:px-8">
        <div className="grid gap-10 lg:grid-cols-[.9fr_1.1fr] lg:gap-16">
          <Reveal>
            <Eyebrow>Por qué Modify</Eyebrow>
            <h2 className="font-display mt-4 text-[30px] font-bold leading-[1.08] tracking-[-0.02em] text-[#111111] md:text-[44px]">
              No necesitas más herramientas. Necesitas las herramientas <span className="accent">adecuadas.</span>
            </h2>
            <p className="mt-4 text-[15.5px] leading-relaxed text-[#777777]">
              Analizamos antes de desarrollar y adaptamos la tecnología al negocio, no al revés. Combinamos desarrollo, automatización e inteligencia artificial para mejorar el funcionamiento real de tu empresa.
            </p>
            <div className="mt-7 rounded-[24px] bg-[#111111] p-7 text-white">
              <p className="text-[22px] font-medium leading-snug tracking-[-0.01em]">“Sin plantillas genéricas. Sin tecnicismos. Sin desaparecer después de entregar.”</p>
              <p className="mt-4 text-[12px] font-bold uppercase tracking-[0.2em] text-white/50">Nuestro compromiso</p>
              <a href="#contacto" className="mt-5 inline-flex rounded-full bg-white px-6 py-3 text-[14px] font-bold text-[#111111] transition hover:bg-[#333333] hover:text-white">
                Hablar con Modify →
              </a>
            </div>
          </Reveal>
          <div className="grid gap-3 sm:grid-cols-2">
            {ITEMS.map((it, i) => (
              <Reveal key={it.t} delay={i * 0.06} className={i === 0 ? "sm:col-span-2" : ""}>
                <div className={`group h-full rounded-[22px] border border-[#E5E5E5] p-6 transition-all duration-500 hover:border-[#D2D2D7] hover:shadow-[0_20px_50px_-24px_rgba(17,17,17,.18)] ${i === 0 ? "bg-[#F5F5F7]" : "bg-white hover:bg-[#F5F5F7]"}`}>
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-[#111111] text-white transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6">
                    <it.icon className="h-5 w-5" />
                  </span>
                  <h3 className="font-display mt-4 text-[17px] font-bold leading-snug text-[#111111]">{it.t}</h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#777777]">{it.d}</p>
                </div>
              </Reveal>
            ))}
            <Reveal delay={0.3} className="sm:col-span-2">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 rounded-[22px] border border-dashed border-[#D2D2D7] px-6 py-4 text-[13px] font-medium text-[#777777]">
                <span>✓ Presupuesto claro por escrito</span>
                <span>✓ Diseño a medida, no plantillas</span>
                <span>✓ Soporte tras el lanzamiento</span>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
