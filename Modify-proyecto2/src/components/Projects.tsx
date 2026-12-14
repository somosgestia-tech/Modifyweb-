import { ArrowRight } from "lucide-react";
import { Reveal, Eyebrow } from "./Reveal";
import { CasaBravaClimasurShowcase, NoraStudioShowcase } from "./WebShowcases";
import { HidrotecShowcase } from "./AppShowcases";
import { CustomPlatformShowcase } from "./SoftwareShowcases";

type Project = {
  name: string;
  sector: string;
  area: string;
  problem: string;
  solution: string;
  feats: string[];
  visual: React.ReactNode;
  label: string;
};

const PROJECTS: Project[] = [
  {
    name: "Casa Brava",
    sector: "Restaurante mediterráneo",
    area: "MODIFY WEB",
    problem: "Reservas por teléfono, carta desactualizada y clientes que no encontraban información online.",
    solution: "Web con reservas online, carta digital y avisos automáticos por WhatsApp.",
    feats: ["Reservas en 30 segundos", "Carta digital actualizable", "Confirmación automática"],
    visual: <CasaBravaClimasurShowcase />,
    label: "Maqueta ilustrativa: web de un restaurante mediterráneo con reservas, carta y contacto, en ordenador y móvil",
  },
  {
    name: "Nora Studio",
    sector: "Peluquería y estética",
    area: "MODIFY WEB",
    problem: "Citas gestionadas por mensajes sueltos y clientes que no volvían porque nadie les avisaba.",
    solution: "Web con reserva online, formulario de contacto y recordatorios automáticos.",
    feats: ["Reserva de citas online", "Recordatorios por WhatsApp", "Formulario y ubicación integrados"],
    visual: <NoraStudioShowcase />,
    label: "Maqueta ilustrativa: web de un salón de belleza con reservas, formulario, WhatsApp y ubicación, en ordenador y móvil",
  },
  {
    name: "Hidrotec",
    sector: "Instalaciones y mantenimiento",
    area: "MODIFY OPERATIONS",
    problem: "Partes de trabajo en papel, técnicos sin visibilidad de sus rutas y facturación manual.",
    solution: "Plataforma de operaciones con panel de oficina y app del técnico en ruta.",
    feats: ["Partes digitales con estados", "Mapa de técnicos en tiempo real", "Albaranes y facturación conectada"],
    visual: <HidrotecShowcase />,
    label: "Maqueta ilustrativa: software de gestión para una empresa de instalaciones, con panel de oficina y app del técnico",
  },
  {
    name: "Kroma",
    sector: "Fabricación a medida",
    area: "MODIFY CUSTOM",
    problem: "Un proceso de producción propio que ningún programa estándar cubría: pedidos, taller, stock y clientes desconectados.",
    solution: "Plataforma interna a medida con módulos conectados y vista de trabajador en móvil.",
    feats: ["Módulos sincronizados en tiempo real", "Portal de cliente con aprobación digital", "Control de fases por responsable"],
    visual: <CustomPlatformShowcase />,
    label: "Maqueta ilustrativa: plataforma de software a medida con módulos conectados, panel de administración y vista móvil de trabajador",
  },
];

function ProjectCard({ p, i }: { p: Project; i: number }) {
  return (
    <Reveal delay={(i % 2) * 0.08}>
      <article className="group flex h-full flex-col overflow-hidden rounded-[28px] border border-[#E5E5E5] bg-white card-lift">
        <div className="relative overflow-hidden bg-[#F5F5F7] p-6 md:p-8">
          <div className="bg-blueprint absolute inset-0 opacity-40" />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_62%_at_50%_44%,rgba(255,255,255,.9),rgba(255,255,255,0)_72%)]" />
          <div className="relative">{p.visual}</div>
        </div>
        <div className="flex flex-1 flex-col p-6 md:p-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[#111111] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-white">
              {p.area}
            </span>
            <span className="rounded-full border border-[#E5E5E5] bg-[#F5F5F7] px-3 py-1 text-[11px] font-semibold text-[#777777]">
              {p.sector}
            </span>
            <span className="rounded-full border border-dashed border-[#D2D2D7] px-3 py-1 text-[11px] font-semibold text-[#86868B]">
              Ejemplo conceptual
            </span>
          </div>
          <h3 className="font-display mt-4 text-[24px] font-bold tracking-tight text-[#111111]">{p.name}</h3>
          <div className="mt-4 space-y-3 text-[14px] leading-relaxed">
            <p className="text-[#777777]">
              <span className="font-bold text-[#111111]">Problema: </span>
              {p.problem}
            </p>
            <p className="text-[#777777]">
              <span className="font-bold text-[#111111]">Solución: </span>
              {p.solution}
            </p>
          </div>
          <ul className="mt-4 flex flex-wrap gap-2">
            {p.feats.map((f) => (
              <li key={f} className="rounded-full border border-[#E5E5E5] bg-[#F5F5F7] px-3 py-1.5 text-[12px] font-medium text-[#333333]">
                {f}
              </li>
            ))}
          </ul>
        </div>
      </article>
    </Reveal>
  );
}

export default function Projects() {
  return (
    <section id="proyectos" className="relative bg-white py-16 md:py-32">
      <div className="mx-auto max-w-[1280px] px-5 md:px-8">
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <Eyebrow>Proyectos</Eyebrow>
            <h2 className="font-display mt-4 max-w-[640px] text-[32px] font-bold leading-[1.05] tracking-[-0.02em] text-[#111111] md:text-[50px]">
              Así se ve una solución <span className="accent">Modify.</span>
            </h2>
          </div>
          <p className="max-w-[380px] text-[15px] leading-relaxed text-[#777777]">
            Ejemplos conceptuales de lo que desarrollamos para negocios reales. Cada uno nace de un problema concreto, no de una plantilla.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2 md:gap-8">
          {PROJECTS.map((p, i) => (
            <ProjectCard key={p.name} p={p} i={i} />
          ))}
        </div>

        <Reveal delay={0.1} className="mt-10 flex flex-col items-center justify-between gap-4 rounded-[24px] border border-[#E5E5E5] bg-[#F5F5F7] px-6 py-6 text-center sm:flex-row sm:text-left">
          <p className="max-w-[560px] text-[14.5px] leading-relaxed text-[#333333]">
            <span className="font-bold text-[#111111]">Ejemplos conceptuales con datos ficticios.</span> No corresponden a clientes reales. Tu proyecto se construye desde cero, a tu medida.
          </p>
          <a
            href="#contacto"
            className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-[#111111] px-6 py-3.5 text-[14px] font-bold text-white transition-all hover:bg-[#333333]"
          >
            Quiero un proyecto así
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
