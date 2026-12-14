import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  CalendarCheck,
  Check,
  Globe,
  LayoutDashboard,
  Smartphone,
  Workflow,
} from "lucide-react";
import { Reveal, Eyebrow } from "./Reveal";
import { AutomationMock } from "./Mockups";
import { CasaBravaClimasurShowcase } from "./WebShowcases";
import { NorteBoxShowcase } from "./AppShowcases";
import { SalesCrmShowcase } from "./SoftwareShowcases";

type Area = {
  id: string;
  n: string;
  badge: string;
  icon: any;
  title: string;
  tagline: string;
  desc: string;
  includes: string[];
  forWho: string;
  cta: string;
  reverse?: boolean;
};

const AREAS: Area[] = [
  {
    id: "web",
    n: "01",
    badge: "MODIFY WEB",
    icon: Globe,
    title: "Diseño y desarrollo web",
    tagline: "Tu negocio merece una presencia digital a su altura.",
    desc: "Soluciones web para empresas que quieren mejorar su presencia digital, captar clientes y automatizar el contacto.",
    includes: [
      "Páginas web corporativas",
      "Tiendas online",
      "Landing pages",
      "Webs profesionales",
      "Experiencias digitales personalizadas",
    ],
    forWho: "Para restaurantes, clínicas, comercios y profesionales que necesitan una web que trabaje por ellos.",
    cta: "Solicitar Modify Web",
  },
  {
    id: "operations",
    n: "02",
    badge: "MODIFY OPERATIONS",
    icon: LayoutDashboard,
    title: "Digitalización y optimización de procesos",
    tagline: "Menos tareas manuales. Más control sobre tu negocio.",
    desc: "Herramientas para organizar el día a día de tu empresa: tareas, intervenciones, clientes y proveedores, sin papeles ni hojas de cálculo.",
    includes: [
      "Sistemas de gestión",
      "Paneles de control",
      "Gestión de clientes",
      "Organización de operaciones",
      "Automatización de tareas",
      "Herramientas internas",
    ],
    forWho: "Para empresas de mantenimiento y servicios: fontanería, clima, electricidad, limpieza y multiservicios.",
    cta: "Solicitar Modify Operations",
    reverse: true,
  },
  {
    id: "custom",
    n: "03",
    badge: "MODIFY CUSTOM",
    icon: Smartphone,
    title: "Software y aplicaciones a medida",
    tagline: "Si tu negocio necesita una herramienta específica, podemos desarrollarla.",
    desc: "Desarrollo de aplicaciones, software e integraciones completamente adaptadas a las necesidades de cada empresa.",
    includes: [
      "Aplicaciones web",
      "Plataformas digitales",
      "Software empresarial",
      "Sistemas personalizados",
      "Integraciones entre herramientas",
      "Soluciones adaptadas a cada negocio",
    ],
    forWho: "Para empresas con procesos propios que ningún programa estándar resuelve bien.",
    cta: "Solicitar proyecto a medida",
  },
];

function AreaHead({ area }: { area: Area }) {
  return (
    <div>
      <div className="flex items-center gap-4">
        <span className="font-display text-outline text-[56px] font-bold leading-none md:text-[72px]">{area.n}</span>
        <span className="grid h-11 w-11 place-items-center rounded-2xl bg-[#111111] text-white shadow-lg">
          <area.icon className="h-5 w-5" />
        </span>
        <span className="text-[12px] font-bold uppercase tracking-[0.2em] text-[#111111]">{area.badge}</span>
      </div>
      <h3 className="font-display mt-4 text-[28px] font-bold leading-tight tracking-tight text-[#111111] md:text-[34px]">
        {area.title}
      </h3>
      <p className="accent mt-2 text-[17px] font-medium leading-snug">{area.tagline}</p>
      <p className="mt-3 max-w-[480px] text-[15.5px] leading-relaxed text-[#777777]">{area.desc}</p>
      <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
        {area.includes.map((p) => (
          <li key={p} className="flex items-start gap-2.5 text-[14px] font-medium text-[#111111]">
            <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#F5F5F7] text-[#111111]">
              <Check className="h-3 w-3" strokeWidth={3.5} />
            </span>
            {p}
          </li>
        ))}
      </ul>
      <p className="mt-4 rounded-2xl bg-[#F5F5F7] px-4 py-3 text-[13.5px] font-medium leading-relaxed text-[#111111]/85">
        <span className="font-bold">Ideal para: </span>
        {area.forWho}
      </p>
      <div className="mt-6 flex flex-wrap gap-2.5">
        <a
          href="#contacto"
          onClick={() =>
            window.dispatchEvent(new CustomEvent("modify-product", { detail: { id: area.id, badge: area.badge } }))
          }
          className="group/btn inline-flex items-center gap-2 rounded-full bg-[#111111] px-6 py-3.5 text-[14px] font-bold text-white transition-all hover:bg-[#333333]"
        >
          {area.cta}
          <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-0.5" />
        </a>
        <a
          href="#demos"
          className="inline-flex items-center rounded-full border border-[#D2D2D7] px-6 py-3.5 text-[14px] font-semibold text-[#111111] transition hover:border-[#111111]"
        >
          Ver demo
        </a>
      </div>
    </div>
  );
}

