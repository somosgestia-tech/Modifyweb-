import {
  Bell,
  CalendarCheck,
  Check,
  ChevronRight,
  Clock,
  Dumbbell,
  FileText,
  Home,
  MapPin,
  Navigation,
  Phone,
  Ticket,
  User,
  Wrench,
} from "lucide-react";
import { DesktopDevice, DeviceStage, FloatTag, MiniMap, PhoneDevice, Photo, Rise } from "./Devices";

/* =====================================================================
   NORTE BOX — App de centro deportivo
   ===================================================================== */
const NB = { ink: "#071018", volt: "#C8F24A", mist: "#E5E5E5", card: "#121C2A" };

function NorteMark({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-[9px]">
      <span className="grid h-[28px] w-[28px] place-items-center rounded-[8px]" style={{ background: NB.volt }}>
        <Dumbbell className="h-[15px] w-[15px]" style={{ color: NB.ink }} />
      </span>
      <span className="leading-none">
        <span className={`block text-[15px] font-bold tracking-[0.12em] ${light ? "text-white" : "text-[#111111]"}`}>NORTE</span>
        <span className="block text-[8.5px] font-semibold uppercase tracking-[0.28em]" style={{ color: light ? "rgba(255,255,255,.5)" : "#777777" }}>Box · Studio</span>
      </span>
    </span>
  );
}

function AppNav({ active }: { active: "inicio" | "clases" | "agenda" | "perfil" }) {
  const items = [
    { id: "inicio", Icon: Home, t: "Inicio" },
    { id: "clases", Icon: Dumbbell, t: "Clases" },
    { id: "agenda", Icon: CalendarCheck, t: "Agenda" },
    { id: "perfil", Icon: User, t: "Perfil" },
  ] as const;
  return (
    <div className="absolute inset-x-[14px] bottom-[18px] z-20 flex items-center justify-around rounded-[22px] bg-[#0E1826]/95 py-[12px] ring-1 ring-white/10 backdrop-blur">
      {items.map(({ id, Icon, t }) => (
        <span key={id} className="flex flex-col items-center gap-[3px] text-[10.5px] font-semibold" style={{ color: active === id ? NB.volt : "rgba(255,255,255,.42)" }}>
          <Icon className="h-[18px] w-[18px]" />
          {t}
        </span>
      ))}
    </div>
  );
}

