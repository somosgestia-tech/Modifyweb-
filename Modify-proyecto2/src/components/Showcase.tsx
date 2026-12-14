import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LayoutDashboard, CalendarCheck, Users, AlertTriangle, Smartphone, Workflow, Check } from "lucide-react";
import { Reveal, Eyebrow } from "./Reveal";
import { DashboardMock, BookingMock, CrmMock, IncidentsMock, PhoneFrame, AppMobileMock, AutomationMock, BrowserFrame } from "./Mockups";

const TABS = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
    title: "Tu negocio, de un vistazo",
    desc: "Ingresos, reservas y tareas pendientes cada mañana, sin abrir cinco programas distintos.",
    points: ["KPIs y gráficos automáticos", "Alertas de lo importante", "Acceso desde móvil y ordenador"],
    for: "Para gerentes que quieren decidir con datos, no con sensaciones.",
    cta: "Solicitar panel de control",
  },
  {
    id: "reservas",
    label: "Reservas",
    icon: CalendarCheck,
    title: "Reservas que se gestionan solas",
    desc: "El cliente reserva desde la web o el móvil. El sistema confirma, recuerda y reorganiza huecos.",
    points: ["Calendario por trabajador y servicio", "Confirmación y recordatorios por WhatsApp", "Lista de espera automática"],
    for: "Para peluquerías, clínicas, entrenadores y restaurantes.",
    cta: "Solicitar sistema de reservas",
  },
  {
    id: "crm",
    label: "Clientes",
    icon: Users,
    title: "Todos tus clientes, ordenados",
    desc: "Historial, preferencias, pagos y comunicaciones en una sola ficha. Nada se pierde.",
    points: ["Ficha completa por cliente", "Historial de visitas y compras", "Etiquetas y búsquedas en segundos"],
    for: "Para negocios que viven de repetir y recomendar.",
    cta: "Solicitar CRM para mi negocio",
  },
  {
    id: "incidencias",
    label: "Incidencias",
    icon: AlertTriangle,
    title: "Incidencias bajo control",
    desc: "Fotos, estados, responsables y avisos automáticos. Del aviso a la resolución, trazable.",
    points: ["Parte con fotos desde el móvil", "Asignación y seguimiento", "Comunicación automática al afectado"],
    for: "Para comunidades, mantenimiento y empresas de servicios.",
    cta: "Solicitar gestor de incidencias",
  },
  {
    id: "app",
    label: "App móvil",
    icon: Smartphone,
    title: "Tu negocio en su bolsillo",
    desc: "App para tus clientes: reservar, ver bonos, pagar y recibir avisos. Y otra vista para tu equipo.",
    points: ["Reservas en 1 toque", "Bonos, pagos y notificaciones", "Imagen profesional de tu marca"],
    for: "Para centros deportivos, estética y formación.",
    cta: "Solicitar app móvil",
  },
  {
    id: "auto",
    label: "Automatización",
    icon: Workflow,
    title: "Tareas que se hacen solas",
    desc: "Conectamos web, calendario, email, WhatsApp y facturación. Tú solo ves el resultado.",
    points: ["Flujos a medida sin tecnicismos", "IA que clasifica y resume", "Ahorro de horas cada semana"],
    for: "Para cualquier empresa con tareas repetitivas.",
    cta: "Solicitar automatización",
  },
];

/* Identidad propia por producto: la marca permanece en B/N,
   cada demostración viste su propio color funcional. */
const THEMES: Record<string, { bg: string; soft: string; accent: string }> = {
  dashboard: { bg: "#F2F6FF", soft: "#EAF1FE", accent: "#0A84FF" },
  reservas: { bg: "#EFF9F1", soft: "#DFF0E4", accent: "#15803D" },
  crm: { bg: "#F4F1FE", soft: "#E9E2FD", accent: "#7C3AED" },
  incidencias: { bg: "#FFF6EC", soft: "#FBE8D2", accent: "#E8830C" },
  app: { bg: "#F5F5F7", soft: "#E8E8ED", accent: "#111111" },
  auto: { bg: "#F4F4F6", soft: "#E8E8ED", accent: "#111111" },
};