export default function Ecosystem() {
  return (
    <section id="soluciones" className="relative bg-white py-16 md:py-32">
      <div className="mx-auto max-w-[1280px] px-5 md:px-8">
        <Reveal>
          <Eyebrow>Ecosistema de soluciones</Eyebrow>
          <h2 className="font-display mt-4 max-w-[720px] text-[34px] font-bold leading-[1.05] tracking-[-0.02em] text-[#111111] md:text-[52px]">
            Un ecosistema de <span className="accent">soluciones digitales.</span>
          </h2>
          <p className="mt-4 max-w-[620px] text-[16px] leading-relaxed text-[#777777]">
            Cada área de Modify responde a una necesidad distinta. Elige tu punto de partida: todas se adaptan a tu sector y pueden crecer contigo.
          </p>
        </Reveal>

        {/* 01 — MODIFY WEB */}
        <div className="mt-14 grid items-center gap-10 border-t border-[#E5E5E5] pt-14 lg:grid-cols-2 lg:gap-14 [&>*]:min-w-0">
          <Reveal>
            <AreaHead area={AREAS[0]} />
          </Reveal>
          <Reveal delay={0.1} className="relative">
            <div className="relative">
              <CasaBravaClimasurShowcase />
              <span className="absolute bottom-[10%] right-0 z-30 hidden items-center gap-1.5 rounded-full bg-[#111111] px-4 py-2.5 text-[12px] font-bold text-white shadow-xl md:inline-flex animate-floaty">
                <span className="h-2 w-2 rounded-full bg-[#22C15E]" /> Web + reservas + avisos, todo unido
              </span>
            </div>
            <p className="mt-4 text-[11.5px] text-[#86868B]">Maquetas ilustrativas con datos ficticios.</p>
          </Reveal>
        </div>

        {/* 02 — MODIFY OPERATIONS */}
        <div className="mt-20 grid items-center gap-10 border-t border-[#E5E5E5] pt-14 lg:grid-cols-2 lg:gap-14 [&>*]:min-w-0">
          <Reveal className="order-2 lg:order-1 relative">
            <SalesCrmShowcase />
            <p className="mt-4 text-[11.5px] text-[#86868B]">Maqueta ilustrativa de panel de gestión con datos ficticios.</p>
          </Reveal>
          <Reveal delay={0.1} className="order-1 lg:order-2">
            <AreaHead area={AREAS[1]} />
          </Reveal>
        </div>

        {/* 03 — MODIFY CUSTOM */}
        <div className="mt-20 grid items-center gap-10 border-t border-[#E5E5E5] pt-14 lg:grid-cols-2 lg:gap-14 [&>*]:min-w-0">
          <Reveal>
            <AreaHead area={AREAS[2]} />
          </Reveal>
          <Reveal delay={0.1} className="relative">
            <NorteBoxShowcase />
            <p className="mt-4 text-[11.5px] text-[#86868B]">Maqueta ilustrativa de aplicación con datos ficticios.</p>
          </Reveal>
        </div>

        {/* 04 — MODIFY AI */}
        <div className="mt-20 overflow-hidden rounded-[32px] bg-[#111111] text-white">
          <div className="grid items-center gap-10 p-6 sm:p-8 md:p-12 [&>*]:min-w-0 lg:grid-cols-2 lg:gap-14 [&>*]:min-w-0 lg:p-16">
            <Reveal>
              <div className="flex items-center gap-4">
                <span className="font-display text-outline-white text-[56px] font-bold leading-none md:text-[72px]">04</span>
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-white text-[#111111]">
                  <Bot className="h-5 w-5" />
                </span>
                <span className="text-[12px] font-bold uppercase tracking-[0.2em] text-white">MODIFY AI</span>
              </div>
              <h3 className="font-display mt-4 text-[28px] font-bold leading-tight tracking-tight md:text-[34px]">
                Inteligencia artificial y automatización
              </h3>
              <p className="accent-dark mt-2 text-[17px] font-medium leading-snug">
                Utiliza la inteligencia artificial para trabajar de forma más inteligente.
              </p>
              <p className="mt-3 max-w-[480px] text-[15.5px] leading-relaxed text-white/65">
                Conectamos herramientas, automatizamos tareas e integramos inteligencia artificial para ahorrar tiempo y mejorar procesos. Sin cambiar tu forma de trabajar.
              </p>
              <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                {[
                  "Asistentes inteligentes",
                  "Automatización de procesos",
                  "Integración de inteligencia artificial",
                  "Flujos de trabajo inteligentes",
                  "Automatización de atención al cliente",
                  "Optimización de operaciones mediante IA",
                ].map((p) => (
                  <li key={p} className="flex items-start gap-2.5 text-[14px] font-medium">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-white text-[#111111]">
                      <Check className="h-3 w-3" strokeWidth={3.5} />
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
              <a
                href="#demos"
                className="group mt-7 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-[14.5px] font-bold text-[#111111] transition-all hover:bg-[#333333] hover:text-white"
              >
                Ver automatizaciones en acción
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </Reveal>
            <Reveal delay={0.12}>
              <AutomationMock />
              <div className="mt-4 grid gap-2.5 min-[520px]:grid-cols-3">
                {[
                  { icon: Workflow, t: "Sin código para ti", s: "Lo usas, no lo programas" },
                  { icon: CalendarCheck, t: "0 olvidos", s: "Avisos siempre a tiempo" },
                  { icon: Bot, t: "IA supervisada", s: "Tú siempre decides" },
                ].map((c) => (
                  <div key={c.t} className="grid grid-cols-[auto_1fr] items-center gap-x-3 rounded-2xl border border-white/10 bg-white/[.06] p-3.5 backdrop-blur min-[520px]:block">
                    <c.icon className="h-4 w-4 text-[#A1A1A6]" />
                    <p className="text-[12.5px] font-bold min-[520px]:mt-2">{c.t}</p>
                    <p className="col-start-2 text-[11px] text-white/55">{c.s}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
