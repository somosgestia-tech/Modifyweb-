import { Bell, CalendarCheck, Check, ChevronRight, Clock, Home, Users, Settings, FileText, AlertTriangle, Bot, Search, Plus, Star, MapPin } from "lucide-react";
import type { ReactNode } from "react";
import { LogoLockup } from "./Logo";

/* ---------- frames ---------- */
export function BrowserFrame({ url, children, className = "" }: { url: string; children: ReactNode; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-2xl border border-[#E5E5E5] bg-white shadow-[0_20px_60px_-24px_rgba(17,17,17,.18)] ${className}`}>
      <div className="flex items-center gap-2 border-b border-[#E5E5E5] bg-[#F5F5F7] px-3.5 py-2.5">
        <span className="flex gap-1.5">
          <i className="h-2 w-2 rounded-full bg-[#FF5F57] block" />
          <i className="h-2 w-2 rounded-full bg-[#FEBC2E] block" />
          <i className="h-2 w-2 rounded-full bg-[#28C840] block" />
        </span>
        <span className="ml-2 truncate rounded-md bg-white px-2.5 py-1 text-[10.5px] font-medium text-[#777777] ring-1 ring-[#E5E5E5]">{url}</span>
      </div>
      <div className="p-0">{children}</div>
    </div>
  );
}

export function PhoneFrame({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`relative w-[210px] shrink-0 overflow-hidden rounded-[30px] border-[6px] border-[#111111] bg-white shadow-[0_24px_60px_-20px_rgba(17,17,17,.26)] ${className}`}>
      <div className="absolute left-1/2 top-2 z-10 h-[18px] w-[80px] -translate-x-1/2 rounded-full bg-[#111111]" />
      <div className="pt-7">{children}</div>
    </div>
  );
}