export default function Showcase() {
  const [active, setActive] = useState("dashboard");
  const tab = TABS.find((t) => t.id === active)!;
  const theme = THEMES[tab.id] ?? THEMES.dashboard;

  return (
    <section id="demos" className="relative overflow-hidden bg-[#F5F5F7] py-16 md:py-32">
      <div className="bg-blueprint absolute inset-0 opacity-60 [mask-image:radial-gradient(60%_50%_at_50%_20%,black,transparent)]" />
      <div className="relative mx-auto max-w-[1280px] px-5 md:px-8">
        <Reveal className="mx-auto max-w-[760px] text-center">
          <Eyebrow>Demos interactivas</Eyebrow>
          <h2 className="font-display mt-4 text-[32px] font-bold leading-[1.05] tracking-[-0.02em] text-[#111111] md:text-[50px]">
            Imagina esto, <span className="accent">pero con tu logo.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-[600px] text-[16px] leading-relaxed text-[#777777]">
            Son maquetas ilustrativas con datos ficticios, para que veas el nivel de acabado que entregamos. Pulsa cada pestaña y explora.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="thin-scroll mt-8 flex gap-2 overflow-x-auto pb-2 md:justify-center md:flex-wrap">
            {TABS.map((t) => (
              <button
                key={t.id}
                onClick={() => setActive(t.id)}
                className={`inline-flex shrink-0 items-center gap-2 rounded-full px-5 py-3 text-[13.5px] font-semibold transition-all ${
                  active === t.id
                    ? "bg-[#111111] text-white shadow-[0_14px_30px_-10px_rgba(17,17,17,.26)]"
                    : "border border-[#E5E5E5] bg-white text-[#111111]/70 hover:border-[#111111] hover:text-[#111111]"
                }`}
              >
                <t.icon className="h-4 w-4" />
                {t.label}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-8 grid items-stretch gap-6 lg:grid-cols-[.9fr_1.1fr]">
          {/* info */}
          <AnimatePresence mode="wait">
            <motion.div
              key={tab.id + "-info"}
              initial={{ opacity: 0, x: -18 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 18 }}
              transition={{ duration: 0.32 }}
              className="flex flex-col justify-center rounded-[28px] border border-[#E5E5E5] bg-white p-8 md:p-10"
            >
              <span
                className="grid h-12 w-12 place-items-center rounded-2xl transition-colors duration-500"
                style={{ background: theme.soft, color: theme.accent }}
              >
                <tab.icon className="h-6 w-6" />
              </span>
              <h3 className="font-display mt-5 text-[26px] font-bold leading-tight text-[#111111] md:text-[30px]">{tab.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-[#777777]">{tab.desc}</p>
              <ul className="mt-5 space-y-2.5">
                {tab.points.map((p) => (
                  <li key={p} className="flex items-center gap-2.5 text-[14px] font-medium text-[#111111]">
                    <span className="grid h-5 w-5 place-items-center rounded-full bg-[#111111] text-white"><Check className="h-3 w-3" strokeWidth={3.5} /></span>
                    {p}
                  </li>
                ))}
              </ul>
              <p className="mt-5 rounded-2xl bg-[#F5F5F7] px-4 py-3 text-[13.5px] font-medium leading-relaxed text-[#111111]/80">
                {tab.for}
              </p>
              <a href="#solicitar" className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-[#111111] px-6 py-3.5 text-[14px] font-bold text-white transition-all hover:bg-[#333333]">
                {tab.cta} <span aria-hidden>→</span>
              </a>
            </motion.div>
          </AnimatePresence>

          {/* visual */}
          <div className="relative overflow-hidden rounded-[28px] border border-[#E5E5E5] bg-white p-5 md:p-8">
            <div className="bg-blueprint absolute inset-0 opacity-50" />
            <div className="relative min-h-[380px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={tab.id + "-visual"}
                  initial={{ opacity: 0, y: 22, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -18, scale: 0.98 }}
                  transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                >
                  {active === "dashboard" && <DashboardMock />}
                  {active === "reservas" && (
                    <div className="mx-auto max-w-[420px]"><BookingMock /></div>
                  )}
                  {active === "crm" && (
                    <div className="mx-auto max-w-[480px]"><CrmMock /></div>
                  )}
                  {active === "incidencias" && (
                    <div className="mx-auto max-w-[480px]"><IncidentsMock /></div>
                  )}
                  {active === "app" && (
                    <div className="flex justify-center gap-5">
                      <PhoneFrame className="animate-floaty-slow"><AppMobileMock /></PhoneFrame>
                      <div className="hidden w-full max-w-[300px] flex-col justify-center gap-3 sm:flex">
                        <div className="rounded-2xl bg-[#111111] p-4 text-white">
                          <p className="text-[12px] font-bold">Notificación push</p>
                          <p className="mt-1 text-[12px] text-white/65">Tu clase de mañana se ha confirmado. ¡Nos vemos a las 18:00!</p>
                        </div>
                        <div className="rounded-2xl border border-[#E5E5E5] bg-[#F5F5F7] p-4">
                          <p className="text-[12px] font-bold text-[#111111]">Bono activo · 8 sesiones</p>
                          <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#E5E5E5]"><div className="h-full w-[62%] rounded-full bg-[#111111]" /></div>
                        </div>
                      </div>
                    </div>
                  )}
                  {active === "auto" && (
                    <div className="mx-auto max-w-[560px]">
                      <AutomationMock />
                      <div className="mt-4 grid grid-cols-2 gap-3">
                        <BrowserFrame url="tuweb.com/reservar">
                          <div className="bg-[#111111] p-3 text-white"><p className="text-[11px] font-bold">Nueva reserva web ✓</p><p className="text-[10px] text-white/60">Marta · Corte · Mañana 10:00</p></div>
                        </BrowserFrame>
                        <div className="rounded-2xl border border-[#E5E5E5] bg-[#E9F8EF] p-3">
                          <p className="text-[11px] font-bold text-[#14854A]">WhatsApp enviado ✓</p>
                          <p className="text-[10.5px] text-[#111111]/70">“Hola Marta, te esperamos mañana a las 10:00…”</p>
                        </div>
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
            <p className="relative mt-4 text-center text-[11.5px] text-[#86868B]">Datos ficticios con fines ilustrativos · Diseño 100% adaptado a tu marca</p>
          </div>
        </div>
      </div>
    </section>
  );
}
