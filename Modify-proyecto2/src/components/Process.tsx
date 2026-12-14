import { MessagesSquare, PenTool, Code2, Rocket } from "lucide-react";
import { Reveal, Eyebrow } from "./Reveal";

const STEPS = [
  { n: "01", icon: MessagesSquare, t: "Nos cuentas tu proyecto", d: "Entendemos qué necesita tu empresa y qué quieres conseguir. Sin tecnicismos, con preguntas claras." },
  { n: "02", icon: PenTool, t: "Diseñamos la solución", d: "Analizamos las necesidades y planteamos la mejor alternativa: qué incluye, qué no, y por qué." },
  { n: "03", icon: Code2, t: "Desarrollamos e implementamos", d: "Creamos la solución y te mostramos su evolución. Ves avances reales, no promesas." },
  { n: "04", icon: Rocket, t: "Lanzamos y optimizamos", d: "Ponemos todo en funcionamiento y ofrecemos acompañamiento. Medimos y mejoramos." },
];

export default function Process() {
  return (
    <section id="proceso" className="relative overflow-hidden bg-[#111111] py-20 text-white md:py-28">
      <div className="bg-blueprint-light absolute inset-0 opacity-60" />
      <div className="pointer-events-none absolute -top-32 left-1/2 h-96 w-[700px] -translate-x-1/2 rounded-full bg-white/[.06] blur-[100px]" />
      <div className="relative mx-auto max-w-[1280px] px-5 md:px-8">
        <Reveal className="mx-auto max-w-[720px] text-center">
          <Eyebrow dark>Cómo trabajamos</Eyebrow>
          <h2 className="font-display mt-4 text-[32px] font-bold leading-[1.05] tracking-[-0.02em] md:text-[50px]">
            De la idea a la <span className="accent-dark">solución.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-[560px] text-[15.5px] leading-relaxed text-white/60">
            Un proceso simple, transparente y sin sorpresas. Sabrás qué pasa en cada momento y cuándo estará listo.
          </p>
        </Reveal>

        <div className="relative mt-12 grid gap-4 md:grid-cols-4">
          {/* connecting line desktop */}
          <div className="absolute left-[12%] right-[12%] top-[52px] hidden h-px bg-gradient-to-r from-transparent via-[#555555]/40 to-transparent md:block" />
          {STEPS.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.08}>
              <div className="group relative rounded-[24px] border border-white/10 bg-white/[.05] p-6 backdrop-blur transition-all duration-500 hover:border-[#555555]/50 hover:bg-white/[.08] md:min-h-[300px]">
                <div className="flex items-center justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white text-[#111111] transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3">
                    <s.icon className="h-5 w-5" />
                  </span>
                  <span className="font-display text-[42px] font-bold leading-none text-white/12">{s.n}</span>
                </div>
                <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#A1A1A6]">Paso {s.n}</p>
                <h3 className="font-display mt-1.5 text-[19px] font-bold leading-snug">{s.t}</h3>
                <p className="mt-2.5 text-[14px] leading-relaxed text-white/60">{s.d}</p>
                <span className="absolute bottom-5 right-6 text-[12px] font-bold text-white/25 transition-colors group-hover:text-[#A1A1A6]">
                  {i < 3 ? "———›" : "● listo"}
                </span>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15} className="mx-auto mt-10 flex max-w-[720px] flex-col items-center gap-4 rounded-[24px] border border-white/10 bg-white/[.05] px-6 py-6 text-center backdrop-blur md:flex-row md:text-left">
          <span className="relative flex h-3 w-3 shrink-0">
            <span className="animate-ping-soft absolute h-full w-full rounded-full bg-[#22C15E]" />
            <span className="relative h-3 w-3 rounded-full bg-[#22C15E]" />
          </span>
          <p className="flex-1 text-[14.5px] leading-relaxed text-white/75">
            <strong className="text-white">Plazos claros desde el día uno.</strong> Te decimos qué entregamos, cuándo y cuánto cuesta. Por escrito, antes de empezar.
          </p>
          <a href="#solicitar" className="shrink-0 rounded-full bg-white px-6 py-3 text-[14px] font-bold text-[#111111] transition hover:bg-[#333333] hover:text-white">
            Empezar paso 01 →
          </a>
        </Reveal>
      </div>
    </section>
  );
}