/* ---------- web mini examples ---------- */
export function WebRestaurantMini() {
  return (
    <div className="bg-white">
      <div className="flex items-center justify-between bg-[#111111] px-4 py-2.5 text-white">
        <p className="font-display text-[12px] font-bold tracking-wide">CASA BRAVA · Cocina de temporada</p>
        <span className="rounded-full bg-[#111111] px-2.5 py-1 text-[10px] font-bold">Reservar mesa</span>
      </div>
      <div className="relative bg-gradient-to-br from-[#111111] via-[#26262B] to-[#3A3A40] px-4 py-6 text-white overflow-hidden">
        <div className="bg-blueprint-light absolute inset-0 opacity-40" />
        <p className="relative text-[10px] font-bold uppercase tracking-[0.2em] text-white/60">Restaurante · Centro</p>
        <p className="font-display relative mt-1 text-[22px] font-bold leading-tight">La mesa siempre lista, la sala siempre llena.</p>
        <div className="relative mt-3 flex gap-2">
          <span className="rounded-full bg-white px-3 py-1.5 text-[10.5px] font-bold text-[#111111]">Reservar en 30 seg</span>
          <span className="rounded-full border border-white/30 px-3 py-1.5 text-[10.5px] font-semibold">Ver carta</span>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-2 p-3">
        {[
          { t: "Menú del día", s: "14,90€" },
          { t: "Terraza", s: "42 plazas" },
          { t: "Valoración", s: "★ 4,9" },
        ].map((c) => (
          <div key={c.t} className="rounded-lg bg-[#F5F5F7] p-2 text-center">
            <p className="text-[10px] font-bold text-[#111111]">{c.s}</p>
            <p className="text-[9px] text-[#777777]">{c.t}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function WebServicesMini() {
  return (
    <div className="bg-white p-4">
      <div className="flex items-center justify-between">
        <p className="text-[11px] font-bold tracking-wide text-[#111111]">CLIMA<span className="text-[#111111]">SUR</span> · Servicios</p>
        <span className="rounded-full bg-[#111111] px-2.5 py-1 text-[10px] font-bold text-white">Pedir presupuesto</span>
      </div>
      <p className="font-display mt-3 text-[18px] font-bold leading-snug text-[#111111]">Mantenimiento sin llamadas perdidas.</p>
      <div className="mt-2 space-y-1.5">
        {["Averías en el día", "Presupuesto cerrado", "Garantía por escrito"].map((f) => (
          <p key={f} className="flex items-center gap-1.5 text-[11px] font-medium text-[#111111]/80">
            <span className="grid h-4 w-4 place-items-center rounded-full bg-[#F5F5F7] text-[#111111]"><Check className="h-2.5 w-2.5" strokeWidth={3.5} /></span> {f}
          </p>
        ))}
      </div>
      <div className="mt-3 flex items-center gap-2 rounded-xl bg-[#111111] p-2.5 text-white">
        <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#111111]"><CalendarCheck className="h-4 w-4" /></span>
        <div className="flex-1">
          <p className="text-[11px] font-bold">¿Avería urgente?</p>
          <p className="text-[10px] text-white/60">Te atendemos hoy mismo</p>
        </div>
        <ChevronRight className="h-4 w-4 text-white/60" />
      </div>
    </div>
  );
}

export function WebShopMini() {
  return (
    <div className="bg-[#FDFCF8] p-4">
      <div className="flex items-center justify-between">
        <p className="font-serif-accent text-[16px] italic text-[#111111]">atelier núria</p>
        <span className="rounded-full border border-[#D2D2D7] px-2.5 py-1 text-[10px] font-semibold">Cesta (2)</span>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2">
        {[
          { n: "Bolso terra", p: "89€", c: "bg-[#E8D9C6]" },
          { n: "Cartera mini", p: "45€", c: "bg-[#111111]" },
        ].map((pr) => (
          <div key={pr.n} className="overflow-hidden rounded-xl border border-[#E5E5E5] bg-white">
            <div className={`h-[64px] ${pr.c} relative`}>
              <span className="absolute left-2 top-2 rounded-full bg-white/90 px-2 py-0.5 text-[9px] font-bold">Nuevo</span>
            </div>
            <div className="p-2">
              <p className="text-[11px] font-bold text-[#111111]">{pr.n}</p>
              <p className="text-[11px] font-semibold text-[#111111]">{pr.p}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-2.5 rounded-xl bg-[#111111] p-2.5 text-center text-[11px] font-bold text-white">Comprar ahora · Envío 24h</div>
    </div>
  );
}

/* ---------- dashboard ---------- */
export function DashboardMock({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex min-h-[320px] overflow-hidden rounded-2xl border border-[#E5E5E5] bg-white text-left shadow-[0_20px_60px_-24px_rgba(17,17,17,.3)]">
      {/* sidebar */}
      <div className="hidden w-[150px] shrink-0 flex-col bg-[#111111] p-3 text-white sm:flex">
        <div className="flex items-center gap-1.5 px-1">
          <LogoLockup light alt="Modify" className="h-auto w-[78px]" />
        </div>
        <div className="mt-4 space-y-1">
          {[
            { icon: Home, t: "Panel", a: true },
            { icon: Users, t: "Clientes", a: false },
            { icon: CalendarCheck, t: "Reservas", a: false },
            { icon: FileText, t: "Facturas", a: false },
            { icon: Settings, t: "Ajustes", a: false },
          ].map((m) => (
            <p key={m.t} className={`flex items-center gap-2 rounded-lg px-2 py-1.5 text-[11px] font-medium ${m.a ? "bg-[#111111]" : "text-white/55"}`}>
              <m.icon className="h-3.5 w-3.5" /> {m.t}
            </p>
          ))}
        </div>
        <div className="mt-auto rounded-xl bg-white/[.07] p-2.5 ring-1 ring-white/10">
          <p className="flex items-center gap-1 text-[10px] font-bold"><Bot className="h-3 w-3 text-[#A1A1A6]" /> Asistente IA</p>
          <p className="mt-0.5 text-[10px] leading-snug text-white/55">3 avisos listos para revisar</p>
        </div>
      </div>
      {/* main */}
      <div className="min-w-0 flex-1 bg-[#F5F5F7] p-3.5">
        <div className="flex items-center gap-2">
          <div className="flex flex-1 items-center gap-1.5 rounded-lg bg-white px-2.5 py-2 text-[11px] text-[#86868B] ring-1 ring-[#E5E5E5]">
            <Search className="h-3.5 w-3.5" /> Buscar cliente, reserva…
          </div>
          <span className="relative grid h-8 w-8 place-items-center rounded-lg bg-white ring-1 ring-[#E5E5E5]">
            <Bell className="h-4 w-4 text-[#111111]" />
            <i className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-[#FF4D4F] ring-2 ring-white block" />
          </span>
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#111111] text-[11px] font-bold text-white">MG</span>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {[
            { k: "Mes", v: "8.420€", s: "+18%", c: "text-[#14854A]" },
            { k: "Reservas", v: "132", s: "+9 esta sem.", c: "text-[#111111]" },
            { k: "Pendiente", v: "4", s: "por confirmar", c: "text-[#B7791F]" },
          ].map((k) => (
            <div key={k.k} className="rounded-xl bg-white p-2.5 ring-1 ring-[#E5E5E5]">
              <p className="text-[9.5px] font-semibold uppercase tracking-wide text-[#86868B]">{k.k}</p>
              <p className="font-display text-[15px] font-bold text-[#111111]">{k.v}</p>
              <p className={`text-[10px] font-bold ${k.c}`}>{k.s}</p>
            </div>
          ))}
        </div>
        {!compact && (
          <>
            <div className="mt-2 rounded-xl bg-white p-3 ring-1 ring-[#E5E5E5]">
              <div className="flex items-center justify-between">
                <p className="text-[11px] font-bold text-[#111111]">Ingresos · últimos 6 meses</p>
                <span className="rounded-full bg-[#F5F5F7] px-2 py-0.5 text-[10px] font-bold text-[#111111]">Automático</span>
              </div>
              <div className="mt-2 flex h-[64px] items-end gap-1.5">
                {[35, 52, 44, 68, 58, 82, 74, 96, 88, 100, 92, 78].map((h, i) => (
                  <div key={i} className={`flex-1 rounded-t-md ${i === 9 ? "bg-[#0A84FF]" : i > 9 ? "bg-[#0A84FF]/30" : "bg-[#0A84FF]/75"}`} style={{ height: `${h}%` }} />
                ))}
              </div>
            </div>
            <div className="mt-2 space-y-1.5">
              {[
                { n: "Lucía Ferrer", s: "Reserva · Corte + color · Hoy 17:30", c: "bg-[#F5F5F7] text-[#111111]", t: "Confirmada" },
                { n: "Comunidad Vistamar", s: "Incidencia · Portal B · Filtración", c: "bg-[#FFF3D6] text-[#9A6B0A]", t: "En curso" },
              ].map((r) => (
                <div key={r.n} className="flex items-center gap-2.5 rounded-xl bg-white p-2.5 ring-1 ring-[#E5E5E5]">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#111111] text-[10px] font-bold text-white">{r.n.split(" ").map((w) => w[0]).slice(0, 2).join("")}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[11.5px] font-bold text-[#111111]">{r.n}</span>
                    <span className="block truncate text-[10.5px] text-[#777777]">{r.s}</span>
                  </span>
                  <span className={`shrink-0 rounded-full px-2 py-1 text-[10px] font-bold ${r.c}`}>{r.t}</span>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export function BookingMock() {
  const days = ["L", "M", "X", "J", "V", "S", "D"];
  const slots = [
    { h: "10:00", n: "Marta R. · Balayage", c: "bg-[#111111] text-white" },
    { h: "11:30", n: "Hueco libre", c: "bg-[#F5F5F7] text-[#111111] border border-dashed border-[#111111]/40" },
    { h: "12:15", n: "Jorge P. · Corte", c: "bg-white text-[#111111] ring-1 ring-[#E5E5E5]" },
    { h: "17:30", n: "Lucía F. · Color", c: "bg-white text-[#111111] ring-1 ring-[#E5E5E5]" },
    { h: "18:45", n: "Recordatorio auto ✦", c: "bg-[#E9F8EF] text-[#14854A]" },
  ];
  return (
    <div className="overflow-hidden rounded-2xl border border-[#E5E5E5] bg-white shadow-[0_20px_60px_-24px_rgba(17,17,17,.3)]">
      <div className="flex items-center justify-between bg-[#111111] px-4 py-3 text-white">
        <p className="text-[12px] font-bold">Agenda · Peluquería Nora</p>
        <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-[10.5px] font-semibold"><Plus className="h-3 w-3" /> Nueva cita</span>
      </div>
      <div className="grid grid-cols-7 gap-1 p-3">
        {days.map((d, i) => (
          <div key={d} className={`rounded-lg py-2 text-center text-[11px] font-bold ${i === 2 ? "bg-[#111111] text-white shadow" : "bg-[#F5F5F7] text-[#111111]/60"}`}>{d}</div>
        ))}
      </div>
      <div className="space-y-1.5 px-3 pb-3">
        {slots.map((s) => (
          <div key={s.h} className={`flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-[11.5px] font-semibold ${s.c}`}>
            <span className="flex items-center gap-1 opacity-80"><Clock className="h-3.5 w-3.5" />{s.h}</span>
            <span className="truncate">{s.n}</span>
          </div>
        ))}
      </div>
      <p className="border-t border-[#E5E5E5] bg-[#F5F5F7] px-4 py-2.5 text-[10.5px] font-medium text-[#777777]">✦ Confirmaciones y recordatorios por WhatsApp automáticos</p>
    </div>
  );
}

export function CrmMock() {
  const rows = [
    { n: "Restaurante Casa Brava", t: "Web + reservas", e: "Activo", c: "bg-[#E9F8EF] text-[#14854A]", v: "★★★★★" },
    { n: "Box Funcional Norte", t: "App + bonos", e: "Activo", c: "bg-[#E9F8EF] text-[#14854A]", v: "★★★★★" },
    { n: "Comunidad Vistamar 12", t: "Incidencias", e: "En curso", c: "bg-[#FFF3D6] text-[#9A6B0A]", v: "★★★★☆" },
    { n: "ClimaSur Servicios", t: "Partes + facturas", e: "Propuesta", c: "bg-[#F1EDFE] text-[#7C3AED]", v: "—" },
  ];
  return (
    <div className="overflow-hidden rounded-2xl border border-[#E5E5E5] bg-white shadow-[0_20px_60px_-24px_rgba(17,17,17,.3)]">
      <div className="flex items-center justify-between px-4 py-3">
        <p className="text-[12px] font-bold text-[#111111]">Clientes · 48 en total</p>
        <span className="rounded-full bg-[#111111] px-2.5 py-1 text-[10.5px] font-bold text-white">+ Nuevo</span>
      </div>
      <div className="space-y-2 px-3 pb-3">
        {rows.map((r) => (
          <div key={r.n} className="flex items-center gap-2.5 rounded-xl border border-[#E5E5E5] bg-[#F5F5F7] p-2.5">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#111111] text-[11px] font-bold text-white">{r.n.split(" ").map((w) => w[0]).slice(0, 2).join("")}</span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[12px] font-bold text-[#111111]">{r.n}</span>
              <span className="block text-[10.5px] text-[#777777]">{r.t} · {r.v}</span>
            </span>
            <span className={`shrink-0 rounded-full px-2 py-1 text-[10px] font-bold ${r.c}`}>{r.e}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function IncidentsMock() {
  const items = [
    { t: "Filtración portal B", u: "Vistamar 12 · Hace 20 min", p: "Alta", c: "bg-[#FFE4E4] text-[#C81E1E]", icon: AlertTriangle },
    { t: "Ascensor bloque 2", u: "Técnico asignado · En camino", p: "En curso", c: "bg-[#FFF3D6] text-[#9A6B0A]", icon: Clock },
    { t: "Limpieza escalera", u: "Resuelta ayer · Con fotos", p: "Cerrada", c: "bg-[#E9F8EF] text-[#14854A]", icon: Check },
  ];
  return (
    <div className="overflow-hidden rounded-2xl border border-[#E5E5E5] bg-white shadow-[0_20px_60px_-24px_rgba(17,17,17,.3)]">
      <div className="flex items-center justify-between bg-white px-4 py-3">
        <p className="flex items-center gap-1.5 text-[12px] font-bold text-[#111111]"><MapPin className="h-3.5 w-3.5 text-[#111111]" /> Incidencias · Comunidad</p>
        <span className="rounded-full bg-[#FFE4E4] px-2 py-1 text-[10px] font-bold text-[#C81E1E]">1 urgente</span>
      </div>
      <div className="space-y-2 bg-[#F5F5F7] p-3">
        {items.map((it) => (
          <div key={it.t} className="flex items-center gap-2.5 rounded-xl bg-white p-3 ring-1 ring-[#E5E5E5]">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#F5F5F7] text-[#111111]"><it.icon className="h-4 w-4" /></span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[12px] font-bold text-[#111111]">{it.t}</span>
              <span className="block truncate text-[10.5px] text-[#777777]">{it.u}</span>
            </span>
            <span className={`shrink-0 rounded-full px-2 py-1 text-[10px] font-bold ${it.c}`}>{it.p}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AutomationMock() {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#1C1C1E] p-4 text-white shadow-[0_20px_60px_-20px_rgba(17,17,17,.3)]">
      <div className="bg-blueprint-light absolute inset-0 opacity-50" />
      <div className="relative">
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-white/55">Flujo automático · Reservas</p>
        <div className="mt-3 grid grid-cols-2 gap-2 min-[480px]:flex min-[480px]:items-center">
          {[
            { n: "Web", s: "recibe", c: "bg-[#0A84FF]" },
            { n: "Calendario", s: "asigna", c: "bg-[#15803D]" },
            { n: "WhatsApp", s: "avisa", c: "bg-[#1DA851]" },
            { n: "Factura", s: "crea", c: "bg-[#7C3AED]" },
          ].map((step, i, arr) => (
            <div key={step.n} className="flex min-w-0 flex-1 items-center gap-2">
              <div className={`min-w-0 flex-1 rounded-xl border border-white/10 p-2 text-center ${step.c}`}>
                <p className="text-[11px] font-bold">{step.n}</p>
                <p className="text-[9.5px] text-white/70">{step.s}</p>
              </div>
              {i < arr.length - 1 && <span className="hidden text-[#86868B] min-[480px]:inline">→</span>}
            </div>
          ))}
        </div>
        <div className="mt-3 rounded-xl border border-white/10 bg-white/[.06] p-3">
          <p className="flex items-center gap-1.5 text-[11px] font-bold"><Star className="h-3.5 w-3.5 text-[#FFD84D]" /> Ahorro estimado</p>
          <p className="mt-1 text-[12px] leading-relaxed text-white/70">6 h/semana en llamadas, confirmaciones y papeleo. Sin cambiar tu forma de trabajar.</p>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
            <div className="h-full w-[78%] rounded-full bg-gradient-to-r from-[#111111] to-[#A1A1A6]" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function AppMobileMock() {
  return (
    <div className="bg-white">
      <div className="bg-[#111111] px-4 pb-4 pt-2 text-white">
        <p className="text-[10px] font-medium text-white/55">Hola, Marta ✦</p>
        <p className="font-display text-[17px] font-bold leading-tight">Tus clases de esta semana</p>
      </div>
      <div className="space-y-2 p-3">
        {[
          { c: "Funcional · 18:00", p: "Quedan 3 plazas", hot: true },
          { c: "Yoga · Mañana 8:00", p: "Reservada ✓", hot: false },
          { c: "Boxeo · Vie 19:30", p: "Lista de espera", hot: false },
        ].map((x) => (
          <div key={x.c} className={`rounded-xl p-2.5 text-[11.5px] font-semibold ${x.hot ? "bg-[#111111] text-white shadow-lg" : "bg-[#F5F5F7] text-[#111111]"}`}>
            <p>{x.c}</p>
            <p className={`text-[10.5px] font-medium ${x.hot ? "text-white/70" : "text-[#777777]"}`}>{x.p}</p>
          </div>
        ))}
        <div className="rounded-xl bg-[#111111] p-2.5 text-center text-[11px] font-bold text-white">Reservar con 1 toque</div>
      </div>
    </div>
  );
}