function NorteHome() {
  return (
    <div className="relative h-full w-full font-[Inter] text-white" style={{ background: NB.ink }}>
      <div className="px-[22px] pt-[58px]">
        <div className="flex items-center justify-between">
          <NorteMark light />
          <span className="relative grid h-[38px] w-[38px] place-items-center rounded-full bg-white/10">
            <Bell className="h-[17px] w-[17px]" />
            <i className="absolute right-[8px] top-[8px] block h-[8px] w-[8px] rounded-full" style={{ background: NB.volt }} />
          </span>
        </div>
        <p className="mt-[22px] text-[13px] font-medium text-white/50">Martes 14 · Buen entrenamiento</p>
        <p className="font-display mt-[4px] text-[30px] font-bold leading-none">Hola, Marta</p>
      </div>

      <div className="relative mx-[16px] mt-[18px] overflow-hidden rounded-[24px]" style={{ background: NB.card }}>
        <Photo id={4754004} w={600} pos="50% 30%" className="absolute inset-0 h-full w-full opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#071018] via-[#071018]/40 to-transparent" />
        <div className="relative p-[16px] pt-[88px]">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/55">Tu plan</p>
          <p className="mt-[2px] text-[20px] font-bold">Ilimitado · Anual</p>
          <div className="mt-[10px] flex items-center justify-between">
            <span className="text-[12.5px] text-white/70">12 clases este mes</span>
            <span className="rounded-full px-[10px] py-[4px] text-[11px] font-bold" style={{ background: NB.volt, color: NB.ink }}>Activo</span>
          </div>
          <div className="mt-[8px] h-[5px] overflow-hidden rounded-full bg-white/15">
            <div className="h-full w-[62%] rounded-full" style={{ background: NB.volt }} />
          </div>
        </div>
      </div>

      <div className="mt-[18px] px-[22px]">
        <div className="flex items-center justify-between">
          <p className="text-[16px] font-bold">Hoy en el box</p>
          <p className="text-[12.5px] font-semibold" style={{ color: NB.volt }}>Ver todas</p>
        </div>
        <div className="mt-[10px] space-y-[8px]">
          {[
            { h: "18:00", n: "Funcional", p: "Sala 2 · 12 plazas", hot: true },
            { h: "19:30", n: "Boxeo", p: "Quedan 3 plazas", hot: false },
          ].map((c) => (
            <div key={c.n} className="flex items-center gap-[12px] rounded-[16px] px-[12px] py-[11px]" style={{ background: c.hot ? NB.volt : NB.card, color: c.hot ? NB.ink : "#fff" }}>
              <span className="w-[52px] text-[15px] font-bold">{c.h}</span>
              <span className="flex-1">
                <span className="block text-[14.5px] font-bold">{c.n}</span>
                <span className={`block text-[11.5px] ${c.hot ? "opacity-70" : "text-white/50"}`}>{c.p}</span>
              </span>
              <span className={`rounded-full px-[10px] py-[5px] text-[11px] font-bold ${c.hot ? "bg-[#071018] text-white" : "bg-white/10"}`}>{c.hot ? "Reservada" : "Apuntarme"}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mx-[16px] mt-[12px] flex items-center justify-between rounded-[16px] px-[14px] py-[12px]" style={{ background: NB.card }}>
        <span>
          <span className="block text-[12px] text-white/50">Racha</span>
          <span className="text-[16px] font-bold">4 días seguidos</span>
        </span>
        <span className="flex gap-[5px]">
          {["L", "M", "X", "J", "V"].map((d, i) => (
            <i key={d} className="grid h-[26px] w-[26px] place-items-center rounded-full text-[10px] font-bold" style={{ background: i < 4 ? NB.volt : "rgba(255,255,255,.08)", color: i < 4 ? NB.ink : "rgba(255,255,255,.4)" }}>{d}</i>
          ))}
        </span>
      </div>
      <AppNav active="inicio" />
    </div>
  );
}

function NorteClasses() {
  return (
    <div className="relative h-full w-full font-[Inter] text-white" style={{ background: NB.ink }}>
      <div className="px-[22px] pt-[58px]">
        <NorteMark light />
        <p className="font-display mt-[18px] text-[26px] font-bold">Reservar clase</p>
        <p className="mt-[4px] text-[13px] text-white/50">Elige horario · Confirmación al instante</p>
        <div className="mt-[14px] flex gap-[6px]">
          {["Hoy", "Mié", "Jue", "Vie"].map((d, i) => (
            <span key={d} className="flex-1 rounded-full py-[8px] text-center text-[12.5px] font-bold" style={{ background: i === 0 ? NB.volt : NB.card, color: i === 0 ? NB.ink : "rgba(255,255,255,.7)" }}>{d}</span>
          ))}
        </div>
      </div>
      <div className="mt-[16px] space-y-[8px] px-[16px]">
        {[
          { h: "08:00", n: "Yoga flow", c: "Laura · 10 plazas", ok: false },
          { h: "18:00", n: "Funcional", c: "Marc · 2 plazas", ok: true },
          { h: "19:30", n: "Boxeo", c: "Nuria · 3 plazas", ok: false },
          { h: "21:00", n: "HIIT", c: "Lista de espera", ok: false },
        ].map((c) => (
          <div key={c.n} className="flex items-center gap-[12px] rounded-[16px] px-[12px] py-[12px]" style={{ background: c.ok ? "rgba(200,242,74,.12)" : NB.card, outline: c.ok ? `1.5px solid ${NB.volt}` : "none" }}>
            <span className="w-[52px] text-[14px] font-bold" style={{ color: NB.volt }}>{c.h}</span>
            <span className="flex-1">
              <span className="block text-[14px] font-bold">{c.n}</span>
              <span className="block text-[11.5px] text-white/50">{c.c}</span>
            </span>
            <span className="rounded-full px-[10px] py-[5px] text-[11px] font-bold" style={{ background: c.ok ? NB.volt : "rgba(255,255,255,.08)", color: c.ok ? NB.ink : "#fff" }}>{c.ok ? "Reservar" : "Ver"}</span>
          </div>
        ))}
      </div>
      <AppNav active="clases" />
    </div>
  );
}

function NorteAgenda() {
  const days = ["L", "M", "X", "J", "V", "S", "D"];
  return (
    <div className="relative h-full w-full font-[Inter] text-white" style={{ background: NB.ink }}>
      <div className="px-[22px] pt-[58px]">
        <NorteMark light />
        <p className="font-display mt-[18px] text-[26px] font-bold">Tu agenda</p>
        <div className="mt-[14px] grid grid-cols-7 gap-[6px]">
          {days.map((d, i) => (
            <span key={d} className="rounded-[12px] py-[8px] text-center text-[12px] font-bold" style={{ background: i === 1 ? NB.volt : NB.card, color: i === 1 ? NB.ink : "rgba(255,255,255,.55)" }}>
              {d}
              <span className="mt-[2px] block text-[15px]">{13 + i}</span>
            </span>
          ))}
        </div>
      </div>
      <div className="mt-[18px] space-y-[8px] px-[16px]">
        {[
          { h: "18:00", n: "Funcional · Sala 2", s: "Confirmada", c: NB.volt },
          { h: "Mañana 8:00", n: "Yoga flow", s: "Reservada", c: "#A1A1A6" },
          { h: "Vie 19:30", n: "Boxeo", s: "Lista espera", c: "#F5C14A" },
        ].map((r) => (
          <div key={r.n} className="flex items-center gap-[12px] rounded-[16px] px-[14px] py-[12px]" style={{ background: NB.card }}>
            <span className="h-[36px] w-[4px] rounded-full" style={{ background: r.c }} />
            <span className="flex-1">
              <span className="block text-[12px] text-white/50">{r.h}</span>
              <span className="block text-[14px] font-bold">{r.n}</span>
            </span>
            <span className="text-[11px] font-bold" style={{ color: r.c }}>{r.s}</span>
          </div>
        ))}
      </div>
      <div className="mx-[16px] mt-[12px] rounded-[16px] p-[14px]" style={{ background: NB.card }}>
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/45">Bono activo</p>
        <p className="mt-[4px] text-[16px] font-bold">8 / 12 sesiones</p>
        <div className="mt-[8px] h-[6px] overflow-hidden rounded-full bg-white/10">
          <div className="h-full w-[66%] rounded-full" style={{ background: NB.volt }} />
        </div>
      </div>
      <AppNav active="agenda" />
    </div>
  );
}

export function NorteBoxShowcase() {
  return (
    <DeviceStage label="Maqueta ilustrativa: aplicación móvil de un centro deportivo con reservas de clases, agenda, membresía y perfil">
      <div className="relative aspect-[100/112] [transform-style:preserve-3d] sm:aspect-[100/78]">
        <div className="pointer-events-none absolute left-[18%] top-[10%] h-[70%] w-[64%] rounded-full bg-[#E8E8ED] blur-[60px]" style={{ transform: "translateZ(-180px)" }} />
        <div className="pointer-events-none absolute bottom-[4%] left-[16%] h-[7%] w-[52%] rounded-[50%] bg-[#111111]/25 blur-[18px]" style={{ transform: "translateZ(-180px)" }} />

        <div className="absolute -left-[3%] top-[20%] w-[34%] sm:left-[0%] sm:top-[16%] sm:w-[24%]" style={{ transform: "rotateY(16deg) rotateZ(-5deg) translateZ(10px)" }}>
          <Rise delay={0.12} y={28}>
            <PhoneDevice>
              <NorteClasses />
            </PhoneDevice>
          </Rise>
        </div>

        <div className="absolute left-[50%] top-[1%] w-[50%] -translate-x-1/2 sm:left-[38%] sm:top-[2%] sm:w-[28%] sm:translate-x-0" style={{ transform: "translateZ(70px)" }}>
          <PhoneDevice statusLight>
            <NorteHome />
          </PhoneDevice>
        </div>

        <div className="absolute -right-[3%] top-[24%] w-[34%] sm:right-[0%] sm:top-[20%] sm:w-[24%]" style={{ transform: "rotateY(-16deg) rotateZ(5deg) translateZ(20px)" }}>
          <Rise delay={0.2} y={32}>
            <PhoneDevice>
              <NorteAgenda />
            </PhoneDevice>
          </Rise>
        </div>

        <FloatTag
          className="right-[6%] top-[-1%] hidden sm:block"
          style={{ transform: "translateZ(90px)" }}
          icon={<Check className="h-4 w-4" strokeWidth={3} />}
          iconClass="bg-[#22C15E]"
          title="Clase confirmada"
          text="Funcional · Hoy 18:00"
        />
        <FloatTag
          slow
          className="bottom-[6%] left-[18%] hidden sm:block"
          style={{ transform: "translateZ(80px)" }}
          icon={<Ticket className="h-4 w-4" />}
          iconClass="bg-[#111111]"
          title="Bono activo"
          text="8 de 12 sesiones"
        />
      </div>
    </DeviceStage>
  );
}

/* =====================================================================
   HIDROTEC — Software de operaciones para instalaciones
   ===================================================================== */
const HT = { navy: "#111111", green: "#0E7A4F", amber: "#C98412", red: "#C81E1E" };

function JobsMap({ className = "" }: { className?: string }) {
  return (
    <span className={`relative block overflow-hidden ${className}`}>
      <MiniMap className="absolute inset-0 h-full w-full" />
      {[
        { l: "18%", t: "28%", c: "#22C15E" },
        { l: "62%", t: "22%", c: "#111111" },
        { l: "44%", t: "58%", c: "#E5484D" },
        { l: "78%", t: "48%", c: "#C98412" },
      ].map((p) => (
        <span key={p.l + p.t} className="absolute" style={{ left: p.l, top: p.t }}>
          <span className="relative flex h-[10px] w-[10px]">
            <span className="absolute inline-flex h-full w-full animate-ping-soft rounded-full" style={{ background: p.c, opacity: 0.5 }} />
            <span className="relative h-[10px] w-[10px] rounded-full ring-2 ring-white" style={{ background: p.c }} />
          </span>
        </span>
      ))}
    </span>
  );
}

function HidrotecDesktop() {
  const jobs = [
    { t: "Avería caldera", a: "C/ Mayor 18, 2ºB", tech: "Carlos R.", h: "10:30", s: "En camino", c: "bg-[#F5F5F7] text-[#111111]" },
    { t: "Fuga cocina", a: "Av. del Mar 44", tech: "Ana M.", h: "11:15", s: "Urgente", c: "bg-[#FFE4E4] text-[#C81E1E]" },
    { t: "Revisión A/A", a: "Polígono Norte, n. 7", tech: "Luis G.", h: "12:00", s: "Asignada", c: "bg-[#FFF3D6] text-[#9A6B0A]" },
    { t: "Instalación termo", a: "C/ Colón 9", tech: "Carlos R.", h: "16:00", s: "Pendiente", c: "bg-[#F5F5F7] text-[#777777]" },
    { t: "Parte cerrado", a: "Urbanización Vistamar", tech: "Ana M.", h: "09:20", s: "Finalizado", c: "bg-[#E9F8EF] text-[#14854A]" },
    { t: "Cambio de grifería", a: "C/ Sagunto 31, 1ºA", tech: "Luis G.", h: "17:30", s: "Pendiente", c: "bg-[#F5F5F7] text-[#777777]" },
    { t: "Desatasco", a: "Bar El Puerto", tech: "Ana M.", h: "18:15", s: "Asignada", c: "bg-[#FFF3D6] text-[#9A6B0A]" },
    { t: "Mantenimiento anual", a: "Comunidad Los Pinos", tech: "Carlos R.", h: "08:30", s: "Finalizado", c: "bg-[#E9F8EF] text-[#14854A]" },
  ];
  return (
    <div className="flex h-full w-full font-[Inter] text-[#111111]" style={{ background: "#F5F5F7" }}>
      <aside className="flex w-[188px] shrink-0 flex-col p-[16px] text-white" style={{ background: HT.navy }}>
        <p className="flex items-center gap-[8px] text-[13px] font-bold tracking-[0.08em]">
          <span className="grid h-[26px] w-[26px] place-items-center rounded-[8px] bg-[#0E7A4F]"><Wrench className="h-[13px] w-[13px]" /></span>
          HIDROTEC
        </p>
        <p className="mt-[2px] px-[2px] text-[9px] font-semibold uppercase tracking-[0.2em] text-white/40">Operaciones</p>
        <div className="mt-[22px] space-y-[4px] text-[12.5px] font-medium">
          {[
            { t: "Panel", on: true },
            { t: "Trabajos", on: false },
            { t: "Técnicos", on: false },
            { t: "Clientes", on: false },
            { t: "Facturas", on: false },
            { t: "Mapa", on: false },
          ].map((m) => (
            <p key={m.t} className={`rounded-[10px] px-[10px] py-[8px] ${m.on ? "bg-[#111111]" : "text-white/55"}`}>{m.t}</p>
          ))}
        </div>
        <div className="mt-auto rounded-[12px] bg-white/[.07] p-[10px] ring-1 ring-white/10">
          <p className="text-[11px] font-bold">Turno de mañana</p>
          <p className="mt-[2px] text-[10.5px] text-white/55">3 técnicos en ruta · 1 libre</p>
        </div>
      </aside>

      <div className="min-w-0 flex-1 p-[16px]">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#86868B]">Martes 14 · 09:41</p>
            <p className="text-[20px] font-bold">Operaciones de hoy</p>
          </div>
          <span className="rounded-full px-[14px] py-[8px] text-[12px] font-bold text-white" style={{ background: HT.navy }}>+ Nuevo parte</span>
        </div>

        <div className="mt-[12px] grid grid-cols-4 gap-[10px]">
          {[
            { k: "Trabajos hoy", v: "12", s: "5 cerrados", c: "text-[#14854A]" },
            { k: "En curso", v: "4", s: "2 en camino", c: "text-[#111111]" },
            { k: "Urgentes", v: "2", s: "fuga + caldera", c: "text-[#C81E1E]" },
            { k: "Facturado", v: "3.280€", s: "4 albaranes", c: "text-[#0E7A4F]" },
          ].map((k) => (
            <div key={k.k} className="rounded-[14px] bg-white p-[12px] ring-1 ring-[#E5E5E5]">
              <p className="text-[10px] font-semibold uppercase tracking-wide text-[#86868B]">{k.k}</p>
              <p className="font-display text-[22px] font-bold">{k.v}</p>
              <p className={`text-[11px] font-bold ${k.c}`}>{k.s}</p>
            </div>
          ))}
        </div>

        <div className="mt-[12px] grid grid-cols-[1.25fr_.75fr] gap-[12px]">
          <div className="rounded-[16px] bg-white p-[12px] ring-1 ring-[#E5E5E5]">
            <div className="mb-[8px] flex items-center justify-between">
              <p className="text-[13px] font-bold">Partes de trabajo</p>
              <span className="text-[11px] font-semibold text-[#777777]">Calendario · Lista</span>
            </div>
            <div className="space-y-[6px]">
              {jobs.map((j) => (
                <div key={j.t} className="flex items-center gap-[10px] rounded-[12px] bg-[#F5F5F7] px-[10px] py-[8px]">
                  <span className="w-[44px] text-[11.5px] font-bold text-[#111111]">{j.h}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[12.5px] font-bold">{j.t}</span>
                    <span className="block truncate text-[10.5px] text-[#777777]">{j.a} · {j.tech}</span>
                  </span>
                  <span className={`shrink-0 rounded-full px-[8px] py-[3px] text-[10px] font-bold ${j.c}`}>{j.s}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-[12px]">
            <div className="rounded-[16px] bg-white p-[12px] ring-1 ring-[#E5E5E5]">
              <p className="mb-[8px] flex items-center gap-[6px] text-[13px] font-bold"><MapPin className="h-[14px] w-[14px] text-[#111111]" /> Técnicos en ruta</p>
              <JobsMap className="h-[150px] rounded-[12px]" />
              <div className="mt-[8px] space-y-[6px]">
                {[
                  { n: "Carlos R.", s: "En camino · 8 min", d: true },
                  { n: "Ana M.", s: "En cliente · Fuga", d: true },
                  { n: "Luis G.", s: "Libre · Base", d: false },
                ].map((t) => (
                  <div key={t.n} className="flex items-center justify-between text-[11.5px]">
                    <span className="flex items-center gap-[6px] font-semibold">
                      <i className="block h-[7px] w-[7px] rounded-full" style={{ background: t.d ? "#111111" : "#22C15E" }} />
                      {t.n}
                    </span>
                    <span className="text-[#777777]">{t.s}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-[10px] rounded-[16px] bg-white p-[12px] ring-1 ring-[#E5E5E5]">
              <span className="grid h-[36px] w-[36px] place-items-center rounded-[10px] bg-[#F5F5F7] text-[#111111]"><FileText className="h-[16px] w-[16px]" /></span>
              <span className="flex-1">
                <span className="block text-[12.5px] font-bold">Presupuesto #1842</span>
                <span className="block text-[11px] text-[#777777]">Comunidad Vistamar · 1.240€</span>
              </span>
              <span className="rounded-full bg-[#FFF3D6] px-[8px] py-[3px] text-[10px] font-bold text-[#9A6B0A]">Por firmar</span>
            </div>
            <div className="rounded-[16px] bg-white p-[12px] ring-1 ring-[#E5E5E5]">
              <div className="flex items-center justify-between">
                <p className="text-[13px] font-bold">Facturación semanal</p>
                <p className="text-[11px] font-bold text-[#14854A]">+12 % vs. semana anterior</p>
              </div>
              <div className="mt-[10px] flex h-[64px] items-end gap-[8px]">
                {[38, 52, 44, 70, 61, 84, 46].map((v, i) => (
                  <span key={i} className="flex flex-1 flex-col items-center gap-[4px]">
                    <i className="block w-full rounded-[5px]" style={{ height: `${v * 0.62}px`, background: i === 5 ? HT.green : "#E5E5E5" }} />
                    <span className="text-[9px] font-semibold text-[#86868B]">{"LMXJVSD"[i]}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function HidrotecMobile() {
  return (
    <div className="relative h-full w-full font-[Inter] text-[#111111]" style={{ background: "#F5F5F7" }}>
      <div className="px-[20px] pt-[56px] text-white" style={{ background: HT.navy }}>
        <div className="flex items-center justify-between pb-[4px]">
          <span>
            <p className="text-[11px] font-medium text-white/50">Técnico · Carlos R.</p>
            <p className="text-[20px] font-bold leading-tight">Hoy · 5 partes</p>
          </span>
          <span className="grid h-[36px] w-[36px] place-items-center rounded-full bg-white/10"><Bell className="h-[16px] w-[16px]" /></span>
        </div>
        <div className="mt-[10px] flex gap-[8px] pb-[14px] text-[11.5px] font-semibold">
          <span className="rounded-full bg-[#111111] px-[10px] py-[5px]">En curso 2</span>
          <span className="rounded-full bg-white/10 px-[10px] py-[5px]">Pendientes 2</span>
          <span className="rounded-full bg-white/10 px-[10px] py-[5px]">Cerrados 1</span>
        </div>
      </div>

      <div className="relative z-10 mx-[14px] -mt-[8px] overflow-hidden rounded-[22px] bg-white shadow-[0_18px_40px_-18px_rgba(17,17,17,.22)] ring-1 ring-[#E5E5E5]">
        <div className="flex items-center justify-between px-[14px] pt-[12px]">
          <span className="rounded-full bg-[#F5F5F7] px-[8px] py-[3px] text-[10.5px] font-bold text-[#111111]">En camino</span>
          <span className="flex items-center gap-[4px] text-[12px] font-bold text-[#111111]"><Clock className="h-[13px] w-[13px]" /> 10:30</span>
        </div>
        <div className="px-[14px] pt-[8px]">
          <p className="text-[17px] font-bold leading-tight">Avería caldera</p>
          <p className="mt-[4px] flex items-center gap-[6px] text-[12.5px] text-[#777777]"><MapPin className="h-[13px] w-[13px]" /> C/ Mayor 18, 2ºB · Centro</p>
          <p className="mt-[2px] text-[12px] text-[#777777]">Cliente: Lucía Ferrer · 4ª visita</p>
        </div>
        <JobsMap className="mx-[14px] mt-[10px] h-[92px] rounded-[12px]" />
        <div className="grid grid-cols-2 gap-[8px] p-[12px]">
          <span className="flex h-[40px] items-center justify-center gap-[6px] rounded-[12px] text-[13px] font-bold text-white" style={{ background: HT.navy }}>
            <Navigation className="h-[14px] w-[14px]" /> Navegar
          </span>
          <span className="flex h-[40px] items-center justify-center gap-[6px] rounded-[12px] border border-[#E5E5E5] text-[13px] font-bold">
            <Phone className="h-[14px] w-[14px]" /> Llamar
          </span>
        </div>
      </div>

      <div className="mt-[12px] px-[14px]">
        <p className="text-[13px] font-bold">Siguientes</p>
        {[
          { h: "11:15", n: "Fuga cocina", a: "Av. del Mar 44", s: "Urgente", c: "text-[#C81E1E]" },
          { h: "16:00", n: "Instalación termo", a: "C/ Colón 9", s: "Pendiente", c: "text-[#777777]" },
        ].map((j) => (
          <div key={j.n} className="mt-[8px] flex items-center gap-[10px] rounded-[16px] bg-white px-[12px] py-[10px] ring-1 ring-[#E5E5E5]">
            <span className="w-[44px] text-[12px] font-bold text-[#111111]">{j.h}</span>
            <span className="flex-1">
              <span className="block text-[13px] font-bold">{j.n}</span>
              <span className="block text-[11px] text-[#777777]">{j.a}</span>
            </span>
            <span className={`text-[11px] font-bold ${j.c}`}>{j.s}</span>
            <ChevronRight className="h-[14px] w-[14px] text-[#86868B]" />
          </div>
        ))}
      </div>

      <div className="mx-[14px] mt-[10px] flex items-center gap-[10px] rounded-[16px] bg-white px-[12px] py-[10px] ring-1 ring-[#E5E5E5]">
        <span className="grid h-[32px] w-[32px] place-items-center rounded-[10px] bg-[#E9F8EF] text-[#14854A]"><Check className="h-[16px] w-[16px]" strokeWidth={3} /></span>
        <span className="flex-1">
          <span className="block text-[13px] font-bold">Parte cerrado · 09:20</span>
          <span className="block text-[11px] text-[#777777]">Albarán enviado · 186€</span>
        </span>
      </div>
    </div>
  );
}

export function HidrotecShowcase() {
  return (
    <DeviceStage label="Maqueta ilustrativa: software de gestión para una empresa de instalaciones, con panel de oficina y app del técnico">
      <div className="relative aspect-[100/76] [transform-style:preserve-3d]">
        <div className="pointer-events-none absolute left-[12%] top-[10%] h-[68%] w-[74%] rounded-full bg-[#E8E8ED] blur-[60px]" style={{ transform: "translateZ(-180px)" }} />
        <div className="pointer-events-none absolute bottom-[6%] left-[10%] h-[7%] w-[64%] rounded-[50%] bg-[#111111]/25 blur-[18px]" style={{ transform: "translateZ(-180px)" }} />

        <DesktopDevice url="app.hidrotec.es/operaciones" className="absolute left-[1%] top-[6%] w-[82%]" style={{ transform: "rotateY(8deg)" }}>
          <HidrotecDesktop />
        </DesktopDevice>

        <div className="absolute right-[0.5%] top-[22%] w-[25%]" style={{ transform: "rotateY(-12deg) translateZ(60px)" }}>
          <Rise delay={0.18} y={36}>
            <PhoneDevice>
              <HidrotecMobile />
            </PhoneDevice>
          </Rise>
        </div>

        <FloatTag
          className="right-[0%] top-[0%] hidden sm:block"
          style={{ transform: "translateZ(90px)" }}
          icon={<Navigation className="h-4 w-4" />}
          iconClass="bg-[#111111]"
          title="Carlos en camino"
          text="Mayor 18 · llega en 8 min"
        />
        <FloatTag
          slow
          className="bottom-[2%] left-[-1%] hidden sm:block"
          style={{ transform: "translateZ(80px)" }}
          icon={<Check className="h-4 w-4" strokeWidth={3} />}
          iconClass="bg-[#22C15E]"
          title="Parte cerrado"
          text="Albarán 186€ enviado"
        />
      </div>
    </DeviceStage>
  );
}
