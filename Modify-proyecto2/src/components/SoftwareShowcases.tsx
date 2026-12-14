import {
  Bell,
  Box,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  FileCheck2,
  FileText,
  Layers,
  Mail,
  MessageSquare,
  Phone,
  Plus,
  QrCode,
  Search,
  Send,
  Sliders,
  Sparkles,
  TrendingUp,
  Upload,
  UserCheck,
  Users,
  Workflow,
} from "lucide-react";
import { DesktopDevice, DeviceStage, FloatTag, PhoneDevice, Rise } from "./Devices";

/* =====================================================================
   VÉRTICE CRM — Gestión comercial, pipeline y clientes (Servicios 03)
   ===================================================================== */
const CRM = {
  navy: "#111111",
  indigo: "#364FC7",
  indigoSoft: "#EDF2FF",
  bg: "#F5F7FB",
  emerald: "#0E7A4F",
  amber: "#B7791F",
};

function SalesCrmDesktop() {
  const columns = [
    {
      title: "Nuevo contacto",
      count: 4,
      total: "38.200 €",
      dot: "#777777",
      cards: [
        { co: "Grupo Levante", contact: "Elena Marcos", val: "18.400 €", tag: "Llamar hoy · 12:30", tagCls: "bg-[#FFF4E0] text-[#9A630A]" },
        { co: "Ferretería Costa", contact: "David Ruiz", val: "9.800 €", tag: "Formulario web", tagCls: "bg-[#F5F5F7] text-[#777777]" },
      ],
    },
    {
      title: "Reunión / Demo",
      count: 3,
      total: "47.600 €",
      dot: "#111111",
      cards: [
        { co: "Talleres Bernabeu", contact: "Raúl Sanz", val: "24.000 €", tag: "Demo hoy · 16:00", tagCls: "bg-[#F5F5F7] text-[#111111]" },
        { co: "Logística Turia", contact: "Sofía Vidal", val: "15.200 €", tag: "Enviar dossier", tagCls: "bg-[#F5F5F7] text-[#777777]" },
      ],
    },
    {
      title: "Presupuesto enviado",
      count: 3,
      total: "62.300 €",
      dot: "#364FC7",
      cards: [
        {
          co: "Muebles Alzira S.L.",
          contact: "Javier Navarro",
          val: "32.500 €",
          tag: "PDF v2 visto hace 12 min",
          tagCls: "bg-[#EDF2FF] text-[#364FC7]",
          featured: true,
        },
        { co: "Clínica Dental Sur", contact: "Dra. Carmen Gil", val: "19.800 €", tag: "Seguimiento jue.", tagCls: "bg-[#F5F5F7] text-[#777777]" },
      ],
    },
    {
      title: "Cierre / Firma",
      count: 2,
      total: "38.600 €",
      dot: "#14854A",
      cards: [
        { co: "Distribuciones Soler", contact: "Óscar Soler", val: "28.600 €", tag: "Contrato enviado", tagCls: "bg-[#E9F8EF] text-[#14854A]" },
        { co: "Hotel Miramar", contact: "Patricia León", val: "10.000 €", tag: "Firma mañana", tagCls: "bg-[#E9F8EF] text-[#14854A]" },
      ],
    },
  ];

  const tasks = [
    { h: "12:30", t: "Llamar a Elena (Grupo Levante)", done: false, type: "Llamada" },
    { h: "16:00", t: "Demo comercial · Talleres Bernabeu", done: false, type: "Reunión" },
    { h: "17:15", t: "Confirmar presupuesto #P-204", done: false, type: "Presupuesto" },
    { h: "10:00", t: "Enviar contrato a Dist. Soler", done: true, type: "Email" },
  ];

  return (
    <div className="flex h-full w-full font-[Inter] text-[#111111]" style={{ background: CRM.bg }}>
      {/* sidebar */}
      <aside className="flex w-[184px] shrink-0 flex-col p-[16px] text-white" style={{ background: CRM.navy }}>
        <div className="flex items-center gap-[9px]">
          <span className="grid h-[28px] w-[28px] place-items-center rounded-[8px]" style={{ background: CRM.indigo }}>
            <TrendingUp className="h-[15px] w-[15px]" />
          </span>
          <span className="leading-none">
            <span className="block text-[13.5px] font-bold tracking-[0.08em]">VÉRTICE</span>
            <span className="mt-[2px] block text-[9px] font-semibold uppercase tracking-[0.22em] text-white/45">CRM Comercial</span>
          </span>
        </div>

        <nav className="mt-[24px] space-y-[4px] text-[12.5px] font-medium">
          {[
            { t: "Pipeline", icon: Layers, on: true },
            { t: "Clientes", icon: Users, on: false },
            { t: "Presupuestos", icon: FileText, on: false },
            { t: "Agenda", icon: Calendar, on: false },
            { t: "Tareas", icon: CheckCircle2, on: false },
            { t: "Ventas", icon: TrendingUp, on: false },
          ].map((m) => (
            <div
              key={m.t}
              className={`flex items-center gap-[9px] rounded-[10px] px-[10px] py-[8px] ${
                m.on ? "bg-[#364FC7] text-white shadow-sm" : "text-white/60"
              }`}
            >
              <m.icon className="h-[14px] w-[14px]" />
              {m.t}
            </div>
          ))}
        </nav>

        <div className="mt-auto rounded-[12px] bg-white/[.07] p-[11px] ring-1 ring-white/10">
          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-white/50">Objetivo junio</p>
          <p className="mt-[3px] text-[15px] font-bold">64.200 € <span className="text-[11px] font-medium text-white/55">/ 80k</span></p>
          <div className="mt-[7px] h-[5px] overflow-hidden rounded-full bg-white/15">
            <div className="h-full w-[80%] rounded-full bg-[#4DABF7]" />
          </div>
        </div>
      </aside>

      {/* main content */}
      <div className="flex min-w-0 flex-1 flex-col p-[18px]">
        {/* topbar */}
        <div className="flex items-center justify-between gap-[12px]">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#86868B]">Actividad comercial · Junio</p>
            <p className="font-display text-[21px] font-bold leading-tight">Pipeline de oportunidades</p>
          </div>
          <div className="flex items-center gap-[10px]">
            <div className="flex items-center gap-[7px] rounded-[10px] bg-white px-[12px] py-[8px] text-[12px] text-[#86868B] ring-1 ring-[#E5E5E5]">
              <Search className="h-[13px] w-[13px]" /> Buscar cliente o presupuesto…
            </div>
            <span className="flex items-center gap-[6px] rounded-[10px] px-[14px] py-[8px] text-[12.5px] font-bold text-white" style={{ background: CRM.navy }}>
              <Plus className="h-[14px] w-[14px]" /> Nueva oportunidad
            </span>
          </div>
        </div>

        {/* compact commercial strip */}
        <div className="mt-[12px] grid grid-cols-4 gap-[10px]">
          {[
            { k: "Pipeline activo", v: "186.700 €", s: "12 oportunidades", c: "text-[#364FC7]" },
            { k: "Presupuestos", v: "9 enviados", s: "3 vistos hoy", c: "text-[#111111]" },
            { k: "Tareas de hoy", v: "6 acciones", s: "2 llamadas urgentes", c: "text-[#B7791F]" },
            { k: "Cierre previsto", v: "42.800 €", s: "próximos 7 días", c: "text-[#14854A]" },
          ].map((k) => (
            <div key={k.k} className="rounded-[13px] bg-white px-[13px] py-[10px] ring-1 ring-[#E5E5E5]">
              <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#86868B]">{k.k}</p>
              <p className="font-display mt-[2px] text-[19px] font-bold leading-tight">{k.v}</p>
              <p className={`mt-[2px] text-[11px] font-semibold ${k.c}`}>{k.s}</p>
            </div>
          ))}
        </div>

        {/* Kanban + Agenda split */}
        <div className="mt-[12px] grid min-h-0 flex-1 grid-cols-[1.68fr_.62fr] gap-[12px]">
          {/* Kanban board */}
          <div className="grid grid-cols-4 gap-[9px]">
            {columns.map((col) => (
              <div key={col.title} className="flex flex-col rounded-[14px] bg-[#F5F5F7]/80 p-[9px]">
                <div className="flex items-center justify-between px-[3px]">
                  <span className="flex items-center gap-[6px] text-[11.5px] font-bold text-[#111111]">
                    <i className="block h-[7px] w-[7px] rounded-full" style={{ background: col.dot }} />
                    {col.title}
                  </span>
                  <span className="rounded-full bg-white px-[6px] py-[1px] text-[10px] font-bold text-[#777777]">{col.count}</span>
                </div>
                <p className="mt-[2px] px-[3px] text-[10.5px] font-semibold text-[#777777]">{col.total}</p>

                <div className="mt-[8px] space-y-[8px]">
                  {col.cards.map((card) => (
                    <div
                      key={card.co}
                      className={`rounded-[12px] bg-white p-[10px] shadow-[0_6px_16px_-10px_rgba(17,17,17,.25)] ${
                        card.featured ? "ring-2 ring-[#364FC7]" : "ring-1 ring-[#E5E5E5]"
                      }`}
                    >
                      <p className="text-[12px] font-bold leading-snug text-[#111111]">{card.co}</p>
                      <p className="mt-[2px] text-[10.5px] text-[#777777]">{card.contact}</p>
                      <p className="font-display mt-[7px] text-[14.5px] font-bold text-[#111111]">{card.val}</p>
                      <span className={`mt-[7px] inline-block rounded-full px-[8px] py-[3px] text-[9.5px] font-bold ${card.tagCls}`}>
                        {card.tag}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Right docked agenda + recent communications */}
          <div className="flex flex-col gap-[10px]">
            <div className="rounded-[14px] bg-white p-[12px] ring-1 ring-[#E5E5E5]">
              <div className="flex items-center justify-between">
                <p className="flex items-center gap-[6px] text-[12.5px] font-bold">
                  <Calendar className="h-[13px] w-[13px] text-[#364FC7]" /> Agenda y tareas
                </p>
                <span className="text-[10.5px] font-semibold text-[#364FC7]">Hoy</span>
              </div>
              <div className="mt-[9px] space-y-[7px]">
                {tasks.map((t) => (
                  <div key={t.t} className="flex items-start gap-[8px] rounded-[10px] bg-[#F5F5F7] px-[9px] py-[7px]">
                    <span
                      className={`mt-[2px] grid h-[15px] w-[15px] shrink-0 place-items-center rounded-[5px] ${
                        t.done ? "bg-[#14854A] text-white" : "border border-[#D2D2D7] bg-white"
                      }`}
                    >
                      {t.done && <Check className="h-[10px] w-[10px]" strokeWidth={3} />}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className={`block truncate text-[11px] font-semibold ${t.done ? "text-[#86868B] line-through" : "text-[#111111]"}`}>
                        {t.t}
                      </span>
                      <span className="block text-[10px] text-[#777777]">{t.h} · {t.type}</span>
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[14px] p-[12px] text-white" style={{ background: CRM.navy }}>
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#A1A1A6]">Última interacción</p>
              <p className="mt-[5px] text-[12px] font-bold">Muebles Alzira abrió #P-204</p>
              <p className="mt-[3px] text-[10.5px] leading-snug text-white/65">Javier revisó el presupuesto 2 veces · Hace 12 min.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SalesCrmMobile() {
  const history = [
    { t: "Hoy · 10:14", title: "Presupuesto #P-204 visto", desc: "Abierto 2 veces desde móvil · PDF v2", color: "#364FC7" },
    { t: "Ayer · 16:30", title: "Llamada con Javier (14 min)", desc: "Confirma alcance. Pide entrega en 2 fases.", color: "#14854A" },
    { t: "10 jun · 11:00", title: "Reunión presencial", desc: "Requisitos y ficha técnica adjuntados.", color: "#111111" },
  ];

  return (
    <div className="relative h-full w-full font-[Inter] text-[#111111]" style={{ background: CRM.bg }}>
      {/* header */}
      <div className="px-[20px] pb-[18px] pt-[56px] text-white" style={{ background: CRM.navy }}>
        <div className="flex items-center justify-between">
          <span className="rounded-full bg-[#364FC7] px-[10px] py-[4px] text-[10.5px] font-bold">Presupuesto enviado</span>
          <span className="text-[12px] font-semibold text-white/65">Oportunidad #204</span>
        </div>
        <p className="font-display mt-[10px] text-[22px] font-bold leading-tight">Muebles Alzira S.L.</p>
        <p className="mt-[3px] text-[12.5px] text-white/65">Javier Navarro · Dir. Compras</p>

        <div className="mt-[12px] flex items-end justify-between">
          <div>
            <p className="text-[10.5px] uppercase tracking-[0.14em] text-white/50">Importe estimado</p>
            <p className="font-display text-[26px] font-bold leading-none">32.500 €</p>
          </div>
          <span className="rounded-full bg-[#22C15E]/20 px-[10px] py-[4px] text-[11px] font-bold text-[#69DB7C]">Probabilidad 80%</span>
        </div>

        {/* stage stepper */}
        <div className="mt-[12px] grid grid-cols-4 gap-[5px]">
          {[true, true, true, false].map((active, i) => (
            <span key={i} className="h-[5px] rounded-full" style={{ background: active ? "#4DABF7" : "rgba(255,255,255,.18)" }} />
          ))}
        </div>
      </div>

      {/* quick actions */}
      <div className="mx-[16px] -mt-[12px] grid grid-cols-4 gap-[8px] rounded-[18px] bg-white p-[10px] shadow-[0_14px_30px_-14px_rgba(17,17,17,.18)] ring-1 ring-[#E5E5E5]">
        {[
          { Icon: Phone, t: "Llamar", c: "bg-[#E9F8EF] text-[#14854A]" },
          { Icon: Mail, t: "Email", c: "bg-[#EDF2FF] text-[#364FC7]" },
          { Icon: MessageSquare, t: "Nota", c: "bg-[#FFF4E0] text-[#9A630A]" },
          { Icon: FileText, t: "PDF", c: "bg-[#F5F5F7] text-[#111111]" },
        ].map(({ Icon, t, c }) => (
          <div key={t} className="flex flex-col items-center gap-[5px] py-[4px]">
            <span className={`grid h-[34px] w-[34px] place-items-center rounded-[11px] ${c}`}>
              <Icon className="h-[16px] w-[16px]" />
            </span>
            <span className="text-[11px] font-semibold text-[#111111]">{t}</span>
          </div>
        ))}
      </div>

      {/* quote summary */}
      <div className="mx-[16px] mt-[14px] flex items-center gap-[11px] rounded-[16px] bg-white p-[13px] ring-1 ring-[#E5E5E5]">
        <span className="grid h-[40px] w-[40px] shrink-0 place-items-center rounded-[12px] bg-[#EDF2FF] text-[#364FC7]">
          <FileCheck2 className="h-[20px] w-[20px]" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-[13.5px] font-bold">Presupuesto #P-204 (v2)</p>
          <p className="text-[11.5px] text-[#777777]">Visto hace 12 min · Válido 15 días</p>
        </div>
        <span className="rounded-full bg-[#EDF2FF] px-[9px] py-[4px] text-[10.5px] font-bold text-[#364FC7]">Visto</span>
      </div>

      {/* communications timeline */}
      <div className="mx-[16px] mt-[14px] rounded-[18px] bg-white p-[14px] ring-1 ring-[#E5E5E5]">
        <p className="text-[12.5px] font-bold text-[#111111]">Historial de comunicaciones</p>
        <div className="mt-[10px] space-y-[11px]">
          {history.map((h) => (
            <div key={h.t} className="flex gap-[10px]">
              <span className="mt-[4px] h-[9px] w-[9px] shrink-0 rounded-full" style={{ background: h.color }} />
              <div className="min-w-0 flex-1">
                <p className="text-[10.5px] font-semibold text-[#86868B]">{h.t}</p>
                <p className="text-[12.5px] font-bold text-[#111111]">{h.title}</p>
                <p className="text-[11.5px] leading-snug text-[#777777]">{h.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* next reminder */}
      <div className="mx-[16px] mt-[12px] flex items-center gap-[10px] rounded-[16px] px-[14px] py-[12px] text-white" style={{ background: CRM.indigo }}>
        <Clock className="h-[18px] w-[18px] shrink-0" />
        <div className="flex-1">
          <p className="text-[12.5px] font-bold">Recordatorio · Mañana 10:00</p>
          <p className="text-[11px] text-white/75">Llamar para confirmar firma y fase 1</p>
        </div>
        <Send className="h-[15px] w-[15px]" />
      </div>
    </div>
  );
}

export function SalesCrmShowcase() {
  return (
    <DeviceStage label="Maqueta ilustrativa: CRM comercial con pipeline de ventas, fichas de clientes, presupuestos, agenda e historial en ordenador y móvil">
      <div className="relative aspect-[100/76] [transform-style:preserve-3d]">
        <div
          className="pointer-events-none absolute left-[10%] top-[10%] h-[68%] w-[76%] rounded-full bg-[#E8E8ED] blur-[60px]"
          style={{ transform: "translateZ(-180px)" }}
        />
        <div
          className="pointer-events-none absolute bottom-[5%] left-[8%] h-[7%] w-[66%] rounded-[50%] bg-[#111111]/25 blur-[18px]"
          style={{ transform: "translateZ(-180px)" }}
        />

        <DesktopDevice url="crm.verticeindustrial.es/pipeline" className="absolute left-0 top-[5%] w-[83%]" style={{ transform: "rotateY(8deg)" }}>
          <SalesCrmDesktop />
        </DesktopDevice>

        <div className="absolute right-[0.5%] top-[22%] w-[25%]" style={{ transform: "rotateY(-12deg) translateZ(60px)" }}>
          <Rise delay={0.18} y={36}>
            <PhoneDevice statusLight>
              <SalesCrmMobile />
            </PhoneDevice>
          </Rise>
        </div>

        <FloatTag
          className="right-[1%] top-[-1%] hidden sm:block"
          style={{ transform: "translateZ(90px)" }}
          icon={<FileCheck2 className="h-4 w-4" />}
          iconClass="bg-[#364FC7]"
          title="Presupuesto visto"
          text="Muebles Alzira · 32.500 €"
        />
        <FloatTag
          slow
          className="bottom-[2%] left-[-1%] hidden sm:block"
          style={{ transform: "translateZ(80px)" }}
          icon={<Bell className="h-4 w-4" />}
          iconClass="bg-[#111111]"
          title="Recordatorio comercial"
          text="Demo Talleres Bernabeu · 16:00"
        />
      </div>
    </DeviceStage>
  );
}

/* =====================================================================
   KROMA — Plataforma interna a medida (Soluciones 03 · MODIFY CUSTOM)
   ===================================================================== */
const KM = {
  charcoal: "#131726",
  violet: "#6D28D9",
  violetSoft: "#F3EEFF",
  bg: "#F5F5F7",
};

function CustomPlatformDesktop() {
  const steps = [
    { label: "Diseño", state: "done" },
    { label: "Aprobación", state: "done" },
    { label: "Taller / Fabricación", state: "active" },
    { label: "Control calidad", state: "pending" },
    { label: "Entrega", state: "pending" },
  ];

  const modules = [
    { icon: Users, name: "Portal cliente", detail: "Plano v3 aprobado · firma digital", ok: true },
    { icon: Box, name: "Stock y ERP", detail: "14 tableros reservados en almacén", ok: true },
    { icon: Sliders, name: "Orden a taller", detail: "Puesto 02 · CNC + montaje activo", ok: true },
    { icon: Workflow, name: "Aviso automático", detail: "Notificar al cliente al pasar a envío", ok: false },
  ];

  const teamTasks = [
    { role: "Diseño", who: "Laura M.", task: "Despiece técnico y plano v3", status: "Completado", cls: "bg-[#E9F8EF] text-[#14854A]" },
    { role: "Taller", who: "Sergio P.", task: "Corte CNC y lacado mate (Lote #418)", status: "En curso", cls: "bg-[#F3EEFF] text-[#6D28D9]" },
    { role: "Calidad", who: "Marta R.", task: "Verificación de medidas y fotos", status: "Siguiente", cls: "bg-[#F5F5F7] text-[#777777]" },
  ];

  return (
    <div className="flex h-full w-full font-[Inter] text-[#111111]" style={{ background: KM.bg }}>
      {/* bespoke sidebar */}
      <aside className="flex w-[196px] shrink-0 flex-col p-[16px] text-white" style={{ background: KM.charcoal }}>
        <div className="flex items-center gap-[9px]">
          <span className="grid h-[28px] w-[28px] place-items-center rounded-[8px]" style={{ background: KM.violet }}>
            <Layers className="h-[15px] w-[15px]" />
          </span>
          <span className="leading-none">
            <span className="block text-[13.5px] font-bold tracking-[0.12em]">KROMA</span>
            <span className="mt-[2px] block text-[9px] font-semibold uppercase tracking-[0.2em] text-white/45">Plataforma propia</span>
          </span>
        </div>

        <p className="mt-[22px] px-[8px] text-[9.5px] font-bold uppercase tracking-[0.18em] text-white/35">Módulos a medida</p>
        <div className="mt-[8px] space-y-[4px] text-[12.5px] font-medium">
          {[
            { t: "Pedidos a medida", on: true },
            { t: "Taller y fases", on: false },
            { t: "Portal clientes", on: false },
            { t: "Stock y compras", on: false },
            { t: "Conexión ERP", on: false },
            { t: "Roles y permisos", on: false },
          ].map((m) => (
            <div
              key={m.t}
              className={`flex items-center justify-between rounded-[10px] px-[10px] py-[8px] ${
                m.on ? "bg-[#6D28D9] text-white" : "text-white/60"
              }`}
            >
              <span>{m.t}</span>
              {m.on && <i className="block h-[6px] w-[6px] rounded-full bg-white" />}
            </div>
          ))}
        </div>

        <div className="mt-auto rounded-[12px] border border-white/10 bg-white/[.05] p-[11px]">
          <p className="flex items-center gap-[6px] text-[11px] font-bold text-[#C4B5FD]">
            <Sparkles className="h-[13px] w-[13px]" /> Sistema integrado
          </p>
          <p className="mt-[3px] text-[10.5px] leading-snug text-white/55">4 módulos sincronizados en tiempo real.</p>
        </div>
      </aside>

      {/* main admin workspace */}
      <div className="flex min-w-0 flex-1 flex-col p-[18px]">
        {/* order header */}
        <div className="flex items-start justify-between gap-[12px]">
          <div>
            <div className="flex items-center gap-[8px]">
              <span className="rounded-full bg-[#F3EEFF] px-[10px] py-[3px] text-[10.5px] font-bold text-[#6D28D9]">Orden #KM-418</span>
              <span className="text-[11.5px] font-medium text-[#777777]">Panel administración · Proceso propio</span>
            </div>
            <p className="font-display mt-[4px] text-[22px] font-bold leading-tight">Mobiliario recepción · Hotel Brisa</p>
          </div>
          <div className="flex items-center gap-[8px]">
            <span className="rounded-[10px] bg-white px-[12px] py-[8px] text-[12px] font-semibold text-[#111111] ring-1 ring-[#E5E5E5]">
              Vista cliente
            </span>
            <span className="rounded-[10px] px-[14px] py-[8px] text-[12px] font-bold text-white" style={{ background: KM.violet }}>
              Avanzar fase →
            </span>
          </div>
        </div>

        {/* custom workflow stepper */}
        <div className="mt-[12px] rounded-[15px] bg-white p-[13px] ring-1 ring-[#E5E5E5]">
          <div className="flex items-center justify-between gap-[6px]">
            {steps.map((s, i) => (
              <div key={s.label} className="flex flex-1 items-center gap-[6px]">
                <div
                  className={`flex flex-1 items-center gap-[8px] rounded-[10px] px-[10px] py-[8px] text-[11.5px] font-bold ${
                    s.state === "done"
                      ? "bg-[#E9F8EF] text-[#14854A]"
                      : s.state === "active"
                      ? "bg-[#6D28D9] text-white shadow-sm"
                      : "bg-[#F5F5F7] text-[#86868B]"
                  }`}
                >
                  <span
                    className={`grid h-[18px] w-[18px] shrink-0 place-items-center rounded-full text-[10px] ${
                      s.state === "done"
                        ? "bg-[#14854A] text-white"
                        : s.state === "active"
                        ? "bg-white/20 text-white"
                        : "bg-white text-[#86868B]"
                    }`}
                  >
                    {s.state === "done" ? <Check className="h-[11px] w-[11px]" strokeWidth={3} /> : i + 1}
                  </span>
                  <span className="truncate">{s.label}</span>
                </div>
                {i < steps.length - 1 && <span className="text-[#CBD5E1]">›</span>}
              </div>
            ))}
          </div>
        </div>

        {/* main 2-column bespoke workspace */}
        <div className="mt-[12px] grid min-h-0 flex-1 grid-cols-[1.12fr_.88fr] gap-[12px]">
          {/* left: spec sheet + team phases */}
          <div className="flex flex-col gap-[12px]">
            <div className="rounded-[15px] bg-white p-[14px] ring-1 ring-[#E5E5E5]">
              <div className="flex items-center justify-between">
                <p className="text-[13px] font-bold">Ficha técnica y aprobación</p>
                <span className="inline-flex items-center gap-[5px] rounded-full bg-[#E9F8EF] px-[9px] py-[3px] text-[10.5px] font-bold text-[#14854A]">
                  <UserCheck className="h-[12px] w-[12px]" /> Firmado por cliente
                </span>
              </div>
              <div className="mt-[10px] grid grid-cols-3 gap-[8px]">
                {[
                  { k: "Medidas", v: "340 × 110 cm" },
                  { k: "Acabado", v: "Roble + lacado" },
                  { k: "Entrega", v: "26 de junio" },
                ].map((spec) => (
                  <div key={spec.k} className="rounded-[10px] bg-[#F5F5F7] px-[10px] py-[8px]">
                    <p className="text-[10px] font-semibold uppercase tracking-wide text-[#86868B]">{spec.k}</p>
                    <p className="mt-[2px] text-[12.5px] font-bold text-[#111111]">{spec.v}</p>
                  </div>
                ))}
              </div>
              <div className="mt-[10px] flex gap-[8px]">
                {["Plano_recepcion_v3.pdf", "Despiece_CNC.csv"].map((f) => (
                  <span key={f} className="inline-flex items-center gap-[6px] rounded-[9px] border border-[#E5E5E5] bg-white px-[10px] py-[6px] text-[11px] font-semibold text-[#111111]">
                    <FileText className="h-[12px] w-[12px] text-[#6D28D9]" /> {f}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex-1 rounded-[15px] bg-white p-[14px] ring-1 ring-[#E5E5E5]">
              <p className="text-[13px] font-bold">Responsables por fase</p>
              <div className="mt-[9px] space-y-[8px]">
                {teamTasks.map((row) => (
                  <div key={row.role} className="flex items-center gap-[10px] rounded-[11px] bg-[#F5F5F7] px-[11px] py-[9px]">
                    <span className="w-[58px] rounded-[7px] bg-white px-[7px] py-[4px] text-center text-[10.5px] font-bold text-[#111111] ring-1 ring-[#E5E5E5]">
                      {row.role}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[12px] font-bold text-[#111111]">{row.task}</span>
                      <span className="block text-[10.5px] text-[#777777]">{row.who}</span>
                    </span>
                    <span className={`shrink-0 rounded-full px-[9px] py-[3px] text-[10px] font-bold ${row.cls}`}>{row.status}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* right: connected modules */}
          <div className="flex flex-col rounded-[15px] bg-white p-[14px] ring-1 ring-[#E5E5E5]">
            <div className="flex items-center justify-between">
              <p className="text-[13px] font-bold">Módulos conectados</p>
              <span className="rounded-full bg-[#F3EEFF] px-[8px] py-[3px] text-[10px] font-bold text-[#6D28D9]">En vivo</span>
            </div>
            <p className="mt-[3px] text-[11px] text-[#777777]">Cada cambio actualiza el resto de áreas sin duplicar trabajo.</p>
            <div className="mt-[12px] space-y-[9px]">
              {modules.map((m) => (
                <div key={m.name} className="flex items-center gap-[10px] rounded-[12px] border border-[#E5E5E5] bg-[#F5F5F7] p-[11px]">
                  <span className="grid h-[34px] w-[34px] shrink-0 place-items-center rounded-[10px] bg-[#131726] text-white">
                    <m.icon className="h-[16px] w-[16px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12px] font-bold text-[#111111]">{m.name}</p>
                    <p className="truncate text-[10.5px] text-[#777777]">{m.detail}</p>
                  </div>
                  <span
                    className={`grid h-[22px] w-[22px] shrink-0 place-items-center rounded-full ${
                      m.ok ? "bg-[#E9F8EF] text-[#14854A]" : "bg-[#F3EEFF] text-[#6D28D9]"
                    }`}
                  >
                    {m.ok ? <Check className="h-[12px] w-[12px]" strokeWidth={3} /> : <Clock className="h-[11px] w-[11px]" />}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-auto rounded-[12px] bg-[#131726] px-[12px] py-[10px] text-white">
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-semibold text-white/75">Progreso del pedido</span>
                <span className="font-bold text-[#C4B5FD]">65% · En plazo</span>
              </div>
              <div className="mt-[6px] h-[5px] overflow-hidden rounded-full bg-white/15">
                <div className="h-full w-[65%] rounded-full bg-[#8B5CF6]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CustomPlatformMobile() {
  return (
    <div className="relative h-full w-full font-[Inter] text-[#111111]" style={{ background: KM.bg }}>
      {/* worker view header */}
      <div className="px-[20px] pb-[18px] pt-[56px] text-white" style={{ background: KM.charcoal }}>
        <div className="flex items-center justify-between">
          <span className="rounded-full bg-[#6D28D9] px-[10px] py-[4px] text-[10.5px] font-bold">Vista trabajador · Taller</span>
          <span className="text-[11.5px] font-semibold text-white/60">Puesto 02</span>
        </div>
        <p className="font-display mt-[10px] text-[22px] font-bold leading-tight">Orden #KM-418</p>
        <p className="mt-[2px] text-[12.5px] text-white/65">Hotel Brisa · Recepción roble</p>
      </div>

      {/* batch QR / scan card */}
      <div className="mx-[16px] -mt-[10px] flex items-center gap-[12px] rounded-[18px] bg-white p-[13px] shadow-[0_14px_30px_-14px_rgba(17,17,17,.18)] ring-1 ring-[#E5E5E5]">
        <span className="grid h-[48px] w-[48px] shrink-0 place-items-center rounded-[13px] bg-[#F3EEFF] text-[#6D28D9]">
          <QrCode className="h-[26px] w-[26px]" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-[13px] font-bold">Lote verificado · CNC</p>
          <p className="text-[11.5px] text-[#777777]">14 piezas · Stock descontado</p>
        </div>
        <span className="rounded-full bg-[#E9F8EF] px-[9px] py-[4px] text-[10.5px] font-bold text-[#14854A]">OK</span>
      </div>

      {/* checklist */}
      <div className="mx-[16px] mt-[14px] rounded-[18px] bg-white p-[14px] ring-1 ring-[#E5E5E5]">
        <div className="flex items-center justify-between">
          <p className="text-[13px] font-bold">Control de fase actual</p>
          <span className="text-[11.5px] font-bold text-[#6D28D9]">2 / 4</span>
        </div>
        <div className="mt-[10px] space-y-[8px]">
          {[
            { t: "Verificar medidas según plano v3", done: true },
            { t: "Montaje de herrajes y guías", done: true },
            { t: "Subir foto de acabado final", done: false, active: true },
            { t: "Marcar listo para expedición", done: false },
          ].map((item) => (
            <div
              key={item.t}
              className={`flex items-center gap-[10px] rounded-[12px] px-[11px] py-[10px] ${
                item.active ? "bg-[#F3EEFF] ring-1 ring-[#6D28D9]/35" : "bg-[#F5F5F7]"
              }`}
            >
              <span
                className={`grid h-[18px] w-[18px] shrink-0 place-items-center rounded-[6px] ${
                  item.done ? "bg-[#14854A] text-white" : item.active ? "border-2 border-[#6D28D9] bg-white" : "border border-[#D2D2D7] bg-white"
                }`}
              >
                {item.done && <Check className="h-[11px] w-[11px]" strokeWidth={3} />}
              </span>
              <span className={`text-[12px] font-semibold leading-snug ${item.done ? "text-[#86868B] line-through" : "text-[#111111]"}`}>
                {item.t}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* upload + confirm */}
      <div className="mx-[16px] mt-[12px] space-y-[9px]">
        <div className="flex items-center justify-center gap-[8px] rounded-[14px] border border-dashed border-[#6D28D9]/45 bg-white py-[12px] text-[12.5px] font-bold text-[#6D28D9]">
          <Upload className="h-[15px] w-[15px]" /> Adjuntar foto de control
        </div>
        <div className="flex h-[48px] items-center justify-center rounded-[14px] text-[14px] font-bold text-white shadow-sm" style={{ background: KM.violet }}>
          Confirmar fase y avisar a oficina
        </div>
      </div>
    </div>
  );
}

export function CustomPlatformShowcase() {
  return (
    <DeviceStage label="Maqueta ilustrativa: plataforma de software a medida con módulos conectados, panel de administración y vista móvil de trabajador">
      <div className="relative aspect-[100/76] [transform-style:preserve-3d]">
        <div
          className="pointer-events-none absolute left-[12%] top-[10%] h-[68%] w-[74%] rounded-full bg-[#E8E8ED] blur-[60px]"
          style={{ transform: "translateZ(-180px)" }}
        />
        <div
          className="pointer-events-none absolute bottom-[6%] left-[10%] h-[7%] w-[64%] rounded-[50%] bg-[#111111]/25 blur-[18px]"
          style={{ transform: "translateZ(-180px)" }}
        />

        <DesktopDevice url="app.kromaestudio.es/ordenes/KM-418" className="absolute left-[1%] top-[6%] w-[82%]" style={{ transform: "rotateY(8deg)" }}>
          <CustomPlatformDesktop />
        </DesktopDevice>

        <div className="absolute right-[0.5%] top-[22%] w-[25%]" style={{ transform: "rotateY(-12deg) translateZ(60px)" }}>
          <Rise delay={0.18} y={36}>
            <PhoneDevice statusLight>
              <CustomPlatformMobile />
            </PhoneDevice>
          </Rise>
        </div>

        <FloatTag
          className="right-[0%] top-[0%] hidden sm:block"
          style={{ transform: "translateZ(90px)" }}
          icon={<UserCheck className="h-4 w-4" />}
          iconClass="bg-[#6D28D9]"
          title="Plano v3 aprobado"
          text="Firma digital · Hotel Brisa"
        />
        <FloatTag
          slow
          className="bottom-[2%] left-[-1%] hidden sm:block"
          style={{ transform: "translateZ(80px)" }}
          icon={<Workflow className="h-4 w-4" />}
          iconClass="bg-[#111111]"
          title="Módulos sincronizados"
          text="ERP, stock y taller al día"
        />
      </div>
    </DeviceStage>
  );
}
